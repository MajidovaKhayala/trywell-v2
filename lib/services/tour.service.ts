import { fetchFunsunPackages } from "@/lib/services/operators/funsun.service";
import { fetchSummerTourPackages } from "@/lib/services/operators/summertour.service";
import type { Tour, TourFilters } from "@/types";

export async function getTours(filters?: TourFilters): Promise<Tour[]> {
  const allTours = [...(await fetchSummerTourPackages()), ...(await fetchFunsunPackages())];

  if (!filters) {
    return allTours;
  }

  return allTours.filter((tour) => {
    const matchesCountry = !filters.country || tour.country === filters.country;
    const matchesCity = !filters.city || tour.city === filters.city;
    const matchesStars = !filters.hotelStars || tour.hotelStars >= filters.hotelStars;
    const matchesDate = !filters.date || tour.startDate >= filters.date;
    const matchesNights = !filters.nights || tour.nights === filters.nights;
    const matchesPriceMin = !filters.priceMin || tour.price >= filters.priceMin;
    const matchesPriceMax = !filters.priceMax || tour.price <= filters.priceMax;
    const matchesBoardType = !filters.boardType || tour.boardType === filters.boardType;
    const matchesOperator =
      !filters.operator || filters.operator === "all" || tour.operator.code === filters.operator;

    return (
      matchesCountry &&
      matchesCity &&
      matchesStars &&
      matchesDate &&
      matchesNights &&
      matchesPriceMin &&
      matchesPriceMax &&
      matchesBoardType &&
      matchesOperator
    );
  });
}

export async function getTourBySlug(slug: string) {
  const allTours = await getTours();
  return allTours.find((tour) => tour.slug === slug);
}
