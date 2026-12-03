import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_INFO } from "@/lib/studio-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Service terms, delivery milestones, and intellectual property ownership for VISION Studios."
};

export default function TermsPage() {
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
          <h1>Terms of Service</h1>
          <p className="hero-note">Effective December 2026 — VISION Studios (a subsidiary of ODIN Systems)</p>

          <h2>1. Scope of Digital Services</h2>
          <p>
            VISION Studios delivers bespoke website design, front-end development, technical SEO schema setup, and WhatsApp booking integrations for commercial clients worldwide. Every project begins with a written scope summary agreed upon via email or WhatsApp prior to invoicing.
          </p>

          <h2>2. Fees, Hosting &amp; Payment Schedule</h2>
          <p>
            Standard bespoke website builds are billed at $600 USD (or AED 2,200 / ₹50,000 INR), divided into a 50% commencement invoice ($300 / AED 1,100 / ₹25,000) and a 50% completion balance due upon approval of the live staging link and prior to custom domain transfer. Managed hosting, SSL, and deployment maintenance carry an annual renewal of $50 USD / year (AED 180 / ₹4,500 per year). Payments are accepted exclusively via PayPal or UPI.
          </p>

          <h2>3. Delivery Timeline & Revisions</h2>
          <p>
            Standard builds are delivered to a private staging link within 48 hours of receiving client assets and commencement payment. Two structured rounds of copy, imagery, and layout refinements are included within the fixed fee.
          </p>

          <h2>4. Ownership</h2>
          <p>
            Upon receipt of final payment, 100% ownership of the custom website source code and deployed configuration transfers directly to the client.
          </p>

          <h2>5. Contact</h2>
          <p>
            Billing and legal enquiries may be directed to{" "}
            <a href={`mailto:${STUDIO_INFO.email}`} className="link-slate">{STUDIO_INFO.email}</a>.
          </p>
        </article>
      </main>
    </div>
  );
}
