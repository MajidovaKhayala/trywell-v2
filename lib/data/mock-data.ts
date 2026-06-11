import type {
  BlogPost,
  Destination,
  GroupTour,
  SiteSettings,
  Tour,
  VisaService
} from "@/types";

export const siteSettings: SiteSettings = {
  siteName: "Trywell Turizm Agentliyi",
  siteDescription:
    "Premium outgoing turizm platforması: tur paketləri, qrup turları, aviabiletlər, viza xidmətləri və travel community.",
  supportEmail: "sales@trywell.az",
  supportPhone: "+994 12 555 00 11",
  whatsappNumber: "+994501112233",
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com/trywell.az" },
    { label: "Facebook", href: "https://facebook.com/trywell.az" },
    { label: "TikTok", href: "https://tiktok.com/@trywell.az" }
  ]
};

export const destinations: Destination[] = [
  {
    id: "dest-1",
    name: "Antalya Escape",
    slug: "antalya",
    country: "Türkiyə",
    city: "Antalya",
    summary: "Ailəvi istirahət, ultra all inclusive otellər və rahat transfer.",
    heroImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "dest-2",
    name: "Dubai Premium",
    slug: "dubai",
    country: "BƏƏ",
    city: "Dubay",
    summary: "Şəhər ritmi, premium alış-veriş və dəniz mənzərəli hotellər.",
    heroImage:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "dest-3",
    name: "Sharm Relax",
    slug: "sharm-el-sheikh",
    country: "Misir",
    city: "Şarm əl-Şeyx",
    summary: "Dalğıclıq, coral reef təcrübəsi və sərfəli resort seçimləri.",
    heroImage:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80"
  }
];

export const tours: Tour[] = [
  {
    id: "tour-1",
    slug: "rixos-premium-belek-antalya",
    title: "Rixos Premium Belek ilə Yay Tətili",
    description: "5 ulduzlu premium xidmət, ailəvi istirahət və sürətli transfer paketi.",
    country: "Türkiyə",
    city: "Antalya",
    hotelName: "Rixos Premium Belek",
    hotelStars: 5,
    startDate: "2026-06-10",
    endDate: "2026-06-17",
    nights: 7,
    price: 2890,
    currency: "AZN",
    boardType: "Ultra All Inclusive",
    roomType: "Deluxe Garden View",
    airline: "AZAL",
    departureAirport: "GYD",
    arrivalAirport: "AYT",
    featured: true,
    discounted: true,
    heroImage:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
    ],
    operator: { code: "summertour", name: "Summertour" }
  },
  {
    id: "tour-2",
    slug: "atlantis-the-palm-dubai",
    title: "Atlantis The Palm Dubay Təcrübəsi",
    description: "Lüks şəhər tətili, səhər yeməyi daxil və aquapark üstünlüyü.",
    country: "BƏƏ",
    city: "Dubay",
    hotelName: "Atlantis The Palm",
    hotelStars: 5,
    startDate: "2026-05-15",
    endDate: "2026-05-20",
    nights: 5,
    price: 3490,
    currency: "AZN",
    boardType: "Breakfast",
    roomType: "Palm King Room",
    airline: "FlyDubai",
    departureAirport: "GYD",
    arrivalAirport: "DXB",
    featured: true,
    discounted: false,
    heroImage:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1488747279002-c8523379faaa?auto=format&fit=crop&w=1200&q=80"
    ],
    operator: { code: "funsun", name: "Funsun" }
  },
  {
    id: "tour-3",
    slug: "meraki-sharm-escape",
    title: "Şarm əl-Şeyx Coral Escape",
    description: "Romantik və sərfəli dəniz istirahəti, snorkeling paketləri ilə.",
    country: "Misir",
    city: "Şarm əl-Şeyx",
    hotelName: "Meraki Resort",
    hotelStars: 4,
    startDate: "2026-07-04",
    endDate: "2026-07-10",
    nights: 6,
    price: 1790,
    currency: "AZN",
    boardType: "All Inclusive",
    roomType: "Sea View Room",
    airline: "Air Cairo",
    departureAirport: "GYD",
    arrivalAirport: "SSH",
    featured: false,
    discounted: true,
    heroImage:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
    ],
    operator: { code: "summertour", name: "Summertour" }
  }
];

