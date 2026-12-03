"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { formatPrice, plural } from "@/lib/format";

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function nightsBetween(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 0;
  const diff = (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86_400_000;
  return diff > 0 ? Math.round(diff) : 0;
}

export function PriceCard({ price, maxGuests }: { price: number; maxGuests: number }) {
  const today = new Date().toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(Math.min(2, maxGuests));
  const [requested, setRequested] = useState(false);
  const nights = nightsBetween(checkIn, checkOut);

  return (
    <div className="surface-raised overflow-hidden rounded-panel border border-fog shadow-raised">
      <div className="surface-pine px-6 py-5">
        <p className="tnum text-3xl font-extrabold tracking-title">
          {formatPrice(price)} <span className="text-base font-normal tracking-normal text-on-pine-muted">a night</span>
        </p>
      </div>
      <form
        aria-label="Choose your dates"
        className="space-y-4 p-6"
        onSubmit={(e) => {
          e.preventDefault();
          setRequested(true);
        }}
      >
        <div className="grid gap-3 min-[420px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <Field label="Check in">
            {(control) => (
              <Input
                {...control}
                type="date"
                required
                min={today}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  setRequested(false);
                  if (checkOut && e.target.value >= checkOut) setCheckOut("");
                }}
              />
            )}
          </Field>
          <Field label="Check out">
            {(control) => (
              <Input
                {...control}
                type="date"
                required
                min={checkIn ? addDays(checkIn, 1) : today}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setRequested(false);
                }}
              />
            )}
          </Field>
        </div>
        <Field label="Guests">
          {(control) => (
            <Select {...control} value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
              {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {plural(n, "guest")}
                </option>
              ))}
            </Select>
          )}
        </Field>

        {nights > 0 && (
          <dl className="tnum space-y-2 border-t border-fog pt-4 text-ui">
            <div className="flex justify-between">
              <dt className="text-moss">
                {formatPrice(price)} × {plural(nights, "night")}
              </dt>
              <dd>{formatPrice(price * nights)}</dd>
            </div>
            <div className="flex justify-between font-semibold">
              <dt>Total before taxes</dt>
              <dd>{formatPrice(price * nights)}</dd>
            </div>
          </dl>
        )}

        <Button type="submit" variant="primary" fullWidth>
          Request to book
        </Button>
        {requested ? (
          <Alert tone="note">
            Booking isn&apos;t open yet in this preview, so no request was sent. Your dates stay here while you look
            around.
          </Alert>
        ) : (
          <p className="text-center text-sm text-moss">You won&apos;t be charged.</p>
        )}
      </form>
    </div>
  );
}
