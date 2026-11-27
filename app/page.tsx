import Image from "next/image";
import Link from "next/link";

const featured = ["DSC02149", "DSC01628", "DSC01991", "DSC02099"];

export default function Home() {
  return <>
    <section className="hero">
      <Image className="hero-image" src="/images/DSC02149.webp" alt="Portrait session at Artillimite Studio" fill priority sizes="100vw" />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">ARTILLIMITE PORTRAIT STUDIO · PASAY CITY</p>
        <h1>Celebrate your moment.<br /><em>Remember how it felt.</em></h1>
        <p className="hero-copy">Studio photography for milestones, birthdays, family portraits, and more.</p>
        <div className="hero-actions"><Link className="button button-light" href="/visit">Inquire & book <span aria-hidden="true">↗</span></Link><Link className="quiet-link" href="/work">View client work <span aria-hidden="true">↓</span></Link></div>
      </div>
      <div className="hero-caption"><span>Portraits made at Artillimite</span><span>01 / 04</span></div>
    </section>

    <section className="intro-section section-wrap">
      <p className="eyebrow">MORE THAN A PHOTOGRAPH</p>
      <div className="intro-grid"><h2>Feel like a model.<br /><em>Remember the experience.</em></h2><div><p>From the moment you step in front of the camera, enjoy the shoot and make memories along the way.</p><Link className="text-link" href="/experience">Discover the experience <span aria-hidden="true">↗</span></Link></div></div>
    </section>

    <section className="work-preview section-wrap">
      <div className="section-heading"><div><p className="eyebrow">A FEW MOMENTS</p><h2>Client work</h2></div><Link className="text-link" href="/work">View all client work <span aria-hidden="true">↗</span></Link></div>
      <div className="preview-grid">{featured.map((name, i) => <Link className={`preview-card preview-${i + 1}`} href="/work" key={name}><Image src={`/images/${name}.webp`} alt={`Artillimite studio portrait ${i + 1}`} fill sizes="(max-width: 700px) 50vw, 25vw" /><span>View portraits <b>↗</b></span></Link>)}</div>
    </section>

    <section className="services-band">
      <div className="section-wrap services-band-inner"><div><p className="eyebrow">FIND YOUR SESSION</p><h2>For the moments<br /><em>you want to keep.</em></h2></div><div className="service-shortlist"><span>Milestones & birthdays</span><span>Family portraits</span><span>Product & video shoots</span><Link className="text-link" href="/services">Explore services & packages <span aria-hidden="true">↗</span></Link></div></div>
    </section>

    <section className="quote-section section-wrap"><p className="eyebrow">FROM OUR CLIENTS</p><blockquote>“They will show you how to pose elegantly, while keeping a kind behavior.”</blockquote><p className="quote-by">Jorel delos Santos · Artillimite client</p></section>
  </>;
}