export const groupTours: GroupTour[] = [
  {
    id: "group-1",
    slug: "kapadokya-ballon-festival",
    title: "Kapadokya Balloon Festival",
    country: "Türkiyə",
    city: "Kapadokya",
    startDate: "2026-09-12",
    endDate: "2026-09-16",
    price: 1290,
    currency: "AZN",
    seatCount: 18,
    itinerary: "Goreme, Uchisar, ATV safari, balloon viewpoint və foto turlar.",
    includedServices: ["Aviabilet", "4 gecə otel", "Səhər yeməyi", "Bələdçi"],
    excludedServices: ["Şəxsi xərclər", "Əlavə ekskursiyalar"],
    images: [
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80"
    ],
    summary: "Məzmunlu proqram, foto-stoplar və komanda müşayiəti ilə qrup turu.",
    featured: true
  },
  {
    id: "group-2",
    slug: "italiya-art-weekend",
    title: "İtaliya Art Weekend",
    country: "İtaliya",
    city: "Roma",
    startDate: "2026-10-03",
    endDate: "2026-10-08",
    price: 2190,
    currency: "AZN",
    seatCount: 14,
    itinerary: "Roma, Vatikan, Florensiya day trip və gastronomiya axşamı.",
    includedServices: ["Aviabilet", "Transfer", "Boutique hotel", "Bələdçi"],
    excludedServices: ["Schengen viza", "Nahar və şam yeməkləri"],
    images: [
      "https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1200&q=80"
    ],
    summary: "Mədəniyyət, moda və dadlı marşrutlar sevənlər üçün premium weekend.",
    featured: false
  }
];

export const visaServices: VisaService[] = [
  {
    id: "visa-1",
    slug: "schengen-vizasi",
    country: "Schengen ölkələri",
    processingTime: "10-15 iş günü",
    price: 220,
    currency: "AZN",
    requiredDocuments: [
      "Xarici pasport",
      "Şəxsiyyət vəsiqəsi surəti",
      "İş yerindən arayış",
      "Bank çıxarışı",
      "2 ədəd biometrik foto"
    ],
    description: "Turist və qısa müddətli səfərlər üçün sənədləşmə dəstəyi.",
    featured: true
  },
  {
    id: "visa-2",
    slug: "dubai-vizasi",
    country: "BƏƏ",
    processingTime: "3-5 iş günü",
    price: 140,
    currency: "AZN",
    requiredDocuments: ["Pasport skanı", "Foto", "Bron təsdiqi"],
    description: "Ekspres elektron viza xidməti və status izləmə.",
    featured: true
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "2026 yayında ən sərfəli dəniz istiqamətləri",
    slug: "2026-yayinda-en-serfeli-deniz-istiqametleri",
    excerpt: "Antalya, Şarm və Monteneqro arasında düzgün seçim etmək üçün qısa bələdçi.",
    content:
      "Səyahət planı qurarkən uçuş tezliyi, transfer müddəti, ailə üçün uyğunluq və vizasız giriş üstünlüklərinə baxmaq lazımdır. Trywell komandası 2026 yay mövsümü üçün ən yaxşı value paketləri seçib.",
    coverImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    seoTitle: "2026 yayında sərfəli dəniz turları | Trywell Blog",
    seoDescription: "Antalya, Şarm və digər dəniz istiqamətləri üzrə səyahət məsləhətləri.",
    publishedAt: "2026-04-10",
    category: {
      id: "cat-1",
      name: "Səyahət məsləhətləri",
      slug: "seyahat-meslehetleri",
      description: "Planlama və büdcə üzrə faydalı bələdçilər."
    }
  },
  {
    id: "blog-2",
    title: "Dubay vizası üçün sənədləri necə hazırlamalı?",
    slug: "dubay-vizasi-ucun-senedler",
    excerpt: "Elektron müraciətdə ən çox buraxılan səhvlər və düzgün checklist.",
    content:
      "Dubay vizası üçün sənəd təqdimatında foto ölçüsü, pasportun etibarlılıq müddəti və bron tarixlərinin uyğunluğu çox vacibdir.",
    coverImage:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    seoTitle: "Dubay vizası üçün sənədlər | Trywell Blog",
    seoDescription: "BƏƏ vizası üçün tələb olunan sənədlər və praktiki məsləhətlər.",
    publishedAt: "2026-03-28",
    category: {
      id: "cat-2",
      name: "Vizalar",
      slug: "vizalar",
      description: "Viza sənədləri və qaydaları."
    }
  }
];

export const communityPosts = [
  {
    id: "post-1",
    slug: "antalyada-ailəvi-istirahət-tecrübəm",
    title: "Antalyada ailəvi istirahət təcrübəm",
    content:
      "Uşaqlarla rahat otel seçimi və hava limanından sürətli transfer bizim üçün əsas idi. Trywell komandası düzgün paket seçməyə kömək etdi.",
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
    ],
    createdAt: "2026-04-20",
    likes: 42,
    comments: [
      {
        id: "comment-1",
        content: "Uşaqlar üçün hansı hotel daha rahat oldu?",
        createdAt: "2026-04-21",
        author: {
          id: "user-2",
          name: "Nigar Məmmədova",
          avatar: "https://i.pravatar.cc/100?img=11",
          badge: "Explorer"
        }
      }
    ],
    author: {
      id: "user-1",
      name: "Rəşad Əliyev",
      avatar: "https://i.pravatar.cc/100?img=15",
      badge: "Top Traveler"
    },
    status: "approved"
  }
];
