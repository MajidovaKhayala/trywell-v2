"use client";

import { useState } from "react";
import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";
import { Textarea } from "@/components/shared/textarea";

export function BookingForm({
  endpoint,
  entityId,
  submitLabel = "Sorğu göndər"
}: {
  endpoint: string;
  entityId: string;
  submitLabel?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function onSubmit(formData: FormData) {
    setStatus("loading");
    const body = Object.fromEntries(formData.entries());
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    setStatus("success");
  }

  return (
    <form
      action={onSubmit}
      className="card-surface space-y-4 p-6"
    >
      <input name={endpoint.includes("bookings") ? "tourId" : endpoint.includes("group") ? "groupTourId" : "visaServiceId"} type="hidden" value={entityId} />
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="fullName" placeholder="Ad və soyad" required />
        <Input name="phone" placeholder="Telefon" required />
      </div>
      <Input name="email" placeholder="Email" required type="email" />
      <Input defaultValue={1} min={1} name="travelerCount" placeholder="Sərnişin sayı" type="number" />
      <Textarea name="notes" placeholder="Qeydlər" />
      <Button className="w-full" type="submit">
        {status === "loading" ? "Göndərilir..." : status === "success" ? "Göndərildi" : submitLabel}
      </Button>
    </form>
  );
}
