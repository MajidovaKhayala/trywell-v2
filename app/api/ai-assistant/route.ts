import { NextResponse } from "next/server";
import { getGroupTours, getVisaServices } from "@/lib/services/content.service";
import { getTours } from "@/lib/services/tour.service";
import { formatCurrency, formatDate } from "@/lib/utils/format";

const openAiApiKey = process.env.OPENAI_API_KEY;
const openAiModel = process.env.OPENAI_MODEL || "gpt-4o-mini";
const maxMessageLength = 700;
const rateLimitWindowMs = 60_000;
const rateLimitMaxRequests = 12;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export const runtime = "nodejs";

function normalize(value: string) {
  return value.toLocaleLowerCase("az-AZ").trim();
}

function includesAny(message: string, words: string[]) {
  return words.some((word) => message.includes(word));
}

function compactText(value: string, maxLength = 170) {
  return value.length > maxLength ? `${value.slice(0, maxLength).trim()}...` : value;
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || request.headers.get("x-real-ip") || "anonymous";
}

function isRateLimited(request: Request) {
  const clientIp = getClientIp(request);
  const now = Date.now();
  const current = rateLimitStore.get(clientIp);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(clientIp, { count: 1, resetAt: now + rateLimitWindowMs });
    return false;
  }

  if (current.count >= rateLimitMaxRequests) {
    return true;
  }

  current.count += 1;
  return false;
}

const stopWords = new Set([
  "tur",
  "turu",
  "turlar",
  "qrup",
  "group",
  "var",
  "məlumat",
  "melumat",
  "haqqında",
  "haqqinda",
  "necədir",
  "necedir",
  "qiymət",
  "qiymet",
  "üçün",
  "ucun",
  "bir",
  "mənə",
  "mene"
]);

function queryTokens(rawMessage: string) {
  return rawMessage
    .split(/\s+/)
    .map((part) => normalize(part).replace(/[^a-z0-9əıöüğşç]/gi, ""))
    .filter((part) => part.length > 2 && !stopWords.has(part));
}

function matchesQuery(rawMessage: string, haystack: string) {
  const tokens = queryTokens(rawMessage);

  if (!tokens.length) {
    return false;
  }

  return tokens.some((part) => normalize(haystack).includes(part));
}

async function buildTravelContext(rawMessage: string) {
  const [tours, groupTours, visaServices] = await Promise.all([
    getTours(),
    getGroupTours(),
    getVisaServices()
  ]);

  const tourMatches = tours
    .filter((tour) =>
      matchesQuery(rawMessage, `${tour.title} ${tour.country} ${tour.city} ${tour.hotelName} ${tour.operator.name}`)
    )
    .slice(0, 5);
  const groupTourMatches = groupTours
    .filter((tour) => matchesQuery(rawMessage, `${tour.title} ${tour.country} ${tour.city} ${tour.summary}`))
    .slice(0, 5);
  const visaMatches = visaServices
    .filter((service) =>
      matchesQuery(rawMessage, `${service.country} ${service.description} ${service.requiredDocuments.join(" ")}`)
    )
    .slice(0, 5);

  return {
    tours,
    groupTours,
    visaServices,
    context: {
      matchedTours: (tourMatches.length ? tourMatches : tours.slice(0, 6)).map((tour) => ({
        title: tour.title,
        destination: `${tour.country}/${tour.city}`,
        hotel: `${tour.hotelName} ${tour.hotelStars}*`,
        dates: `${formatDate(tour.startDate)} - ${formatDate(tour.endDate)}`,
        nights: tour.nights,
        price: formatCurrency(tour.price, tour.currency),
        boardType: tour.boardType,
        operator: tour.operator.name,
        link: `/tours/${tour.slug}`
      })),
      matchedGroupTours: (groupTourMatches.length ? groupTourMatches : groupTours.slice(0, 6)).map((tour) => ({
        title: tour.title,
        destination: `${tour.country}/${tour.city}`,
        dates: `${formatDate(tour.startDate)} - ${formatDate(tour.endDate)}`,
        seats: tour.seatCount,
        price: formatCurrency(tour.price, tour.currency),
        summary: tour.summary,
        link: `/group-tours/${tour.slug}`
      })),
      visaServices: (visaMatches.length ? visaMatches : visaServices.slice(0, 5)).map((service) => ({
        country: service.country,
        price: formatCurrency(service.price, service.currency),
        processingTime: service.processingTime,
        requiredDocuments: service.requiredDocuments.slice(0, 6),
        link: `/visa/${service.slug}`
      })),
      flightSearch: {
        status: "UI və sorğu formu hazırdır, real flight API inteqrasiyası növbəti mərhələdir.",
        requiredFields: ["haradan", "hara", "gediş tarixi", "dönüş tarixi", "sərnişin sayı", "ekonom/biznes"],
        link: "/flights"
      }
    }
  };
}

