import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_INFO } from "@/lib/studio-data";

export const metadata: Metadata = {
  title: "Refund & Delivery Policy",
  description: "Clear milestone approval and refund terms for VISION Studios bespoke web builds."
};

export default function RefundPolicyPage() {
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
          <h1>Refund & Delivery Policy</h1>
          <p className="hero-note">Effective December 2026 — VISION Studios (a subsidiary of ODIN Systems)</p>

          <h2>1. Digital Service Delivery</h2>
          <p>
            All VISION Studios engagements are digital engineering deliverables fulfilled electronically via live staging URL, custom domain deployment, and source repository handover. No physical goods are shipped.
          </p>

          <h2>2. Pre-Work Cancellation</h2>
          <p>
            If a client cancels a project after submitting the 50% commencement deposit and before design or engineering work has begun, a 100% refund is issued within 5 business days to the original payment method.
          </p>

          <h2>3. Milestone Satisfaction</h2>
          <p>
            Because every bespoke build is previewed live on a private staging link with two included revision rounds before final payment is requested, final payments made upon approval and domain handover are non-refundable.
          </p>

          <h2>4. Dispute Resolution</h2>
          <p>
            For any billing or delivery questions, please contact{" "}
            <a href={`mailto:${STUDIO_INFO.email}`} className="link-slate">{STUDIO_INFO.email}</a>{" "}
            and we will respond within 12 hours.
          </p>
        </article>
      </main>
    </div>
  );
}
