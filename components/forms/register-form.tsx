"use client";

import { useState } from "react";
import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";

export function RegisterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function onSubmit(formData: FormData) {
    setStatus("loading");

    await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: formData.get("fullName"),
        birthDate: formData.get("birthDate"),
        email: formData.get("email"),
        mobileNumber: formData.get("mobileNumber")
      })
    });

    setStatus("success");
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <Input name="fullName" placeholder="Ad Soyad" required />
      <Input name="birthDate" required type="date" />
      <Input name="email" placeholder="Email" required type="email" />
      <Input name="mobileNumber" placeholder="Mobil nömrə" required />
      <Button className="w-full" type="submit">
        {status === "loading" ? "Göndərilir..." : status === "success" ? "Qeydiyyat tamamlandı" : "Qeydiyyatdan keç"}
      </Button>
    </form>
  );
}