function createFallbackReply(rawMessage: string, travelData: Awaited<ReturnType<typeof buildTravelContext>>) {
  const message = normalize(rawMessage);
  const wantsGroupTours = includesAny(message, ["qrup", "group"]);
  const wantsFlights = includesAny(message, ["aviabilet", "bilet", "uçuş", "ucus", "flight"]);
  const wantsVisa = includesAny(message, ["viza", "visa", "şengen", "schengen"]);
  const wantsTours = includesAny(message, ["tur", "otel", "paket", "istirahət", "seyahet", "səyahət"]);
  const wantsPrice = includesAny(message, ["qiymət", "qiymet", "price", "neç", "nece"]);
  const lines: string[] = [];

  if (wantsFlights) {
    lines.push(
      "Aviabilet üçün ilkin sorğu qəbul edə bilirəm: haradan, hara, tarixlər, sərnişin sayı və ekonom/biznes sinfini yaz. Axtarış səhifəsi: /flights"
    );
  }

  if (wantsGroupTours) {
    const items = travelData.context.matchedGroupTours.slice(0, 3).map(
      (tour) => `• ${tour.title} - ${tour.destination}, ${tour.dates}, ${tour.seats} yer, ${tour.price}. Link: ${tour.link}`
    );
    lines.push(`Qrup turları üzrə uyğun təkliflər:\n${items.join("\n")}`);
  }

  if (wantsVisa) {
    const items = travelData.context.visaServices.slice(0, 3).map(
      (service) => `• ${service.country}: ${service.price}, baxılma müddəti ${service.processingTime}. Link: ${service.link}`
    );
    lines.push(`Viza xidmətləri:\n${items.join("\n")}`);
  }

  if (wantsTours || wantsPrice || (!wantsFlights && !wantsGroupTours && !wantsVisa)) {
    const items = travelData.context.matchedTours.slice(0, 3).map(
      (tour) =>
        `• ${tour.title} - ${tour.destination}, ${tour.hotel}, ${tour.nights} gecə, ${tour.price}, operator: ${tour.operator}. Link: ${tour.link}`
    );
    lines.push(`Hazır tur paketləri:\n${items.join("\n")}`);
  }

  lines.push("Daha dəqiq seçim üçün ölkə/şəhər, tarix və nəfər sayını yaz.");

  return compactText(lines.join("\n\n"), 1400);
}

function extractOpenAiText(payload: unknown) {
  const response = payload as {
    output_text?: string;
    output?: Array<{
      content?: Array<{ text?: string; type?: string }>;
    }>;
  };

  if (response.output_text) {
    return response.output_text;
  }

  return (
    response.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text)
      .filter(Boolean)
      .join("\n") ?? ""
  );
}

async function createOpenAiReply(rawMessage: string, context: unknown) {
  if (!openAiApiKey) {
    return null;
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openAiApiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: openAiModel,
      instructions:
        "Sən Trywell.az saytının Azərbaycan dilində danışan AI səyahət köməkçisisən. Yalnız verilən Trywell data context-ə əsaslan. Cavabları çox qısa, aydın və satış yönümlü ver. 3-6 cümlə və ya qısa bullet-lər kifayətdir. Uyğun link varsa əlavə et. Əmin olmadığın yerdə müştəridən tarix, istiqamət və nəfər sayı istə. Ödəniş və real aviabilet təsdiqi üçün operatorla əlaqə lazım olduğunu bildir.",
      max_output_tokens: 400,
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: `Müştəri sualı: ${rawMessage}\n\nTrywell data context:\n${JSON.stringify(context, null, 2)}`
            }
          ]
        }
      ]
    })
  });

  if (!response.ok) {
    return null;
  }

  const payload = await response.json();
  return extractOpenAiText(payload);
}

export async function POST(request: Request) {
  if (isRateLimited(request)) {
    return NextResponse.json(
      {
        reply: "Çox sürətli yazırsan. Zəhmət olmasa 1 dəqiqə sonra yenidən yoxla.",
        source: "fallback"
      },
      { status: 429 }
    );
  }

  const body = (await request.json().catch(() => ({}))) as { message?: string };
  const rawMessage = compactText(body.message?.trim() ?? "", maxMessageLength);

  if (!rawMessage) {
    return NextResponse.json({
      reply: "Salam! Mən Trywell AI köməkçisiyəm. Tur, qrup turu, aviabilet və viza haqqında sualını yaz.",
      source: "fallback"
    });
  }

  const travelData = await buildTravelContext(rawMessage);
  const openAiReply = await createOpenAiReply(rawMessage, travelData.context).catch(() => null);

  if (openAiReply) {
    return NextResponse.json({
      reply: compactText(openAiReply, 1400),
      source: "openai"
    });
  }

  return NextResponse.json({
    reply: createFallbackReply(rawMessage, travelData),
    source: "fallback"
  });
}
