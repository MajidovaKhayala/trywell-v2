import type {
  BookingPayload,
  GroupTourRequestPayload,
  VisaRequestPayload
} from "@/types";

export async function sendBookingNotification(payload: BookingPayload) {
  return {
    queued: true,
    template: "booking-notification",
    recipient: process.env.CONTACT_EMAIL ?? "info@trywell.az",
    payload
  };
}

export async function sendGroupTourNotification(payload: GroupTourRequestPayload) {
  return {
    queued: true,
    template: "group-tour-request",
    recipient: process.env.CONTACT_EMAIL ?? "info@trywell.az",
    payload
  };
}

export async function sendVisaRequestNotification(payload: VisaRequestPayload) {
  return {
    queued: true,
    template: "visa-request",
    recipient: process.env.CONTACT_EMAIL ?? "info@trywell.az",
    payload
  };
}
