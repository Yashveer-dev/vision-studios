"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Calendar,
  Car,
  Check,
  Coffee,
  Compass,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Wifi
} from "lucide-react";
import { WalkthroughShowcase } from "@/components/WalkthroughShowcase";

const NIGHTLY_BASE = 245;

export function CharlestonBnb() {
  const [nights, setNights] = useState(3);
  const [stayMode, setStayMode] = useState<"bnb" | "cottage">("bnb");

  const directTotal = NIGHTLY_BASE * nights;
  const airbnbTotal = Math.round(directTotal * 1.23);
  const bookingTotal = Math.round(directTotal * 1.29);
  const vrboTotal = Math.round(directTotal * 1.33);
  const maxSavings = vrboTotal - directTotal;

  return (
    <div
      className="w-clinic"
      style={{
        background: "#F7F4EE",
        color: "#1B241E"
      }}
    >
      {/* VISION Studios Custom Preview Bar */}
      <div className="vs-claim-bar">
        <div className="vs-claim-inner">
          <span className="vs-claim-left">
            <span className="vs-claim-dot" aria-hidden="true" />
            <span>
              Bespoke Charleston Edition · Crafted for 22 Charlotte (Plugs into your existing freetobook calendar)
            </span>
          </span>
          <div className="vs-claim-actions">
            <Link href="/" className="vs-claim-back">
              VISION Studios
            </Link>
            <Link
              href="/?for=22%20Charlotte#commission"
              className="vs-claim-cta"
            >
              <span>Launch Live on 22Charlotte.com ($1,000 flat)</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Header */}
      <header
        className="cl-header"
        style={{
          background: "rgba(247, 244, 238, 0.94)",
          borderBottom: "1px solid rgba(30, 53, 43, 0.1)"
        }}
      >
        <div className="pv-wrap cl-header-inner">
          <div className="cl-brand">
            <span
              className="cl-monogram"
              style={{
                background: "#1E352B",
                color: "#F7F4EE",
                fontFamily: "var(--font-serif)",
                fontSize: "1.05rem"
              }}
            >
              22
            </span>
            <div>
              <div className="cl-brand-name" style={{ color: "#1E352B" }}>
                22 Charlotte
              </div>
              <div style={{ fontSize: "0.74rem", color: "#58665E" }}>
                The Historic District · Charleston, South Carolina
              </div>
            </div>
          </div>

          <nav className="cl-nav" aria-label="22 Charlotte navigation">
            <a href="#main-house">Main House</a>
            <a href="#direct-savings">Book Direct</a>
            <a href="#cozy-cottage">Cozy Cottage (30+ Days)</a>
            <a href="#etiquette">House Etiquette</a>
          </nav>

          <a
            href="https://22charlotte.com/reserve-your-stay"
            target="_blank"
            rel="noopener noreferrer"
            className="cl-btn"
            style={{
              minHeight: 40,
              padding: "0 18px",
              background: "#1E352B",
              color: "#F7F4EE"
            }}
          >
            <Calendar size={15} />
            <span>Reserve Direct</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="cl-hero">
          <div className="pv-wrap cl-hero-grid">
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 13px",
                  borderRadius: 999,
                  background: "rgba(30, 53, 43, 0.08)",
                  color: "#1E352B",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  marginBottom: 18
                }}
              >
                <Award size={14} />
                <span>#1 Traveler-Ranked B&amp;B in Charleston · 8.5 Years · 753 Reviews</span>
              </div>

              <h1 className="cl-h1" style={{ color: "#17241D" }}>
                Stay the way <em>Charlestonians</em> live.
              </h1>

              <p className="cl-sub" style={{ color: "#4B5850" }}>
                A private historic home in the heart of Charleston&rsquo;s Historic
                District — welcoming only a few couples at a time with family
                antiques, wide double piazzas, big home-cooked Southern
                breakfasts, and the lowest guaranteed rate when booked direct.
              </p>

              <div className="cl-pills">
                <span className="cl-pill">4.9★ · 753 Guest Reviews</span>
                <span className="cl-pill">Big Southern Breakfast Included</span>
                <span className="cl-pill">Free Parking &amp; WiFi</span>
                <span className="cl-pill">Guided Historic Tour (2+ Nights)</span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
                <a
                  href="#direct-savings"
                  className="cl-btn"
                  style={{ background: "#1E352B", color: "#F7F4EE" }}
                >
                  <span>Compare Direct Rate vs. OTAs</span>
                  <ArrowUpRight size={15} />
                </a>
                <a href="#cozy-cottage" className="cl-btn cl-btn-ghost">
                  <span>Cozy Cottage (30+ Days)</span>
                </a>
              </div>
            </div>

            <div className="cl-hero-frame">
              <img
                src="/images/charlotte-house.webp"
                alt="22 Charlotte Historic Home and double front piazzas in Charleston, South Carolina"
              />
              <div className="cl-hero-caption">
                <strong>22 Charlotte Street · Historic District</strong>
                <span style={{ color: "#1E352B", fontWeight: 600 }}>
                  Save 23%–33% Booking Direct
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Included With Every Direct Stay */}
        <section className="cl-band cl-band-stone" style={{ background: "#EFEAE0" }}>
          <div className="pv-wrap">
            <h2 className="cl-h2" style={{ color: "#17241D" }}>
              No nickel-and-diming. <em>Everything included.</em>
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
                marginTop: 24
              }}
            >
              {[
                {
                  icon: Coffee,
                  title: "Big Southern Breakfast",
                  desc: "Home-cooked daily breakfast that changes every morning — never an extra charge."
                },
                {
                  icon: Compass,
                  title: "Vaughan's Historic District Tour",
                  desc: "A personal ride-around tour of Historic Charleston included on 2+ night direct stays."
                },
                {
                  icon: Car,
                  title: "Complimentary Parking",
                  desc: "Walk straight to Charleston's best dining, tours, and carriage rides without garage fees."
                },
                {
                  icon: Wifi,
                  title: "Double Piazzas & WiFi",
                  desc: "Comfy outdoor porch seating for evening cocktails under the stars and moonlit oaks."
                }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{
                      background: "#FBF9F5",
                      border: "1px solid rgba(30, 53, 43, 0.12)",
                      borderRadius: 18,
                      padding: 20
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: "rgba(30, 53, 43, 0.08)",
                        color: "#1E352B",
                        display: "grid",
                        placeItems: "center",
                        marginBottom: 12
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <strong style={{ display: "block", fontSize: "0.98rem", color: "#17241D" }}>
                      {item.title}
                    </strong>
                    <p
                      style={{
                        margin: "6px 0 0",
                        fontSize: "0.85rem",
                        color: "#526058",
                        lineHeight: 1.5
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Direct vs OTA Markup Calculator (Using Vaughan's Exact Real Figures) */}
        <section id="direct-savings" className="cl-band">
          <div className="pv-wrap">
            <div style={{ maxWidth: "46rem" }}>
              <h2 className="cl-h2" style={{ color: "#17241D" }}>
                Why guests always save booking <em>direct.</em>
              </h2>
              <p
                style={{
                  marginTop: 10,
                  color: "#4B5850",
                  fontSize: "0.96rem",
                  lineHeight: 1.6
                }}
              >
                Third-party travel sites mark up our rates by{" "}
                <strong>23% to 33%</strong> — and OTA bookings do{" "}
                <strong>not</strong> include Vaughan&rsquo;s guided Historic
                District tour.
              </p>
            </div>

            <div
              className="cl-booking-shell"
              style={{
                marginTop: 26,
                background: "#FBF9F5",
                border: "1px solid rgba(30, 53, 43, 0.14)"
              }}
            >
              <div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                  <button
                    type="button"
                    className={`cl-tab ${stayMode === "bnb" ? "is-active" : ""}`}
                    onClick={() => setStayMode("bnb")}
                  >
                    Historic Main House B&amp;B
                  </button>
                  <button
                    type="button"
                    className={`cl-tab ${stayMode === "cottage" ? "is-active" : ""}`}
                    onClick={() => setStayMode("cottage")}
                  >
                    Cozy Cottage (30+ Days)
                  </button>
                </div>

                {stayMode === "bnb" ? (
                  <>
                    <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "#4B5850" }}>
                      Select length of stay (2+ nights includes guided Charleston tour)
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
                      {[2, 3, 4, 5, 7].map((n) => (
                        <button
                          key={n}
                          type="button"
                          className={`cl-tab num ${nights === n ? "is-active" : ""}`}
                          onClick={() => setNights(n)}
                        >
                          {n} nights
                        </button>
                      ))}
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gap: 10,
                        marginTop: 20
                      }}
                    >
                      {[
                        {
                          label: "Direct on 22Charlotte.com",
                          badge: "0% Markup + Guided Tour",
                          amount: directTotal,
                          highlight: true
                        },
                        {
                          label: "Airbnb (+23% OTA markup)",
                          badge: "No guided tour",
                          amount: airbnbTotal,
                          highlight: false
                        },
                        {
                          label: "Booking.com (+29% OTA markup)",
                          badge: "No guided tour",
                          amount: bookingTotal,
                          highlight: false
                        },
                        {
                          label: "VRBO (+33% OTA markup)",
                          badge: "No guided tour",
                          amount: vrboTotal,
                          highlight: false
                        }
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="num"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 12,
                            padding: "12px 14px",
                            borderRadius: 12,
                            background: row.highlight ? "#1E352B" : "#F3EFE7",
                            color: row.highlight ? "#F7F4EE" : "#2D3831"
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                              {row.label}
                            </div>
                            <div
                              style={{
                                fontSize: "0.74rem",
                                opacity: row.highlight ? 0.85 : 0.72
                              }}
                            >
                              {row.badge}
                            </div>
                          </div>
                          <strong style={{ fontSize: "1.05rem" }}>
                            ${row.amount.toLocaleString("en-US")}
                          </strong>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div style={{ display: "grid", gap: 12, fontSize: "0.92rem", color: "#36423A", lineHeight: 1.6 }}>
                    <strong style={{ fontSize: "1.1rem", color: "#17241D" }}>
                      Extended Stay · 30+ Days Only (Corporate &amp; Traveling Nurses)
                    </strong>
                    <p style={{ margin: 0 }}>
                      Month-to-month furnished garden cottage behind the historic
                      main house — mahogany queen rice bed, full marble kitchen,
                      utilities, DirecTV, WiFi, and street parking included.
                    </p>
                    <div
                      className="num"
                      style={{
                        padding: 14,
                        borderRadius: 12,
                        background: "#1E352B",
                        color: "#F7F4EE",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                      }}
                    >
                      <span>Monthly Rate (Seasonal · $500 Refundable Deposit)</span>
                      <strong>$2,250 – $3,000 / mo</strong>
                    </div>
                  </div>
                )}
              </div>

              <div
                style={{
                  background: "#F3EFE7",
                  borderRadius: 18,
                  padding: 22,
                  border: "1px solid rgba(30, 53, 43, 0.12)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 16
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "#1E352B",
                      fontWeight: 600
                    }}
                  >
                    Direct Reservation Summary
                  </div>
                  <div
                    className="num"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "2.35rem",
                      color: "#17241D",
                      marginTop: 8,
                      lineHeight: 1.05
                    }}
                  >
                    {stayMode === "bnb"
                      ? `Save up to $${maxSavings.toLocaleString("en-US")}`
                      : "$2,250 – $3,000/mo"}
                  </div>
                  <p style={{ fontSize: "0.86rem", color: "#4B5850", marginTop: 8, lineHeight: 1.55 }}>
                    {stayMode === "bnb"
                      ? `On a ${nights}-night stay vs. VRBO (+33%), plus complimentary daily Southern breakfast, parking, WiFi, and Vaughan's guided Historic District tour.`
                      : "All utilities, WiFi, DirecTV, and bed & bath linens included. Optional Main House breakfast at 8:30 AM with 24-hour notice."}
                  </p>

                  <div style={{ display: "grid", gap: 8, marginTop: 14, fontSize: "0.84rem", color: "#2D3831" }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <Check size={15} color="#1E352B" />
                      <span>Connects directly to your live freetobook calendar</span>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <Check size={15} color="#1E352B" />
                      <span>Need a single night? Email Vaughan to check override</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <a
                    href="https://22charlotte.com/reserve-your-stay"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cl-btn"
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      background: "#1E352B",
                      color: "#F7F4EE"
                    }}
                  >
                    <Calendar size={15} />
                    <span>Check Live Dates on freetobook</span>
                  </a>
                  <a
                    href="mailto:Vaughan@22Charlotte.com?subject=Direct%20Stay%20Inquiry%20%E2%80%94%2022%20Charlotte"
                    className="cl-btn cl-btn-ghost"
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    <Mail size={15} />
                    <span>Email Vaughan@22Charlotte.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main House & Cozy Cottage Real Photography */}
        <section id="main-house" className="cl-band cl-band-stone" style={{ background: "#EFEAE0" }}>
          <div className="pv-wrap">
            <h2 className="cl-h2" style={{ color: "#17241D" }}>
              Antique suites &amp; the <em>garden cottage.</em>
            </h2>
            <p style={{ marginTop: 8, color: "#4B5850", maxWidth: "42rem", lineHeight: 1.6 }}>
              Decorated with our family&rsquo;s antiques, oriental rugs, and
              original paintings — real Charleston character you won&rsquo;t
              find at chain hotels.
            </p>

            <div
              id="cozy-cottage"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 20,
                marginTop: 26
              }}
            >
              {[
                {
                  img: "/images/charlotte-sitting.webp",
                  tag: "MAIN HOUSE · SECOND FLOOR",
                  title: "Private Antique Guest Suites",
                  copy: "Queen canopy beds, family heirloom furniture, private en-suite baths, and quiet sitting parlors welcoming only a few couples at a time."
                },
                {
                  img: "/images/charlotte-bath.webp",
                  tag: "EN-SUITE BATHS",
                  title: "Spacious Private Baths & Soaking Tubs",
                  copy: "Thoughtfully restored historic home retrofitted with generous en-suite baths, deep soaking tubs, and modern climate comfort."
                },
                {
                  img: "/images/charlotte-cottage-garden.webp",
                  tag: "30+ DAY EXTENDED STAY",
                  title: "The Cozy Cottage Behind the Crepe Myrtles",
                  copy: "Framed by six blooming Crepe Myrtles and 100 summer roses — ideal for traveling nurses and corporate pros seeking a quiet monthly sanctuary."
                },
                {
                  img: "/images/charlotte-cottage-interior.webp",
                  tag: "FULLY FURNISHED · $2,250–$3,000/MO",
                  title: "Open Parlor & Full Marble Kitchen",
                  copy: "Mahogany queen rice bed, full stove & refrigerator, marble counter kitchen, writing desk, utilities, WiFi, and DirecTV included."
                }
              ].map((card) => (
                <article
                  key={card.title}
                  style={{
                    background: "#FBF9F5",
                    borderRadius: 20,
                    overflow: "hidden",
                    border: "1px solid rgba(30, 53, 43, 0.12)"
                  }}
                >
                  <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: "#DDD6C8" }}>
                    <img
                      src={card.img}
                      alt={card.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <div style={{ padding: 20 }}>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        letterSpacing: "0.06em",
                        color: "#1E352B",
                        fontWeight: 600
                      }}
                    >
                      {card.tag}
                    </div>
                    <h3 style={{ margin: "6px 0 8px", fontSize: "1.08rem", color: "#17241D" }}>
                      {card.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: "0.86rem", color: "#4E5C54", lineHeight: 1.55 }}>
                      {card.copy}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Optional Homely Walkthrough Film Showcase */}
        <section className="cl-band">
          <div className="pv-wrap">
            <div style={{ marginBottom: 14, display: "inline-flex", alignItems: "center", gap: 8, color: "#1E352B", fontSize: "0.8rem", fontWeight: 600 }}>
              <Sparkles size={14} />
              <span>OPTIONAL ADD-ON: WE CAN ALSO TURN YOUR PIAZZAS &amp; GARDEN INTO A SOOTHING ~40s WALKTHROUGH FILM</span>
            </div>
            <WalkthroughShowcase priceLabel="$1,000" compact />
          </div>
        </section>

        {/* House Etiquette & Direct Contact (Respecting Vaughan's Exact Policies) */}
        <section id="etiquette" className="cl-band cl-band-stone" style={{ background: "#EFEAE0" }}>
          <div className="pv-wrap">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                gap: 24
              }}
            >
              <div
                style={{
                  background: "#FBF9F5",
                  borderRadius: 20,
                  padding: 26,
                  border: "1px solid rgba(30, 53, 43, 0.14)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#1E352B", fontWeight: 600, fontSize: "0.84rem" }}>
                  <ShieldCheck size={16} />
                  <span>HOUSE ETIQUETTE &amp; POLICIES</span>
                </div>
                <h3 style={{ margin: "10px 0 12px", fontSize: "1.3rem", fontFamily: "var(--font-serif)" }}>
                  Peaceful, spotless, and strictly smoke-free.
                </h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 10, fontSize: "0.88rem", color: "#3D4A42", lineHeight: 1.55 }}>
                  <li>
                    <strong>100% Smoke-Free Residence:</strong> In consideration of
                    all guests and staff, we do not rent to smokers — including
                    off-site smoking, no exceptions.
                  </li>
                  <li>
                    <strong>Historic Architecture:</strong> Main House guest
                    rooms are on the second floor (no elevator in this historic
                    home).
                  </li>
                  <li>
                    <strong>Quiet Sanctuary:</strong> Adults-oriented, no pets,
                    and no rowdy gatherings — preserving Charleston&rsquo;s calm
                    evening charm.
                  </li>
                </ul>
              </div>

              <div
                style={{
                  background: "#1E352B",
                  color: "#F7F4EE",
                  borderRadius: 20,
                  padding: 26,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 18
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.08em",
                      opacity: 0.78
                    }}
                  >
                    SPEAK DIRECTLY WITH YOUR HOST
                  </div>
                  <h3
                    style={{
                      margin: "10px 0 10px",
                      fontSize: "1.6rem",
                      fontFamily: "var(--font-serif)",
                      fontWeight: 400
                    }}
                  >
                    M. Vaughan Alsbrook, Owner
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.9rem", opacity: 0.88, lineHeight: 1.6 }}>
                    &ldquo;Come put your feet up on the piazza and tell us your
                    story. Before you arrive, we&rsquo;ll send a customized map
                    of our favorite Charleston restaurants, culinary tours, and
                    hidden gems.&rdquo;
                  </p>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <a
                    href="mailto:Vaughan@22Charlotte.com"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "12px 16px",
                      borderRadius: 12,
                      background: "rgba(247, 244, 238, 0.12)",
                      color: "#F7F4EE",
                      textDecoration: "none",
                      fontWeight: 600,
                      fontSize: "0.9rem"
                    }}
                  >
                    <Mail size={16} />
                    <span>Vaughan@22Charlotte.com</span>
                  </a>
                  <a
                    href="tel:8432700888"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "12px 16px",
                      borderRadius: 12,
                      background: "rgba(247, 244, 238, 0.12)",
                      color: "#F7F4EE",
                      textDecoration: "none",
                      fontWeight: 600,
                      fontSize: "0.9rem"
                    }}
                  >
                    <Phone size={16} />
                    <span>843.270.0888 (Voice Calls Only — No Texts)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="cl-footer"
        style={{
          background: "#17241D",
          color: "rgba(247, 244, 238, 0.78)"
        }}
      >
        <div className="pv-wrap cl-footer-inner">
          <div>
            22 Charlotte Street · Historic District, Charleston, SC 29403 · City
            of Charleston License 005591-01
          </div>
          <div>
            Custom Rebuild Preview crafted by{" "}
            <Link href="/?for=22%20Charlotte#commission" style={{ color: "#F7F4EE", textDecoration: "underline" }}>
              VISION Studios ($1,000 flat · 48h launch)
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
