"use client";

import { useState } from "react";
import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";
import { Textarea } from "@/components/shared/textarea";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function onSubmit(formData: FormData) {
    setStatus("loading");

    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: formData.get("fullName"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        message: formData.get("message")
      })
    });

    setStatus("success");
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <Input name="fullName" placeholder="Ad və soyad" required />
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="phone" placeholder="Telefon" required />
        <Input name="email" placeholder="Email" required type="email" />
      </div>
      <Textarea name="message" placeholder="Mesajınız" required />
      <Button className="w-full" type="submit">
        {status === "loading" ? "Göndərilir..." : status === "success" ? "Göndərildi" : "Mesaj göndər"}
      </Button>
    </form>
  );
}
