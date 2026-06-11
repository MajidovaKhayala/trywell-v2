import type {
  BookingPayload,
  GroupTourRequestPayload,
  RegistrationPayload,
  VisaRequestPayload
} from "@/types";

export async function createBooking(payload: BookingPayload) {
  return {
    id: crypto.randomUUID(),
    status: "PENDING",
    createdAt: new Date().toISOString(),
    ...payload
  };
}

export async function createGroupTourRequest(payload: GroupTourRequestPayload) {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...payload
  };
}

export async function createVisaRequest(payload: VisaRequestPayload) {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...payload
  };
}

export async function createRegistration(payload: RegistrationPayload) {
  return {
    id: crypto.randomUUID(),
    role: "USER",
    createdAt: new Date().toISOString(),
    ...payload
  };
}
