import type { CommunityPost, Report, Review, UserProfile } from "@/types";

export const userProfiles: UserProfile[] = [
  {
    id: "profile-1",
    slug: "leyla-mammadova",
    firstName: "Leyla",
    lastName: "Mammadova",
    avatar: "https://i.pravatar.cc/160?img=47",
    bio: "Ailəvi istirahət, şəhər turları və rahat otel seçimi haqqında real təcrübələr paylaşıram.",
    visitedCountries: ["Türkiyə", "BƏƏ", "İtaliya", "Gürcüstan"],
    postsCount: 8,
    reviewsCount: 5,
    user: {
      id: "user-1",
      name: "Leyla Mammadova",
      avatar: "https://i.pravatar.cc/160?img=47",
      badge: "Top Traveler",
      profileSlug: "leyla-mammadova"
    }
  },
  {
    id: "profile-2",
    slug: "rashad-aliyev",
    firstName: "Rəşad",
    lastName: "Əliyev",
    avatar: "https://i.pravatar.cc/160?img=15",
    bio: "Qrup turları, vizalar və büdcə dostu marşrutları test etməyi sevirəm.",
    visitedCountries: ["Misir", "Türkiyə", "Monteneqro"],
    postsCount: 6,
    reviewsCount: 4,
    user: {
      id: "user-2",
      name: "Rəşad Əliyev",
      avatar: "https://i.pravatar.cc/160?img=15",
      badge: "Explorer",
      profileSlug: "rashad-aliyev"
    }
  }
];

export const communityPosts: CommunityPost[] = [
  {
    id: "post-1",
    slug: "antalyada-ailevi-istirahet",
    title: "Antalyada ailəvi istirahət necə keçdi?",
    content:
      "Uşaqlarla rahat otel, sürətli transfer və ultra all inclusive paket bizim üçün ən doğru seçim oldu. Rixos Belek tərəfi xüsusilə ailələr üçün çox rahatdır.",
    country: "Türkiyə",
    city: "Antalya",
    category: "Ailəvi istirahət",
    travelDate: "2026-04-12",
    usedService: "Rixos Premium Belek tur paketi",
    rating: 5,
    images: [
      {
        id: "img-1",
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
        alt: "Antalya resort"
      }
    ],
    createdAt: "2026-04-20",
    likes: 128,
    comments: [
      {
        id: "comment-1",
        content: "Uşaqlar üçün aqua park var idi?",
        createdAt: "2026-04-21",
        author: userProfiles[1].user
      }
    ],
    author: userProfiles[0].user,
    status: "approved"
  },
  {
    id: "post-2",
    slug: "dubayda-qisa-seher-tetili",
    title: "Dubayda 5 günlük şəhər tətili",
    content:
      "Atlantis The Palm paketi həm location, həm də servis baxımından çox uğurlu oldu. Trywell komandası uçuş saatlarını düzgün seçdiyi üçün proqram rahat alındı.",
    country: "BƏƏ",
    city: "Dubay",
    category: "Şəhər turu",
    travelDate: "2026-03-18",
    usedService: "Dubay tur paketi",
    rating: 5,
    images: [
      {
        id: "img-2",
        url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
        alt: "Dubai skyline"
      }
    ],
    createdAt: "2026-04-10",
    likes: 94,
    comments: [],
    author: userProfiles[1].user,
    status: "approved"
  },
  {
    id: "post-3",
    slug: "kapadokya-qrup-turu",
    title: "Kapadokya qrup turunda ən yadda qalan anlar",
    content:
      "Balloon viewpoint, foto stoplar və bələdçinin proqramı çox səliqəli idi. Qrup formatı tək səyahət edənlər üçün də rahatdır.",
    country: "Türkiyə",
    city: "Kapadokya",
    category: "Qrup turu",
    travelDate: "2026-02-08",
    usedService: "Kapadokya Balloon Festival",
    rating: 4,
    images: [
      {
        id: "img-3",
        url: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
        alt: "Cappadocia balloons"
      }
    ],
    createdAt: "2026-03-02",
    likes: 76,
    comments: [],
    author: userProfiles[0].user,
    status: "approved"
  }
];

export const reviews: Review[] = [
  {
    id: "review-1",
    targetType: "TOUR",
    targetId: "tour-1",
    targetName: "Rixos Premium Belek tur paketi",
    rating: 5,
    text: "Otel seçimi, transfer və kommunikasiya çox rahat idi.",
    images: [],
    status: "approved",
    createdAt: "2026-04-22",
    author: userProfiles[0].user
  },
  {
    id: "review-2",
    targetType: "VISA_SERVICE",
    targetId: "visa-2",
    targetName: "Dubay vizası",
    rating: 5,
    text: "Sənədlər tez hazırlandı, status barədə vaxtında məlumat verildi.",
    images: [],
    status: "approved",
    createdAt: "2026-04-14",
    author: userProfiles[1].user
  },
  {
    id: "review-3",
    targetType: "TRYWELL_SERVICE",
    targetName: "Trywell xidməti",
    rating: 5,
    text: "Sorğulara sürətli cavab və doğru istiqamətləndirmə aldıq.",
    images: [],
    status: "approved",
    createdAt: "2026-04-09",
    author: userProfiles[0].user
  }
];

export const reports: Report[] = [
  {
    id: "report-1",
    reason: "Uyğun olmayan məzmun",
    details: "Postda reklam xarakterli link var.",
    status: "open",
    createdAt: "2026-04-23",
    targetType: "post",
    targetId: "post-3",
    reporter: userProfiles[1].user
  }
];
