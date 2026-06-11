import { PrismaClient } from "@prisma/client";
import {
  blogPosts,
  communityPosts,
  destinations,
  groupTours,
  siteSettings,
  tours,
  visaServices
} from "@/lib/data/mock-data";

const prisma = new PrismaClient();

async function main() {
  const summertour = await prisma.tourOperator.upsert({
    where: { code: "summertour" },
    update: {},
    create: {
      code: "summertour",
      name: "Summertour",
      apiBaseUrl: process.env.SUMMERTOUR_API_URL
    }
  });

  const funsun = await prisma.tourOperator.upsert({
    where: { code: "funsun" },
    update: {},
    create: {
      code: "funsun",
      name: "Funsun",
      apiBaseUrl: process.env.FUNSUN_API_URL
    }
  });

  for (const destination of destinations) {
    await prisma.destination.upsert({
      where: { slug: destination.slug },
      update: destination,
      create: destination
    });
  }

  for (const tour of tours) {
    await prisma.tour.upsert({
      where: { slug: tour.slug },
      update: {},
      create: {
        slug: tour.slug,
        title: tour.title,
        description: tour.description,
        country: tour.country,
        city: tour.city,
        hotelName: tour.hotelName,
        hotelStars: tour.hotelStars,
        startDate: new Date(tour.startDate),
        endDate: new Date(tour.endDate),
        nights: tour.nights,
        price: tour.price,
        currency: tour.currency,
        boardType: tour.boardType,
        roomType: tour.roomType,
        airline: tour.airline,
        departureAirport: tour.departureAirport,
        arrivalAirport: tour.arrivalAirport,
        featured: Boolean(tour.featured),
        discounted: Boolean(tour.discounted),
        heroImage: tour.heroImage,
        gallery: tour.gallery,
        operatorId: tour.operator.code === "summertour" ? summertour.id : funsun.id
      }
    });
  }

  for (const groupTour of groupTours) {
    await prisma.groupTour.upsert({
      where: { slug: groupTour.slug },
      update: {},
      create: {
        slug: groupTour.slug,
        title: groupTour.title,
        country: groupTour.country,
        city: groupTour.city,
        startDate: new Date(groupTour.startDate),
        endDate: new Date(groupTour.endDate),
        price: groupTour.price,
        currency: groupTour.currency,
        seatCount: groupTour.seatCount,
        itinerary: groupTour.itinerary,
        includedServices: groupTour.includedServices,
        excludedServices: groupTour.excludedServices,
        images: groupTour.images,
        summary: groupTour.summary,
        featured: Boolean(groupTour.featured)
      }
    });
  }

  for (const visa of visaServices) {
    await prisma.visaService.upsert({
      where: { slug: visa.slug },
      update: {},
      create: {
        slug: visa.slug,
        country: visa.country,
        processingTime: visa.processingTime,
        price: visa.price,
        currency: visa.currency,
        requiredDocuments: visa.requiredDocuments,
        description: visa.description,
        featured: Boolean(visa.featured)
      }
    });
  }

  for (const post of blogPosts) {
    const category = await prisma.blogCategory.upsert({
      where: { slug: post.category.slug },
      update: {},
      create: {
        name: post.category.name,
        slug: post.category.slug,
        description: post.category.description
      }
    });

    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        publishedAt: new Date(post.publishedAt),
        categoryId: category.id
      }
    });
  }

  const user = await prisma.user.upsert({
    where: { email: "community@trywell.az" },
    update: {},
    create: {
      name: "Trywell Community",
      email: "community@trywell.az",
      role: "ADMIN"
    }
  });

  for (const post of communityPosts) {
    await prisma.communityPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        slug: post.slug,
        title: post.title,
        content: post.content,
        country: "Azərbaycan",
        city: "Bakı",
        category: "Səyahət təcrübəsi",
        travelDate: new Date(post.createdAt),
        usedService: "Trywell xidməti",
        rating: 5,
        status: post.status.toUpperCase() as "PENDING" | "APPROVED" | "REJECTED",
        userId: user.id,
        images: {
          create: post.images.map((image: string, index: number) => ({
            url: image,
            alt: post.title,
            sortOrder: index
          }))
        }
      }
    });
  }

  await prisma.settings.upsert({
    where: { id: "site-settings" },
    update: {},
    create: {
      id: "site-settings",
      siteName: siteSettings.siteName,
      siteDescription: siteSettings.siteDescription,
      supportEmail: siteSettings.supportEmail,
      supportPhone: siteSettings.supportPhone,
      whatsappNumber: siteSettings.whatsappNumber,
      facebookUrl: siteSettings.socialLinks[1]?.href,
      instagramUrl: siteSettings.socialLinks[0]?.href,
      tiktokUrl: siteSettings.socialLinks[2]?.href,
      analyticsId: process.env.NEXT_PUBLIC_ANALYTICS_ID
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
