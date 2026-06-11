import { tours } from "@/lib/data/mock-data";
import type { Tour } from "@/types";
import type { TourOperatorAdapter } from "@/lib/adapters/tour-operator-adapter";

type SummerTourPayload = { items: Tour[] };

class SummerTourAdapter implements TourOperatorAdapter<SummerTourPayload> {
  transform(payload: SummerTourPayload) {
    return payload.items.filter((tour) => tour.operator.code === "summertour");
  }
}

const adapter = new SummerTourAdapter();

export async function fetchSummerTourPackages(): Promise<Tour[]> {
  // Placeholder for real API integration.
  return adapter.transform({ items: tours });
}
