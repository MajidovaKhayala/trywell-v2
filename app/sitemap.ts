import type { MetadataRoute } from "next";
import { blogPosts, communityPosts, groupTours, tours, visaServices } from "@/lib/data/mock-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://trywell.az";

  const staticRoutes = ["", "/tours", "/group-tours", "/visa", "/flights", "/blog", "/community", "/about", "/contact", "/register"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date()
    })),
    ...tours.map((tour) => ({ url: `${baseUrl}/tours/${tour.slug}`, lastModified: new Date(tour.startDate) })),
    ...groupTours.map((tour) => ({ url: `${baseUrl}/group-tours/${tour.slug}`, lastModified: new Date(tour.startDate) })),
    ...visaServices.map((service) => ({ url: `${baseUrl}/visa/${service.slug}`, lastModified: new Date() })),
    ...blogPosts.map((post) => ({ url: `${baseUrl}/blog/${post.slug}`, lastModified: new Date(post.publishedAt) })),
    ...communityPosts.map((post) => ({ url: `${baseUrl}/community/${post.slug}`, lastModified: new Date(post.createdAt) }))
  ];
}
