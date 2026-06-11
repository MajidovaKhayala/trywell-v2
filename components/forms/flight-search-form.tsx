"use client";

import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";
import { Select } from "@/components/shared/select";

export function FlightSearchForm() {
  return (
    <form action="/flights" className="card-surface grid gap-4 p-5 lg:grid-cols-6">
      <Input name="from" placeholder="Haradan" />
      <Input name="to" placeholder="Hara" />
      <Input name="departureDate" type="date" />
      <Input name="returnDate" type="date" />
      <Select name="class">
        <option value="economy">Ekonom</option>
        <option value="business">Biznes</option>
      </Select>
      <Button className="h-full" type="submit" variant="secondary">
        Axtar
      </Button>
    </form>
  );
}
