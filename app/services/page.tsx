import Link from "next/link";
import { PageIntro } from "../components";

const services = [
  "Solo portrait shoot", "Maternity shoot", "Pre-debut shoot", "Birthday shoot", "Pre-nup / couple shoot", "Family portrait shoot", "Corporate portrait", "Product shoot", "Video shoot", "Onsite mobile studio", "Photo / video coverage", "Studio rental",
];

export const metadata = { title: "Services & Packages | Artillimite Portrait Studio" };

export default function ServicesPage() {
  return <div className="page-shell"><PageIntro eyebrow="SERVICES & PACKAGES" title="A session for your occasion." description="Explore the available shoots and services. Message us to ask about packages and pricing." />
    <div className="services-list">{services.map((service, i) => <div className="service-row" key={service}><span className="service-number">{String(i + 1).padStart(2, "0")}</span><h2>{service}</h2><span className="service-mark" aria-hidden="true">↗</span></div>)}</div>
    <section className="package-callout"><p className="eyebrow">PACKAGES</p><h2>Ask us about package options.</h2><p>Package details and pricing are available by inquiry.</p><Link className="button button-dark" href="/visit">Inquire for pricing <span aria-hidden="true">↗</span></Link></section>
  </div>;
}
