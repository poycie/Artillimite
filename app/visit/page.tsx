import Link from "next/link";
import { PageIntro } from "../components";

const address = "#1 Bac 1-11 St. Don Carlos village, barangay 190, Pasay City";
const mapUrl = "https://maps.app.goo.gl/63wkm9C5yTAJZCBF8?g_st=ac";

export const metadata = { title: "Visit & Book | Artillimite Portrait Studio" };

export default function VisitPage() {
  return <div className="page-shell"><PageIntro eyebrow="INQUIRE & BOOK" title="Message us now to book your shoot!" description="Ask about packages, pricing, and booking through our social channels." />
    <section className="contact-layout"><div className="contact-main"><p className="eyebrow">SEND AN INQUIRY</p><h2>Let’s plan your shoot.</h2><p>Find Artillimite Studio on Facebook, Instagram, or TikTok at <strong>@artillimite.ph</strong>.</p><Link className="button button-dark" href="https://www.facebook.com/artillimite.ph" target="_blank" rel="noreferrer">Message us on Facebook <span aria-hidden="true">↗</span></Link><div className="social-links"><Link href="https://www.instagram.com/artillimite.ph/" target="_blank" rel="noreferrer">Instagram ↗</Link><Link href="https://www.tiktok.com/@artillimite.ph" target="_blank" rel="noreferrer">TikTok ↗</Link></div></div><div className="contact-address"><p className="eyebrow">VISIT THE STUDIO</p><h3>Artillimite Portrait Studio</h3><p>{address}</p><Link className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Open Google Maps <span aria-hidden="true">↗</span></Link><div className="map-card"><span>ARTILLIMITE</span><span>PASAY CITY, PHILIPPINES</span><span className="map-pin">●</span></div></div></section>
  </div>;
}
