"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star
} from "lucide-react";
import {
  buildWhatsappHref,
  type ClinicPreviewConfig
} from "@/lib/studio-data";

export function ClinicFlagship({ config }: { config: ClinicPreviewConfig }) {
  const [customBrand, setCustomBrand] = useState(config.brandName);
  const [customMonogram, setCustomMonogram] = useState(config.monogram);
  const [customCity, setCustomCity] = useState(config.city);
  const [customAddress, setCustomAddress] = useState(config.addressLine);
  const [customPhone, setCustomPhone] = useState(config.whatsappDisplay);
  const [customServices, setCustomServices] = useState<string[]>([]);
  const [activeDeptIdx, setActiveDeptIdx] = useState(0);
  const [selectedService, setSelectedService] = useState(
    config.departments[0]?.items[0]?.title ?? "Private Consultation"
  );
  const [selectedDoctor, setSelectedDoctor] = useState(
    config.specialists[0]?.name ?? "First Available Specialist"
  );
  const [selectedPathway, setSelectedPathway] = useState(config.pathways[0]);
  const [selectedSlot, setSelectedSlot] = useState(config.timeSlots[0]);
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("for")?.trim();
    if (f) {
      setCustomBrand(f);
      const words = f.replace(/[^A-Za-z0-9 ]/g, "").trim().split(/\s+/).filter(Boolean);
      const mono = words.length >= 2 ? (words[0][0] + words[1][0]).toUpperCase() : f.slice(0, 2).toUpperCase();
      if (mono) setCustomMonogram(mono);
    }
    const c = q.get("city")?.trim();
    if (c) setCustomCity(c);
    const a = q.get("addr")?.trim();
    if (a) setCustomAddress(a);
    else if (c) setCustomAddress(c);
    const p = q.get("phone")?.trim();
    if (p) setCustomPhone(p);
    const svcs = q.get("services")?.split("|").map((s) => s.trim()).filter(Boolean);
    if (svcs && svcs.length > 0) {
      setCustomServices(svcs.slice(0, 3));
      setSelectedService(svcs[0]);
    }
  }, []);

  const activeDept = config.departments[activeDeptIdx] ?? config.departments[0];
  const cleanName = patientName.trim() || "Patient";

  const whatsappMsg = [
    `Hello ${config.advisorName ? config.advisorName + " at " : ""}${customBrand},`,
    `I would like to book an appointment:`,
    `Name: ${cleanName}`,
    `Treatment: ${selectedService}`,
    `Preferred Doctor: ${selectedDoctor}`,
    `Pathway: ${selectedPathway}`,
    `Preferred Time: ${selectedSlot}`
  ].join("\n");

  const clinicWaUrl = buildWhatsappHref(config.whatsappNumber, whatsappMsg);

  const pickDoctor = (docName: string) => {
    setSelectedDoctor(docName);
    document.getElementById("clinic-concierge")?.scrollIntoView({ behavior: "smooth" });
  };

  const pickService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    document.getElementById("clinic-concierge")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-clinic">
      {/* High-Contrast VISION Studios Claim Bar with VIP ?for= continuity */}
      <div className="vs-claim-bar">
        <div className="vs-claim-inner">
          <span className="vs-claim-left">
            <span className="vs-claim-dot" aria-hidden="true" />
            <span>
              Clinic Flagship Edition
              {customBrand !== config.brandName ? ` · Preview for ${customBrand}` : " · by VISION Studios"}
            </span>
          </span>
          <div className="vs-claim-actions">
            <Link
              href={`/?for=${encodeURIComponent(customBrand)}`}
              className="vs-claim-back"
            >
              VISION Studios
            </Link>
            <Link
              href={`/?for=${encodeURIComponent(customBrand)}#commission`}
              className="vs-claim-cta"
            >
              <span>Launch in 48h ($1,000 + $50/mo)</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* DHA / Dubai Live Operations Trust Rail */}
      <div className="cl-trust-rail">
        <div className="pv-wrap cl-trust-rail-inner">
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <ShieldCheck size={13} style={{ color: "var(--cl-emerald)" }} />
            {config.licenseBadge}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Star size={13} style={{ color: "var(--cl-brass)" }} />
            {config.ratingLabel}
          </span>
          <span>{config.hoursBadge}</span>
        </div>
      </div>

      {/* Clinical Header */}
      <header className="cl-header">
        <div className="pv-wrap cl-header-inner">
          <div className="cl-brand">
            <span className="cl-monogram">{customMonogram}</span>
            <div>
              <div className="cl-brand-name">{customBrand}</div>
              <div style={{ fontSize: "0.74rem", color: "var(--cl-muted)" }}>
                {customCity}
              </div>
            </div>
          </div>

          <nav className="cl-nav" aria-label="Clinic navigation">
            <a href="#specialists">Specialists</a>
            <a href="#departments">Treatments</a>
            <a href="#clinic-concierge">WhatsApp Desk</a>
          </nav>

          <a href="#clinic-concierge" className="cl-btn" style={{ minHeight: 40, padding: "0 18px" }}>
            <Calendar size={15} />
            <span>Book Consult</span>
          </a>
        </div>
      </header>

      <main>
        {/* Asymmetric Sunlit Hero */}
        <section className="cl-hero">
          <div className="pv-wrap cl-hero-grid">
            <div>
              <h1 className="cl-h1">
                {config.headline} <em>{config.headlineAccent}</em>
              </h1>
              <p className="cl-sub">{config.subheadline}</p>

              <div className="cl-pills">
                {(customServices.length > 0 ? customServices : config.trustPills).map((pill) => (
                  <span key={pill} className="cl-pill">
                    {pill}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
                <a href="#clinic-concierge" className="cl-btn">
                  <MessageCircle size={16} />
                  <span>30-Second WhatsApp Booking</span>
                </a>
                <a href="#specialists" className="cl-btn cl-btn-ghost">
                  <span>Meet the Doctors</span>
                </a>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 18,
                  fontSize: "0.82rem",
                  color: "var(--cl-muted)"
                }}
              >
                <MapPin size={14} style={{ color: "var(--cl-emerald)" }} />
                <span>{customAddress}</span>
              </div>
            </div>

            <div className="cl-hero-frame">
              <img src={config.heroImage} alt={config.heroAlt} />
              <div className="cl-hero-caption">
                <strong>{config.caseTag}</strong>
                <span style={{ color: "var(--cl-emerald)", fontWeight: 600 }}>
                  {config.languages.join(" · ")}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Named Verified Specialist Roster */}
        <section id="specialists" className="cl-band cl-band-stone">
          <div className="pv-wrap">
            <h2 className="cl-h2">Your clinical specialists</h2>
            <p style={{ margin: "8px 0 0", color: "var(--cl-muted)", fontSize: "0.94rem" }}>
              Select your preferred doctor to pre-fill your direct WhatsApp consultation below.
            </p>

            <div className="cl-doc-grid">
              {config.specialists.map((doc) => {
                const isPicked = selectedDoctor === doc.name;
                const initials = doc.name
                  .replace("Dr. ", "")
                  .split(" ")
                  .map((s) => s[0])
                  .join("")
                  .slice(0, 2);
                return (
                  <div
                    key={doc.name}
                    className={`cl-doc-card ${isPicked ? "is-picked" : ""}`}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span className="cl-doc-avatar">{initials}</span>
                        <span className="cl-doc-cred">{doc.credential}</span>
                      </div>
                      <div className="cl-doc-name">{doc.name}</div>
                      <div className="cl-doc-role">{doc.role}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--cl-emerald)", fontWeight: 600 }}>
                        {doc.focus}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="cl-doc-btn"
                      onClick={() => pickDoctor(doc.name)}
                    >
                      {isPicked
                        ? "Selected for WhatsApp ✓"
                        : `Book with Dr. ${doc.name.replace(/^Dr\.\s*/i, "").split(" ")[0]}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Curated Department Tabs (Zero 1,500-line scroll fatigue!) */}
        <section id="departments" className="cl-band">
          <div className="pv-wrap">
            <h2 className="cl-h2">Clinical pathways</h2>
            <div className="cl-dept-tabs" role="tablist">
              {config.departments.map((dept, idx) => (
                <button
                  key={dept.id}
                  type="button"
                  role="tab"
                  aria-selected={activeDeptIdx === idx}
                  className="cl-dept-tab"
                  onClick={() => {
                    setActiveDeptIdx(idx);
                    if (dept.items[0]) setSelectedService(dept.items[0].title);
                  }}
                >
                  {dept.name}
                </button>
              ))}
            </div>

            <div className="cl-service-grid">
              {activeDept.items.map((item) => {
                const isPicked = selectedService === item.title;
                return (
                  <button
                    key={item.title}
                    type="button"
                    className={`cl-service-card ${isPicked ? "is-picked" : ""}`}
                    onClick={() => pickService(item.title)}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.72rem",
                          color: "var(--cl-emerald)",
                          fontWeight: 600
                        }}
                      >
                        {item.meta}
                      </span>
                      <div
                        style={{
                          fontSize: "1.06rem",
                          fontWeight: 600,
                          marginTop: 6,
                          color: "var(--cl-ink)"
                        }}
                      >
                        {item.title}
                      </div>
                      <p
                        style={{
                          margin: "8px 0 0",
                          fontSize: "0.86rem",
                          color: "var(--cl-muted)",
                          lineHeight: 1.5
                        }}
                      >
                        {item.detail}
                      </p>
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "var(--cl-emerald)"
                      }}
                    >
                      {isPicked ? (
                        <>
                          <Check size={14} /> Selected
                        </>
                      ) : (
                        <>Select treatment →</>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive 3-Step Medical WhatsApp Concierge Desk */}
        <section id="clinic-concierge" className="cl-band cl-band-stone">
          <div className="pv-wrap cl-triage-grid">
            <div>
              <h2 className="cl-h2">Direct WhatsApp reception</h2>
              <p style={{ margin: "12px 0 0", color: "var(--cl-muted)", fontSize: "0.94rem" }}>
                Every patient request arrives pre-sorted with doctor preference,
                concern, and insurance or smile-photo status — straight to{" "}
                <strong style={{ color: "var(--cl-ink)" }}>
                  {customPhone}
                </strong>
                .
              </p>

              <div
                style={{
                  marginTop: 24,
                  borderTop: "1px solid var(--cl-ink)"
                }}
              >
                {config.hours.map((row) => (
                  <div
                    key={row.day}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "12px 0",
                      borderBottom: "1px solid var(--cl-line)",
                      fontSize: "0.88rem"
                    }}
                  >
                    <strong>{row.day}</strong>
                    <span style={{ color: "var(--cl-muted)" }}>{row.time}</span>
                  </div>
                ))}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    fontSize: "0.88rem"
                  }}
                >
                  <strong>Location</strong>
                  <span style={{ color: "var(--cl-muted)", textAlign: "right" }}>
                    {customAddress}
                  </span>
                </div>
              </div>
            </div>

            <div className="cl-triage-card">
              <div style={{ fontWeight: 600, fontSize: "1.12rem" }}>
                Book with {customBrand}
              </div>

              <div className="field-group">
                <span className="field-label">1. Doctor preference</span>
                <div className="chip-row">
                  {config.specialists.map((doc) => (
                    <button
                      key={doc.name}
                      type="button"
                      className="chip"
                      aria-pressed={selectedDoctor === doc.name}
                      onClick={() => setSelectedDoctor(doc.name)}
                    >
                      {doc.name}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={selectedDoctor === "First Available Specialist"}
                    onClick={() => setSelectedDoctor("First Available Specialist")}
                  >
                    First Available
                  </button>
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">2. Consultation pathway</span>
                <div className="chip-row">
                  {config.pathways.map((path) => (
                    <button
                      key={path}
                      type="button"
                      className="chip"
                      aria-pressed={selectedPathway === path}
                      onClick={() => setSelectedPathway(path)}
                    >
                      {path}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">3. Preferred window</span>
                <div className="chip-row">
                  {config.timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className="chip num"
                      aria-pressed={selectedSlot === slot}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <label className="field-group">
                <span className="field-label">4. Patient name</span>
                <input
                  type="text"
                  className="field-input"
                  placeholder="Enter full name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                />
              </label>

              <div
                style={{
                  marginTop: 22,
                  paddingTop: 18,
                  borderTop: "1px solid var(--cl-line)",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12
                }}
              >
                <a
                  href={clinicWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cl-btn"
                >
                  <MessageCircle size={16} />
                  <span>Test Patient WhatsApp Flow</span>
                </a>
                <span style={{ fontSize: "0.78rem", color: "var(--cl-muted)" }}>
                  Routes to {config.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        style={{
          padding: "26px 0",
          background: "var(--cl-bg)",
          borderTop: "1px solid var(--cl-line)",
          fontSize: "0.8rem",
          color: "var(--cl-muted)"
        }}
      >
        <div
          className="pv-wrap"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 12
          }}
        >
          <span>
            © 2026 {customBrand} · {customAddress}
          </span>
          <span>
            {config.hoursBadge} · {customPhone}
          </span>
        </div>
      </footer>
    </div>
  );
}
