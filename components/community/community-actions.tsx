"use client";

import { useState } from "react";
import { ImagePlus, PenLine, Plus, X } from "lucide-react";
import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";
import { Select } from "@/components/shared/select";
import { Textarea } from "@/components/shared/textarea";

type ModalType = "post" | "review" | null;

export function CommunityActions() {
  const [modal, setModal] = useState<ModalType>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function submit(endpoint: string, formData: FormData) {
    setStatus("loading");
    await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-trywell-user-id": "demo-user",
        "x-trywell-user-name": "Demo Traveler"
      },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });
    setStatus("success");
  }

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setModal("post")} type="button">
          <Plus className="mr-2 h-4 w-4" />
          Post yarat
        </Button>
        <Button onClick={() => setModal("review")} type="button" variant="secondary">
          <PenLine className="mr-2 h-4 w-4" />
          Rəy yaz
        </Button>
      </div>

      {modal ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy/60 p-4">
          <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-navy">
                {modal === "post" ? "Səyahət təcrübəsi paylaş" : "Rəy yaz"}
              </h2>
              <button className="rounded-full p-2 hover:bg-slate-100" onClick={() => setModal(null)} type="button">
                <X className="h-5 w-5" />
              </button>
            </div>

            {modal === "post" ? (
              <form action={(formData) => submit("/api/community/posts", formData)} className="space-y-4">
                <Input name="title" placeholder="Başlıq" required />
                <Textarea name="content" placeholder="Səyahət təcrübənizi yazın" required />
                <div className="grid gap-4 md:grid-cols-2">
                  <Input name="country" placeholder="Ölkə" required />
                  <Input name="city" placeholder="Şəhər" required />
                  <Input name="travelDate" type="date" />
                  <Input name="usedService" placeholder="İstifadə olunan tur və ya xidmət" />
                  <Select name="category">
                    <option value="Ailəvi istirahət">Ailəvi istirahət</option>
                    <option value="Qrup turu">Qrup turu</option>
                    <option value="Viza təcrübəsi">Viza təcrübəsi</option>
                    <option value="Şəhər turu">Şəhər turu</option>
                  </Select>
                  <Select name="rating">
                    <option value="5">5 ulduz</option>
                    <option value="4">4 ulduz</option>
                    <option value="3">3 ulduz</option>
                    <option value="2">2 ulduz</option>
                    <option value="1">1 ulduz</option>
                  </Select>
                </div>
                <Input name="imageUrl" placeholder="Şəkil URL" />
                <Button className="w-full" type="submit">
                  <ImagePlus className="mr-2 h-4 w-4" />
                  {status === "success" ? "Pending statusunda göndərildi" : "Postu göndər"}
                </Button>
              </form>
            ) : (
              <form action={(formData) => submit("/api/community/reviews", formData)} className="space-y-4">
                <Select name="targetType">
                  <option value="TOUR">Tur haqqında rəy</option>
                  <option value="HOTEL">Otel haqqında rəy</option>
                  <option value="TRYWELL_SERVICE">Trywell xidməti haqqında rəy</option>
                  <option value="VISA_SERVICE">Viza xidməti haqqında rəy</option>
                  <option value="GROUP_TOUR">Qrup turu haqqında rəy</option>
                  <option value="DESTINATION">Destination haqqında rəy</option>
                </Select>
                <Input name="targetName" placeholder="Tur, otel və ya xidmət adı" required />
                <Select name="rating">
                  <option value="5">5 ulduz</option>
                  <option value="4">4 ulduz</option>
                  <option value="3">3 ulduz</option>
                  <option value="2">2 ulduz</option>
                  <option value="1">1 ulduz</option>
                </Select>
                <Textarea name="text" placeholder="Rəyinizi yazın" required />
                <Input name="imageUrl" placeholder="Şəkil URL" />
                <Button className="w-full" type="submit">
                  {status === "success" ? "Pending statusunda göndərildi" : "Rəyi göndər"}
                </Button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
