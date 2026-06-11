"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Hotel,
  LocateFixed,
  Minus,
  PackageSearch,
  Plane,
  Plus,
  Search,
  Users
} from "lucide-react";
import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";
import { SearchForm } from "@/components/forms/search-form";
import { cn } from "@/lib/utils/cn";

type SearchTab = "flight" | "tour" | "hotel";
type PassengerKey = "adults" | "children" | "infants";
type CalendarTarget = "departure" | "return";
type TravelClass = "economy" | "business";

interface Airport {
  code: string;
  name: string;
  city: string;
  lat: number;
  lng: number;
}

const tabs: Array<{ id: SearchTab; label: string; icon: typeof Plane }> = [
  { id: "flight", label: "Bilet", icon: Plane },
  { id: "tour", label: "Tur paket", icon: PackageSearch },
  { id: "hotel", label: "Hotel", icon: Hotel }
];

const airports: Airport[] = [
  { code: "GYD", name: "Heydər Əliyev Beynəlxalq Hava Limanı", city: "Bakı", lat: 40.4675, lng: 50.0467 },
  { code: "GNJ", name: "Gəncə Beynəlxalq Hava Limanı", city: "Gəncə", lat: 40.7377, lng: 46.3176 },
  { code: "LLK", name: "Lənkəran Beynəlxalq Hava Limanı", city: "Lənkəran", lat: 38.7464, lng: 48.818 },
  { code: "NAJ", name: "Naxçıvan Beynəlxalq Hava Limanı", city: "Naxçıvan", lat: 39.1888, lng: 45.4584 },
  { code: "GBB", name: "Qəbələ Beynəlxalq Hava Limanı", city: "Qəbələ", lat: 40.8267, lng: 47.7125 },
  { code: "ZTU", name: "Zaqatala Beynəlxalq Hava Limanı", city: "Zaqatala", lat: 41.5622, lng: 46.6672 },
  { code: "FZL", name: "Füzuli Beynəlxalq Hava Limanı", city: "Füzuli", lat: 39.5894, lng: 47.1947 },
  { code: "ZZE", name: "Zəngilan Beynəlxalq Hava Limanı", city: "Zəngilan", lat: 39.0816, lng: 46.6516 }
];

const passengerLabels: Record<PassengerKey, { title: string; subtitle: string; min: number }> = {
  adults: { title: "Böyüklər", subtitle: "12+ yaş", min: 1 },
  children: { title: "Uşaqlar", subtitle: "2-12 yaş", min: 0 },
  infants: { title: "Körpələr", subtitle: "0-2 yaş", min: 0 }
};

const monthNames = [
  "Yanvar",
  "Fevral",
  "Mart",
  "Aprel",
  "May",
  "İyun",
  "İyul",
  "Avqust",
  "Sentyabr",
  "Oktyabr",
  "Noyabr",
  "Dekabr"
];

const weekDays = ["B.e", "Ç.a", "Ç", "C.a", "C", "Ş", "B"];

function todayValue() {
  return new Date().toISOString().slice(0, 10);
}

function parseDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toDateValue(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(value: string) {
  if (!value) {
    return "";
  }

  const date = parseDate(value);
  return new Intl.DateTimeFormat("az-AZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
}

function getCalendarDays(monthDate: Date) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayBasedOffset = (firstDay.getDay() + 6) % 7;
  const days: Array<Date | null> = Array.from({ length: mondayBasedOffset }, () => null);

  for (let day = 1; day <= daysInMonth; day += 1) {
    days.push(new Date(year, month, day));
  }

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  return days;
}

function getDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const radius = 6371;
  const toRad = (value: number) => (value * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;

  return radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getNearestAirport(lat: number, lng: number) {
  return airports.reduce((nearest, airport) => {
    const distance = getDistanceKm(lat, lng, airport.lat, airport.lng);

    return distance < nearest.distance ? { airport, distance } : nearest;
  }, { airport: airports[0], distance: Number.POSITIVE_INFINITY }).airport;
}

export function HeroSearchTabs() {
  const today = useMemo(() => todayValue(), []);
  const [activeTab, setActiveTab] = useState<SearchTab>("flight");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [geoStatus, setGeoStatus] = useState("Yaxın hava limanı tapılır...");
  const [departureDate, setDepartureDate] = useState(today);
  const [returnDate, setReturnDate] = useState("");
  const [oneWay, setOneWay] = useState(false);
  const [openCalendar, setOpenCalendar] = useState<CalendarTarget | null>(null);
  const [calendarMonth, setCalendarMonth] = useState(() => parseDate(today));
  const [passengerMenuOpen, setPassengerMenuOpen] = useState(false);
  const [travelClass, setTravelClass] = useState<TravelClass>("economy");
  const [passengers, setPassengers] = useState<Record<PassengerKey, number>>({
    adults: 1,
    children: 0,
    infants: 0
  });

  const passengerTotal = passengers.infants + passengers.children + passengers.adults;
  const activeCalendarValue = openCalendar === "return" ? returnDate : departureDate;
  const minDate = openCalendar === "return" ? departureDate || today : today;

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setGeoStatus("Geolokasiya dəstəklənmir");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nearestAirport = getNearestAirport(position.coords.latitude, position.coords.longitude);
        setFrom(`${nearestAirport.city} (${nearestAirport.code})`);
        setGeoStatus(`Ən yaxın hava limanı: ${nearestAirport.city} (${nearestAirport.code})`);
      },
      () => {
        setGeoStatus("Geolokasiya icazəsi verilmədi");
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 300000 }
    );
  }, []);

  function selectDate(value: string) {
    if (openCalendar === "departure") {
      setDepartureDate(value);
      setCalendarMonth(parseDate(value));

      if (returnDate && returnDate < value) {
        setReturnDate("");
      }

      if (!oneWay) {
        setOpenCalendar("return");
        return;
      }
    }

    if (openCalendar === "return") {
      setReturnDate(value);
    }

    setOpenCalendar(null);
  }

  function openDatePicker(target: CalendarTarget) {
    const dateValue = target === "return" ? returnDate || departureDate || today : departureDate || today;
    setPassengerMenuOpen(false);
    setCalendarMonth(parseDate(dateValue));
    setOpenCalendar((current) => (current === target ? null : target));
  }

  function togglePassengerMenu() {
    setOpenCalendar(null);
    setPassengerMenuOpen((current) => !current);
  }

  function updatePassengers(key: PassengerKey, step: 1 | -1) {
    setPassengers((current) => {
      const nextValue = current[key] + step;
      const minValue = passengerLabels[key].min;

      return {
        ...current,
        [key]: Math.max(minValue, nextValue)
      };
    });
  }

  function toggleOneWay() {
    setOneWay((current) => {
      const next = !current;

      if (next) {
        setReturnDate("");
        setOpenCalendar(null);
      } else {
        setOpenCalendar("return");
        setCalendarMonth(parseDate(departureDate || today));
      }

      return next;
    });
  }

  function renderCalendar(target: CalendarTarget) {
    if (openCalendar !== target) {
      return null;
    }

    return (
      <div
        className={cn(
          "absolute left-1/2 top-[calc(100%+12px)] z-[80] w-[min(360px,calc(100vw-2rem))] -translate-x-1/2 rounded-[26px] border border-slate-200 bg-white p-4 text-slate-900 shadow-[0_26px_80px_rgba(8,26,56,0.24)]",
          target === "departure" ? "xl:left-0 xl:translate-x-0" : "xl:left-auto xl:right-0 xl:translate-x-0"
        )}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-brand-50 hover:text-brand-600"
            onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))}
            type="button"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-brand-600">
              {target === "departure" ? "Gediş tarixi" : "Dönüş tarixi"}
            </p>
            <p className="font-display text-xl font-bold">
              {monthNames[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
            </p>
          </div>
          <button
            className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-brand-50 hover:text-brand-600"
            onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))}
            type="button"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold uppercase text-slate-400">
          {weekDays.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-7 gap-1">
          {getCalendarDays(calendarMonth).map((date, index) => {
            const value = date ? toDateValue(date) : "";
            const isDisabled = !date || value < minDate;
            const isSelected = value === activeCalendarValue;

            return (
              <button
                className={cn(
                  "grid h-10 place-items-center rounded-2xl text-sm font-bold transition",
                  !date && "pointer-events-none opacity-0",
                  isDisabled && "cursor-not-allowed text-slate-300",
                  !isDisabled && !isSelected && "text-slate-700 hover:bg-brand-50 hover:text-brand-600",
                  isSelected && "bg-brand-500 text-white shadow-lg shadow-brand-500/25"
                )}
                disabled={isDisabled}
                key={`${value}-${index}`}
                onClick={() => selectDate(value)}
                type="button"
              >
                {date?.getDate()}
              </button>
            );
          })}
        </div>

        {target === "return" ? (
          <button
            className="mt-4 w-full rounded-2xl border border-dashed border-brand-200 bg-brand-50 px-4 py-3 text-sm font-bold text-brand-700 transition hover:bg-brand-100"
            onClick={toggleOneWay}
            type="button"
          >
            Dönüş bileti lazım deyil
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "overflow-visible rounded-[34px] border border-white/70 bg-white/95 p-3 text-ink shadow-[0_24px_80px_rgba(4,18,45,0.22)] backdrop-blur transition-[padding] duration-200",
        passengerMenuOpen ? "pb-[450px] xl:pb-[390px]" : ""
      )}
    >
      <div className="mb-3 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition",
                isActive
                  ? "bg-navy text-white shadow-lg shadow-navy/20"
                  : "bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-700"
              )}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              type="button"
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "flight" ? (
        <form
          action="/flights"
          className="relative grid gap-3 xl:grid-cols-[1.1fr_1.1fr_1fr_1fr_1.35fr_auto] xl:items-stretch"
        >
          <label className="group relative min-h-[86px] rounded-[26px] border border-slate-200 bg-white px-5 py-4 shadow-sm transition focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100">
            <span className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
              <LocateFixed className="h-3.5 w-3.5 text-brand-500" />
              Haradan
            </span>
            <input
              className="w-full bg-transparent text-base font-bold text-slate-900 outline-none placeholder:text-slate-400"
              name="from"
              onChange={(event) => setFrom(event.target.value)}
              placeholder="Şəhər və ya aeroport"
              value={from}
            />
            <span className="mt-2 block truncate text-[11px] font-semibold text-slate-400">{geoStatus}</span>
          </label>

          <label className="min-h-[86px] rounded-[26px] border border-slate-200 bg-white px-5 py-4 shadow-sm transition focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100">
            <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Hara</span>
            <input
              className="w-full bg-transparent text-base font-bold text-slate-900 outline-none placeholder:text-slate-400"
              name="to"
              onChange={(event) => setTo(event.target.value)}
              placeholder="Şəhər və ya aeroport"
              value={to}
            />
          </label>

          <div className="relative">
            <button
              className={cn(
                "flex min-h-[86px] w-full flex-col justify-center rounded-[26px] border bg-white px-5 py-4 text-left shadow-sm transition hover:border-brand-300 focus:outline-none",
                openCalendar === "departure"
                  ? "border-brand-400 ring-4 ring-brand-100"
                  : "border-slate-200 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              )}
              onClick={() => openDatePicker("departure")}
              type="button"
            >
              <span className="mb-3 flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Gediş tarixi
                <CalendarDays className="h-4 w-4 text-brand-500" />
              </span>
              <span className="text-base font-bold text-slate-900">{formatDisplayDate(departureDate)}</span>
            </button>
            {renderCalendar("departure")}
          </div>

          <div className="relative">
            <button
              className={cn(
                "flex min-h-[86px] w-full flex-col justify-center rounded-[26px] border bg-white px-5 py-4 text-left shadow-sm transition focus:outline-none",
                openCalendar === "return"
                  ? "border-brand-400 ring-4 ring-brand-100"
                  : oneWay
                    ? "border-dashed border-slate-200 text-slate-400 focus:ring-4 focus:ring-brand-100"
                    : "border-slate-200 hover:border-brand-300 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              )}
              onClick={() => openDatePicker("return")}
              type="button"
            >
              <span className="mb-3 flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Dönüş tarixi
                <CalendarDays className="h-4 w-4 text-brand-500" />
              </span>
              <span className={cn("text-base font-bold", oneWay || !returnDate ? "text-slate-400" : "text-slate-900")}>
                {oneWay ? "Lazım deyil" : returnDate ? formatDisplayDate(returnDate) : "Tarix seç"}
              </span>
            </button>
            {renderCalendar("return")}
          </div>

          <div className="relative">
            <button
              className="flex min-h-[86px] w-full items-center justify-between gap-4 rounded-[26px] border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition hover:border-brand-300 focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100"
              onClick={togglePassengerMenu}
              type="button"
            >
              <span>
                <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  <Users className="h-4 w-4 text-brand-500" />
                  Sərnişinlər
                </span>
                <span className="block text-base font-bold text-slate-900">
                  {passengerTotal}, {travelClass === "economy" ? "Ekonom" : "Biznes"}
                </span>
              </span>
              <ChevronDown className={cn("h-5 w-5 text-slate-500 transition", passengerMenuOpen ? "rotate-180" : "")} />
            </button>

            {passengerMenuOpen ? (
              <div className="absolute left-1/2 top-[calc(100%+12px)] z-[90] max-h-[min(430px,calc(100vh-150px))] w-[min(380px,calc(100vw-2rem))] -translate-x-1/2 overflow-y-auto rounded-[24px] border border-slate-200 bg-white p-4 text-slate-900 shadow-[0_24px_70px_rgba(8,26,56,0.24)] xl:left-auto xl:right-0 xl:translate-x-0">
                <div className="space-y-3">
                  {(Object.keys(passengerLabels) as PassengerKey[]).map((key) => (
                    <div className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3" key={key}>
                      <div>
                        <p className="font-bold">{passengerLabels[key].title}</p>
                        <p className="text-sm font-semibold text-slate-400">{passengerLabels[key].subtitle}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-brand-300 hover:text-brand-600 disabled:opacity-35"
                          disabled={passengers[key] <= passengerLabels[key].min}
                          onClick={() => updatePassengers(key, -1)}
                          type="button"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-5 text-center text-lg font-bold">{passengers[key]}</span>
                        <button
                          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-brand-300 hover:text-brand-600"
                          onClick={() => updatePassengers(key, 1)}
                          type="button"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 rounded-2xl bg-slate-100 p-1">
                  {(["economy", "business"] as TravelClass[]).map((item) => (
                    <button
                      className={cn(
                        "rounded-xl px-4 py-3 text-sm font-bold transition",
                        travelClass === item ? "bg-white text-brand-600 shadow-sm" : "text-slate-600 hover:text-slate-900"
                      )}
                      key={item}
                      onClick={() => setTravelClass(item)}
                      type="button"
                    >
                      {item === "economy" ? "Ekonom" : "Biznes"}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <Button className="min-h-[86px] px-8 text-base xl:h-full xl:min-w-[128px]" type="submit">
            <Search className="mr-2 h-5 w-5" />
            Bilet axtar
          </Button>

          <input name="departureDate" type="hidden" value={departureDate} />
          <input name="returnDate" type="hidden" value={oneWay ? "" : returnDate} />
          <input name="tripType" type="hidden" value={oneWay ? "one-way" : "round-trip"} />
          <input name="passengers" type="hidden" value={passengerTotal} />
          <input name="infants" type="hidden" value={passengers.infants} />
          <input name="children" type="hidden" value={passengers.children} />
          <input name="adults" type="hidden" value={passengers.adults} />
          <input name="class" type="hidden" value={travelClass} />
        </form>
      ) : null}

      {activeTab === "tour" ? <SearchForm className="border-0 bg-transparent p-0 shadow-none" /> : null}

      {activeTab === "hotel" ? (
        <form className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          <Input className="min-h-[56px] rounded-3xl" name="destination" placeholder="Şəhər və ya hotel" />
          <Input className="min-h-[56px] rounded-3xl" min={today} name="checkIn" type="date" />
          <Input className="min-h-[56px] rounded-3xl" min={today} name="checkOut" type="date" />
          <Input className="min-h-[56px] rounded-3xl" min={1} name="guests" placeholder="Qonaq sayı" type="number" />
          <Button className="min-h-[56px] px-8 text-base" disabled type="button">
            Tezliklə
          </Button>
        </form>
      ) : null}
    </div>
  );
}
