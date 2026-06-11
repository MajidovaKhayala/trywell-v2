import { blogPosts, destinations, visaServices } from "@/lib/data/mock-data";
import { getStoredGroupTours } from "@/lib/data/group-tour-store";
import {
  communityPosts,
  reports,
  reviews,
  userProfiles
} from "@/lib/data/community-data";
import { siteSettings } from "@/lib/data/site-settings";

export async function getSiteSettings() {
  return siteSettings;
}

export async function getDestinations() {
  return destinations;
}

export async function getFeaturedGroupTours() {
  const tours = await getGroupTours();
  return tours.filter((tour) => tour.featured);
}

export interface GroupTourSearchFilters {
  destination?: string;
  month?: string;
  travelers?: number;
}

function normalizeFilterValue(value?: string) {
  return value?.trim().toLocaleLowerCase("az-AZ") ?? "";
}

export async function getGroupTours(filters: GroupTourSearchFilters = {}) {
  const storedGroupTours = await getStoredGroupTours();
  const destination = normalizeFilterValue(filters.destination);
  const month = filters.month?.trim();
  const travelers = filters.travelers && filters.travelers > 0 ? filters.travelers : undefined;

  return storedGroupTours.filter((tour) => {
    const tourDestination = normalizeFilterValue(`${tour.country} ${tour.city}`);
    const matchesDestination = destination ? tourDestination.includes(destination) : true;
    const matchesMonth = month ? tour.startDate.slice(0, 7) === month : true;
    const matchesTravelers = travelers ? tour.seatCount >= travelers : true;

    return matchesDestination && matchesMonth && matchesTravelers;
  });
}

export async function getGroupTourBySlug(slug: string) {
  const tours = await getGroupTours();
  return tours.find((tour) => tour.slug === slug);
}

export async function getVisaServices() {
  return visaServices;
}

export async function getVisaServiceBySlug(slug: string) {
  return visaServices.find((service) => service.slug === slug);
}

export async function getBlogPosts() {
  return blogPosts;
}

export async function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export async function getCommunityPosts() {
  return communityPosts.filter((post) => post.status === "approved");
}

export async function getCommunityPostBySlug(slug: string) {
  return communityPosts.find((post) => post.slug === slug);
}

export async function getCommunityProfileBySlug(slug: string) {
  return userProfiles.find((profile) => profile.slug === slug);
}

export async function getCommunityProfiles() {
  return userProfiles;
}

export async function getReviews() {
  return reviews.filter((review) => review.status === "approved");
}

export async function getReviewsByTarget(targetId?: string) {
  const approvedReviews = await getReviews();
  return targetId ? approvedReviews.filter((review) => review.targetId === targetId) : approvedReviews;
}

export async function getCommunityReports() {
  return reports;
}
