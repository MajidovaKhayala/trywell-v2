import type { Tour } from "@/types";

export interface TourOperatorAdapter<TPayload = unknown> {
  transform(payload: TPayload): Tour[];
}
