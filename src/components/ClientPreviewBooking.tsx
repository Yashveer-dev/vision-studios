"use client";

import { useState } from "react";
import { buildWhatsappHref, type PreviewClientConfig } from "@/lib/studio-data";

const TIME_WINDOWS = ["Morning (10:00)", "Afternoon (14:30)", "Evening (18:00)"] as const;

function formatMoney(amount: number, currency: PreviewClientConfig["currency"]): string {
  if (currency === "INR") {
    return `₹${amount.toLocaleString("en-IN")}`;
  }
  if (currency === "AED") {
    return `AED ${amount.toLocaleString("en-US")}`;
  }
  return `$${amount.toLocaleString("en-US")}`;
}

export function ClientPreviewBooking({ client }: { client: PreviewClientConfig }) {
  const [selectedOffering, setSelectedOffering] = useState<string>(
    client.offerings[0]?.name ?? "Private consultation"
  );
  const [guestName, setGuestName] = useState<string>("");
  const [timeWindow, setTimeWindow] = useState<string>(TIME_WINDOWS[0]);
  const [nights, setNights] = useState<number>(3);
  const [guests, setGuests] = useState<number>(2);

  const isHospitality = client.niche === "hospitality";
  const directTotal = nights * client.nightlyOrConsultPrice;
  const otaCommissionPct = client.commissionSavingsPct ?? 18;
  const estimatedSavings = Math.round((directTotal * otaCommissionPct) / 100);

  const cleanGuest = guestName.trim() || "Guest";
  const bookingMessage = isHospitality
    ? [
        `Hello ${client.brandName},`,
        `I would like to check direct availability (zero platform fee):`,
        `Guest name: ${cleanGuest}`,
        `Preference: ${selectedOffering}`,
        `Duration: ${nights} nights for ${guests} guests`,
        `Estimated direct rate: ${formatMoney(directTotal, client.currency)}`
      ].join("\n")
    : [
        `Hello ${client.brandName},`,
        `I would like to request an appointment:`,
        `Name: ${cleanGuest}`,
        `Service: ${selectedOffering}`,
        `Preferred window: ${timeWindow}`
      ].join("\n");

  const waHref = buildWhatsappHref(client.whatsappNumber, bookingMessage);

  return (
    <div className="stock">
      <div className="stock-inner">
        <h3>
          {isHospitality ? "Direct stay reservation" : "Private appointment card"}
        </h3>
        <p className="price-sub" style={{ marginTop: "var(--space-2xs)" }}>
          {client.rateLabel}
        </p>

        <div className="field-group">
          <span className="field-label">
            {isHospitality ? "Select suite or buyout" : "Select service"}
          </span>
          <div className="chip-row">
            {client.offerings.map((item) => (
              <button
                key={item.number}
                type="button"
                className="chip"
                aria-pressed={selectedOffering === item.name}
                onClick={() => setSelectedOffering(item.name)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {isHospitality ? (
          <div className="form-grid-2">
            <label className="field-group">
              <span className="field-label">Nights</span>
              <input
                type="number"
                min={1}
                max={21}
                className="field-input num"
                value={nights}
                onChange={(e) =>
                  setNights(Math.max(1, Math.min(21, Number(e.target.value) || 1)))
                }
              />
            </label>
            <label className="field-group">
              <span className="field-label">Guests</span>
              <input
                type="number"
                min={1}
                max={12}
                className="field-input num"
                value={guests}
                onChange={(e) =>
                  setGuests(Math.max(1, Math.min(12, Number(e.target.value) || 1)))
                }
              />
            </label>
          </div>
        ) : (
          <div className="field-group">
            <span className="field-label">Preferred time window</span>
            <div className="chip-row">
              {TIME_WINDOWS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  className="chip num"
                  aria-pressed={timeWindow === slot}
                  onClick={() => setTimeWindow(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}

        <label className="field-group">
          <span className="field-label">Your name</span>
          <input
            type="text"
            className="field-input"
            placeholder="Enter your full name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
          />
        </label>

        {isHospitality && (
          <div
            className="ruled"
            style={{ marginTop: "var(--space-lg)", paddingTop: "var(--space-sm)" }}
          >
            <div className="hours-row">
              <span className="hours-day">Direct house total ({nights} nights)</span>
              <span className="hours-time num">
                {formatMoney(directTotal, client.currency)}
              </span>
            </div>
            <div className="hours-row">
              <span className="hours-day">
                Saved vs {otaCommissionPct}% booking platforms
              </span>
              <span className="hours-time num">
                {formatMoney(estimatedSavings, client.currency)}
              </span>
            </div>
          </div>
        )}

        <div className="enquiry-footer">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            {isHospitality ? "Confirm direct on WhatsApp" : "Request slot on WhatsApp"}
          </a>
          <span className="hero-note">Instant WhatsApp confirmation</span>
        </div>
      </div>
    </div>
  );
}
