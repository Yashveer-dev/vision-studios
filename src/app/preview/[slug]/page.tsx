import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientPreviewBooking } from "@/components/ClientPreviewBooking";
import {
  PREVIEW_CLIENTS,
  STUDIO_INFO,
  buildWhatsappHref
} from "@/lib/studio-data";

export function generateStaticParams() {
  return Object.keys(PREVIEW_CLIENTS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const client = PREVIEW_CLIENTS[slug];
  if (!client) {
    return { title: "Preview Not Found" };
  }
  return {
    title: `${client.brandName} — Live Preview`,
    description: client.subheadline
  };
}

export default async function ClientPreviewPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const client = PREVIEW_CLIENTS[slug];
  if (!client) {
    notFound();
  }

  const claimHref = buildWhatsappHref(
    STUDIO_INFO.whatsappDigits,
    `Hello VISION Studios, I just viewed the live preview for ${client.brandName} (${client.city}). Let's launch this on my domain.`
  );

  const schemaType =
    client.niche === "hospitality"
      ? "LodgingBusiness"
      : client.niche === "clinic"
      ? "MedicalClinic"
      : "ProfessionalService";

  const previewSchema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: client.brandName,
    description: client.subheadline,
    address: {
      "@type": "PostalAddress",
      streetAddress: client.addressLine,
      addressLocality: client.city
    }
  };

  return (
    <div className="light-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(previewSchema) }}
      />

      <div className="preview-ribbon">
        <div className="container preview-ribbon-inner">
          <span>{client.regionLabel}</span>
          <div style={{ display: "flex", gap: "var(--space-lg)", alignItems: "center" }}>
            <Link href="/" className="nav-link">
              Back to VISION Studios
            </Link>
            <a
              href={claimHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-slate"
              style={{ minHeight: "auto" }}
            >
              Launch on your domain in 48 hours ($600)
            </a>
          </div>
        </div>
      </div>

      <header className="slab-nav">
        <div className="container slab-nav-inner">
          <span className="brand-mark">{client.brandName}</span>
          <nav className="nav-links" aria-label="Preview navigation">
            <a href="#offerings" className="nav-link">
              {client.niche === "hospitality" ? "Suites" : "Services"}
            </a>
            <a href="#booking" className="nav-link">
              {client.niche === "hospitality" ? "Direct booking" : "Appointments"}
            </a>
            <a href="#hours" className="nav-link">
              Hours
            </a>
          </nav>
          <a href="#booking" className="btn btn-compact">
            {client.niche === "hospitality" ? "Book direct" : "Book visit"}
          </a>
        </div>
      </header>

      <main>
        <section className="atelier-field hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 className="hero-headline">{client.headline}</h1>
              <p className="hero-sentence">{client.subheadline}</p>
              <div className="hero-actions">
                <a href="#booking" className="btn">
                  {client.niche === "hospitality"
                    ? "Check direct dates"
                    : "Request appointment"}
                </a>
                <a href="#offerings" className="link-slate">
                  View full schedule
                </a>
              </div>
              <p className="hero-note">{client.addressLine}</p>
            </div>

            <div className="mat-print">
              <div className="mat-frame mat-frame-tall" data-slot={`preview-hero-${client.slug}`}>
                <img
                  src={client.heroImage.src}
                  alt={client.heroImage.alt}
                  sizes="(max-width: 960px) 100vw, 46vw"
                  loading="eager"
                />
              </div>
              <div className="mat-caption">
                <span className="mat-caption-title">{client.brandName}</span>
                <span>{client.city}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="offerings" className="band">
          <div className="container work-layout">
            <div>
              <h2>{client.niche === "hospitality" ? "Residences & privileges" : "Signature offerings"}</h2>
              <div className="ruled" style={{ marginTop: "var(--space-xl)" }}>
                {client.offerings.map((item) => (
                  <div
                    key={item.number}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "40px minmax(0, 1fr) auto",
                      gap: "var(--space-md)",
                      paddingBlock: "var(--space-lg)",
                      alignItems: "baseline"
                    }}
                  >
                    <span className="work-num num">{item.number}</span>
                    <div>
                      <div className="work-title">{item.name}</div>
                      <div className="work-meta">{item.detail}</div>
                    </div>
                    <span className="work-loc num">{item.durationOrRate}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mat-print">
              <div className="mat-frame" data-slot={`preview-second-${client.slug}`}>
                <img
                  src={client.secondaryImage.src}
                  alt={client.secondaryImage.alt}
                  sizes="(max-width: 960px) 100vw, 42vw"
                />
              </div>
              <div className="mat-caption">
                <span className="mat-caption-title">{client.city}</span>
                <span>Private preview</span>
              </div>
            </div>
          </div>
        </section>

        <section className="band band-paper-2">
          <div className="container statement-grid">
            <p className="statement-text">{client.storyLead}</p>
            <p className="dropcap">{client.storyBody}</p>
          </div>
        </section>

        <section id="booking" className="band">
          <div className="container enquiry-grid">
            <div id="hours">
              <h2>Direct WhatsApp desk</h2>
              <p className="section-intro" style={{ marginTop: "var(--space-md)" }}>
                {client.previewNote}
              </p>

              <div className="ruled" style={{ marginTop: "var(--space-xl)" }}>
                {client.hours.map((row) => (
                  <div key={row.day} className="hours-row">
                    <span className="hours-day">{row.day}</span>
                    <span className="hours-time">{row.time}</span>
                  </div>
                ))}
                <div className="hours-row">
                  <span className="hours-day">Location</span>
                  <span className="hours-time">{client.addressLine}</span>
                </div>
              </div>
            </div>

            <ClientPreviewBooking client={client} />
          </div>
        </section>
      </main>

      <footer className="colophon-footer">
        <div className="container">
          <div className="colophon-bottom" style={{ paddingTop: 0 }}>
            <span>
              Interactive concept prepared by{" "}
              <Link href="/">{STUDIO_INFO.brand}</Link>
            </span>
            <span>
              Photographs:{" "}
              <a
                href={client.heroImage.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {client.heroImage.creditName}
              </a>
              ,{" "}
              <a
                href={client.secondaryImage.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {client.secondaryImage.creditName}
              </a>{" "}
              (Wikimedia Commons)
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
