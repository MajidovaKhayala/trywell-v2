export type TourOperatorCode = "summertour" | "funsun";

export interface Tour {
  id: string;
  slug: string;
  title: string;
  description: string;
  country: string;
  city: string;
  hotelName: string;
  hotelStars: number;
  startDate: string;
  endDate: string;
  nights: number;
  price: number;
  currency: string;
  boardType: string;
  roomType: string;
  airline?: string;
  departureAirport?: string;
  arrivalAirport?: string;
  featured?: boolean;
  discounted?: boolean;
  heroImage: string;
  gallery: string[];
  operator: {
    code: TourOperatorCode;
    name: string;
  };
}

export interface TourFilters {
  country?: string;
  city?: string;
  hotelStars?: number;
  date?: string;
  nights?: number;
  priceMin?: number;
  priceMax?: number;
  boardType?: string;
  operator?: TourOperatorCode | "all";
}

export interface BookingPayload {
  fullName: string;
  email: string;
  phone: string;
  travelerCount: number;
  notes?: string;
  tourId?: string;
  groupTourId?: string;
}

export interface RegistrationPayload {
  fullName: string;
  birthDate: string;
  email: string;
  mobileNumber: string;
}

export interface GroupTour {
  id: string;
  slug: string;
  title: string;
  country: string;
  city: string;
  startDate: string;
  endDate: string;
  price: number;
  currency: string;
  seatCount: number;
  itinerary: string;
  includedServices: string[];
  excludedServices: string[];
  images: string[];
  summary: string;
  featured?: boolean;
}

export interface GroupTourRequestPayload {
  groupTourId: string;
  fullName: string;
  email: string;
  phone: string;
  travelerCount: number;
  notes?: string;
}

export interface VisaService {
  id: string;
  slug: string;
  country: string;
  processingTime: string;
  price: number;
  currency: string;
  requiredDocuments: string[];
  description: string;
  featured?: boolean;
}

export interface VisaRequestPayload {
  visaServiceId: string;
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  category: BlogCategory;
}

export interface CommunityUser {
  id: string;
  name: string;
  avatar: string;
  badge?: string;
  profileSlug?: string;
}

export type CommunityStatus = "pending" | "approved" | "rejected";
export type ReviewTargetType =
  | "TOUR"
  | "GROUP_TOUR"
  | "VISA_SERVICE"
  | "HOTEL"
  | "DESTINATION"
  | "TRYWELL_SERVICE";

export interface UserProfile {
  id: string;
  slug: string;
  firstName: string;
  lastName: string;
  avatar: string;
  bio: string;
  visitedCountries: string[];
  postsCount: number;
  reviewsCount: number;
  user: CommunityUser;
}

export interface CommunityComment {
  id: string;
  content: string;
  createdAt: string;
  author: CommunityUser;
}

export interface CommunityPost {
  id: string;
  slug: string;
  title: string;
  content: string;
  country: string;
  city: string;
  category: string;
  travelDate: string;
  usedService: string;
  rating: number;
  images: Array<{ id: string; url: string; alt: string }>;
  createdAt: string;
  likes: number;
  comments: CommunityComment[];
  author: CommunityUser;
  status: CommunityStatus;
}

export interface Review {
  id: string;
  targetType: ReviewTargetType;
  targetId?: string;
  targetName: string;
  rating: number;
  text: string;
  images: Array<{ id: string; url: string; alt: string }>;
  status: CommunityStatus;
  createdAt: string;
  author: CommunityUser;
}

export interface Report {
  id: string;
  reason: string;
  details?: string;
  status: "open" | "reviewing" | "resolved";
  createdAt: string;
  targetType: "post" | "review" | "comment";
  targetId: string;
  reporter: CommunityUser;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  country: string;
  city: string;
  summary: string;
  heroImage: string;
}

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  supportEmail: string;
  supportPhone: string;
  whatsappNumber: string;
  socialLinks: Array<{ label: string; href: string }>;
}
