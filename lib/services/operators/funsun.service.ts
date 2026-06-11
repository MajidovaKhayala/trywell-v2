import { tours } from "@/lib/data/mock-data";
import type { Tour } from "@/types";
import type { TourOperatorAdapter } from "@/lib/adapters/tour-operator-adapter";

type FunsunPayload = { results: Tour[] };

class FunsunAdapter implements TourOperatorAdapter<FunsunPayload> {
  transform(payload: FunsunPayload) {
    return payload.results.filter((tour) => tour.operator.code === "funsun");
  }
}

const adapter = new FunsunAdapter();

export async function fetchFunsunPackages(): Promise<Tour[]> {
  // Placeholder for real API integration.
  return adapter.transform({ results: tours });
}
