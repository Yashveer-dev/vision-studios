import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_INFO } from "@/lib/studio-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How VISION Studios handles enquiry information and client project assets."
};

export default function PrivacyPage() {
  return (
    <div className="light-page">
      <header className="slab-nav">
        <div className="container slab-nav-inner">
          <Link href="/" className="brand-mark">{STUDIO_INFO.brand}</Link>
          <Link href="/" className="btn btn-compact">Back to studio</Link>
        </div>
      </header>
      <main className="container">
        <article className="legal-article">
          <h1>Privacy Policy</h1>
          <p className="hero-note">Effective December 2026 — VISION Studios (a subsidiary of ODIN Systems)</p>

          <h2>1. Information Collected</h2>
          <p>
            VISION Studios does not run invasive advertising trackers or sell personal data. When you initiate a commission via WhatsApp or email, we receive only the business name, city, and contact details you voluntarily share for preparing your website build and invoices.
          </p>

          <h2>2. Payment Processing</h2>
          <p>
            All international card and domestic transfers are processed directly by regulated payment providers — PayPal and UPI. VISION Studios never stores raw credit card numbers or banking credentials.
          </p>

          <h2>3. Data Deletion & Contact</h2>
          <p>
            Clients may request deletion of shared brand files or contact records at any time by emailing{" "}
            <a href={`mailto:${STUDIO_INFO.email}`} className="link-slate">{STUDIO_INFO.email}</a>.
          </p>
        </article>
      </main>
    </div>
  );
}
