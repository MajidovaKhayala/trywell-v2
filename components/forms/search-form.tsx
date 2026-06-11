"use client";

import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";
import { Select } from "@/components/shared/select";
import { cn } from "@/lib/utils/cn";

interface SearchFormProps {
  className?: string;
  defaultValues?: {
    country?: string;
    city?: string;
    date?: string;
    nights?: number;
    priceMin?: number;
    priceMax?: number;
  };
}

export function SearchForm({ className, defaultValues }: SearchFormProps) {
  return (
    <form
      action="/tours"
      className={cn(
        "card-surface grid gap-3 p-4 md:grid-cols-2 xl:grid-cols-7 xl:items-center",
        className
      )}
    >
      <Select defaultValue={defaultValues?.country ?? ""} name="country">
        <option value="">Ölkə seçin</option>
        <option value="Türkiyə">Türkiyə</option>
        <option value="BƏƏ">BƏƏ</option>
        <option value="Misir">Misir</option>
      </Select>
      <Input defaultValue={defaultValues?.city} name="city" placeholder="Şəhər" />
      <Input defaultValue={defaultValues?.date} name="date" type="date" />
      <Input
        defaultValue={defaultValues?.nights}
        min={1}
        name="nights"
        placeholder="Gecə sayı"
        type="number"
      />
      <Input
        defaultValue={defaultValues?.priceMin}
        min={0}
        name="priceMin"
        placeholder="Min qiymət"
        type="number"
      />
      <Input
        defaultValue={defaultValues?.priceMax}
        min={0}
        name="priceMax"
        placeholder="Max qiymət"
        type="number"
      />
      <Button className="h-full min-h-[52px]" type="submit">
        Tur axtar
      </Button>
    </form>
  );
}
