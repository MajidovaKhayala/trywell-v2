import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { groupTours as seededGroupTours } from "@/lib/data/mock-data";
import type { GroupTour } from "@/types";

const storePath = path.join(process.cwd(), "data", "admin-group-tours.json");

function splitList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function slugify(value: string) {
  return value
    .toLocaleLowerCase("az-AZ")
    .trim()
    .replace(/ə/g, "e")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ğ/g, "g")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function readAdminGroupTours() {
  try {
    const content = await readFile(storePath, "utf8");
    return JSON.parse(content) as GroupTour[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeAdminGroupTours(tours: GroupTour[]) {
  await mkdir(path.dirname(storePath), { recursive: true });
  await writeFile(storePath, JSON.stringify(tours, null, 2), "utf8");
}

export async function getStoredGroupTours() {
  const adminTours = await readAdminGroupTours();
  return [...adminTours, ...seededGroupTours];
}

export async function createStoredGroupTour(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const startDate = String(formData.get("startDate") ?? "").trim();
  const endDate = String(formData.get("endDate") ?? "").trim();
  const price = Number(formData.get("price") ?? 0);
  const seatCount = Number(formData.get("seatCount") ?? 0);

  if (!title || !country || !city || !startDate || !endDate || !price || !seatCount) {
    throw new Error("Qrup turu üçün əsas sahələr doldurulmalıdır.");
  }

  const adminTours = await readAdminGroupTours();
  const baseSlug = String(formData.get("slug") ?? "").trim() || title;
  const slug = `${slugify(baseSlug)}-${Date.now().toString(36)}`;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();

  const tour: GroupTour = {
    id: `admin-group-${Date.now()}`,
    slug,
    title,
    country,
    city,
    startDate,
    endDate,
    price,
    currency: String(formData.get("currency") ?? "AZN").trim() || "AZN",
    seatCount,
    itinerary: String(formData.get("itinerary") ?? "").trim(),
    includedServices: splitList(String(formData.get("includedServices") ?? "")),
    excludedServices: splitList(String(formData.get("excludedServices") ?? "")),
    images: [
      imageUrl ||
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
    ],
    summary: summary || `${country} / ${city} istiqaməti üzrə qrup turu.`,
    featured: formData.get("featured") === "on"
  };

  await writeAdminGroupTours([tour, ...adminTours]);
  return tour;
}

export async function deleteStoredGroupTour(id: string) {
  const adminTours = await readAdminGroupTours();
  await writeAdminGroupTours(adminTours.filter((tour) => tour.id !== id));
}
