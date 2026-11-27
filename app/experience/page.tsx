import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "../components";

const reviews = [
  { quote: "The photographer, including the staff is kind and friendly, they will show you how to pose elegantly, while keeping a kind behavior. They are also considerative when it comes to time. So, I highly recommend this studio. Next time again!", name: "Jorel delos Santos" },
  { quote: "Patient and professional photographer with excellent guidance. Highly recommended!", name: "Sai Aon Moung Leng" },
  { quote: "Super solid experience overall! Sobrang ganda ng creative direction, they know how ka i-direct para lumabas yung best angles (Also, it was asked din before the shoot kung alin best angle mo). Super fun ng shoot. Plus points din 'yung bilis ng photo editing. Highly recommended so much! Will definitely come back!! Thank you sooo much po", name: "Danna Marie HSister" },
  { quote: "I had super amazing experience with this studio! they took the inspiration i had in mind and turned it into something even better than i imagined. the staff were very accommodating and made me feel comfy all throughout the entire shoot, especially the photographer! he guided me through poses so well and kept encouraging me with compliments pa. the hair and makeup artist was also amazing. overall, it was such a fun and memorable experience. i highly recommend", name: "Ayezsha Jhoerelle" },
];

export const metadata = { title: "The Experience | Artillimite Portrait Studio" };

export default function ExperiencePage() {
  return <div className="page-shell"><PageIntro eyebrow="THE ARTILLIMITE EXPERIENCE" title={<>Feel like a model.<br /><em>Remember the experience.</em></>} description="Client testimonials describe a comfortable, fun shoot with guidance on posing." />
    <section className="experience-feature"><div className="experience-photo"><Image src="/images/DSC01846.webp" alt="Portrait session at Artillimite Studio" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="experience-note"><p className="eyebrow">A MEMORABLE SESSION</p><h2>“They took the inspiration I had in mind and turned it into something even better than I imagined.”</h2><p className="quote-by">Ayezsha Jhoerelle · Artillimite client</p><Link className="text-link" href="/visit">Message us to book <span aria-hidden="true">↗</span></Link></div></section>
    <div className="review-grid">{reviews.map(review => <figure className="review-card" key={review.name}><p className="eyebrow">CLIENT TESTIMONIAL</p><blockquote>“{review.quote}”</blockquote><figcaption>{review.name}</figcaption></figure>)}</div>
  </div>;
}
