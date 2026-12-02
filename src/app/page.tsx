import Link from "next/link";
import {
  EnquiryCard,
  WorkIndexInteractive
} from "@/components/StudioWorkbench";
import {
  HERO_PHOTO,
  SCOPE_LEDGER,
  STUDIO_INFO,
  WORK_INDEX,
  buildWhatsappHref
} from "@/lib/studio-data";

export default function HomePage() {
  const directWa = buildWhatsappHref(
    STUDIO_INFO.whatsappDigits,
    "Hello VISION Studios, I would like to discuss a 48-hour bespoke website build ($600 USD — $300 + $300 via PayPal or UPI)."
  );

  const uniqueCredits = Array.from(
    new Map(
      [HERO_PHOTO, ...WORK_INDEX.map((w) => w.image)].map((img) => [
        img.creditUrl,
        { name: img.creditName, url: img.creditUrl }
      ])
    ).values()
  );

  return (
    <>
      <header className="slab-nav">
        <div className="container slab-nav-inner">
          <Link href="/" className="brand-mark">
            {STUDIO_INFO.brand}
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <a href="#work" className="nav-link">
              Selected work
            </a>
            <a href="#craft" className="nav-link">
              Method
            </a>
            <a href="#pricing" className="nav-link">
              Fee schedule
            </a>
            <a href="#enquiry" className="nav-link">
              Commission
            </a>
          </nav>

          <a href="#enquiry" className="btn btn-compact">
            Book a build
          </a>
        </div>
      </header>

      <main>
        <section className="atelier-field hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 className="hero-headline">
                Websites crafted to convert on WhatsApp.
              </h1>
              <p className="hero-sentence">
                Bespoke digital architecture for clinics, interior studios, and
                boutique stays, delivered in 48 hours.
              </p>
              <div className="hero-actions">
                <a href="#enquiry" className="btn">
                  Commission a build
                </a>
                <a href="#work" className="link-slate">
                  Inspect live prototypes
                </a>
              </div>
              <p className="hero-note num">
                Fixed studio fee $600 USD ($300 to start, $300 on live domain handoff) via PayPal or UPI.
              </p>
            </div>

            <div className="mat-print">
              <div className="mat-frame mat-frame-tall" data-slot="hero-print">
                <img
                  src={HERO_PHOTO.src}
                  alt={HERO_PHOTO.alt}
                  sizes="(max-width: 960px) 100vw, 46vw"
                  loading="eager"
                />
              </div>
              <div className="mat-caption">
                <span className="mat-caption-title">
                  VISION Studios architectural edition
                </span>
                <span>48-hour delivery</span>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="band">
          <div className="container">
            <div className="section-header">
              <h2>Selected work and live prototypes</h2>
              <p className="section-intro">
                Select any row to inspect production work or interactive client
                prototypes built on our WhatsApp conversion engine.
              </p>
            </div>
            <WorkIndexInteractive />
          </div>
        </section>

        <section id="craft" className="band band-paper-2">
          <div className="container statement-grid">
            <p className="statement-text">
              Every prospective client sees their own live prototype before
              paying a single dollar.
            </p>
            <p className="dropcap">
              Traditional agencies charge four thousand dollars and take six
              weeks to deliver a slow template. VISION Studios pairs Next.js
              engineering, local Google Maps schema, and direct WhatsApp booking
              cards into a forty-eight-hour sprint built around your exact brand.
            </p>
          </div>
        </section>

        <section id="pricing" className="band">
          <div className="container pricing-grid">
            <div>
              <h2>Transparent studio fee</h2>
              <p className="price-figure num" style={{ marginTop: "var(--space-lg)" }}>
                $600
              </p>
              <p className="price-sub">
                USD flat fee (approx. AED 2,200). Divided $300 to begin and $300 on
                custom domain launch.
              </p>
              <p className="price-sub" style={{ marginTop: "var(--space-sm)" }}>
                Accepted via {STUDIO_INFO.paymentMethods}.
              </p>
              <div style={{ marginTop: "var(--space-xl)" }}>
                <a
                  href={directWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  Request a free preview
                </a>
              </div>
            </div>

            <div className="ruled">
              {SCOPE_LEDGER.map((row) => (
                <div key={row.item} className="scope-row">
                  <div className="scope-name">{row.item}</div>
                  <div className="scope-detail">{row.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="enquiry" className="band band-paper-2">
          <div className="container enquiry-grid">
            <div>
              <h2>Start your 48-hour build</h2>
              <p className="section-intro" style={{ marginTop: "var(--space-md)" }}>
                Send your business name and current link. We reply directly on
                WhatsApp with your staging timeline and PayPal or UPI payment link.
              </p>

              <div className="ruled" style={{ marginTop: "var(--space-xl)" }}>
                <div className="hours-row">
                  <span className="hours-day">Direct WhatsApp desk</span>
                  <a
                    href={directWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hours-time"
                  >
                    {STUDIO_INFO.whatsappDisplay}
                  </a>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Studio email</span>
                  <a href={`mailto:${STUDIO_INFO.email}`} className="hours-time">
                    {STUDIO_INFO.email}
                  </a>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Parent house</span>
                  <a
                    href="https://odinsystems.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hours-time"
                  >
                    odinsystems.in
                  </a>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Operating regions</span>
                  <span className="hours-time">UAE, UK, US, India</span>
                </div>
              </div>
            </div>

            <EnquiryCard />
          </div>
        </section>
      </main>

      <footer className="colophon-footer">
        <div className="container">
          <div className="colophon-grid">
            <div>
              <div className="colophon-heading">{STUDIO_INFO.brand}</div>
              <p className="section-intro">
                {STUDIO_INFO.parent}. Bespoke web engineering, technical SEO,
                and direct WhatsApp booking systems for private clinics,
                interior studios, and boutique hospitality.
              </p>
            </div>

            <div>
              <div className="colophon-heading">Live prototypes</div>
              <ul className="colophon-list">
                <li>
                  <Link href="/preview/lumiere-derma-dubai">
                    Lumière Derma & Dental (Dubai)
                  </Link>
                </li>
                <li>
                  <Link href="/preview/maison-noor-interiors">
                    Maison Noor Interiors (Dubai)
                  </Link>
                </li>
                <li>
                  <Link href="/preview/cedar-house-rishikesh">
                    Cedar House Sanctuary (Stay)
                  </Link>
                </li>
                <li>
                  <a
                    href="https://aero-pulse-one.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AeroPulse Observatory
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="colophon-heading">Billing & legal</div>
              <ul className="colophon-list">
                <li>
                  <Link href="/terms">Terms of Service</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/refund-policy">Refund & Delivery Policy</Link>
                </li>
                <li>
                  <a href={`mailto:${STUDIO_INFO.email}`}>{STUDIO_INFO.email}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="colophon-bottom">
            <span>© 2026 VISION Studios (ODIN Systems). All rights reserved.</span>
            <span>
              Photographs:{" "}
              {uniqueCredits.map((credit, idx) => (
                <span key={credit.url}>
                  <a href={credit.url} target="_blank" rel="noopener noreferrer">
                    {credit.name}
                  </a>
                  {idx < uniqueCredits.length - 1 ? ", " : " (Wikimedia Commons)"}
                </span>
              ))}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
