import Image from "next/image";
import Link from "next/link";

const links = [
  ["The experience", "/experience"],
  ["Services & packages", "/services"],
  ["Client work", "/work"],
  ["Visit & book", "/visit"],
] as const;

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Artillimite Portrait Studio home">
        <Image src="/images/artillimite-wordmark.jpg" alt="Artillimite Portrait Studio" width={250} height={70} priority />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="header-cta" href="/visit">Message us <span aria-hidden="true">↗</span></Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow">ARTILLIMITE PORTRAIT STUDIO</p>
          <h2>Message us now<br />to book your shoot.</h2>
        </div>
        <Link className="button button-light" href="/visit">Inquire & book <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="footer-bottom">
        <span>Pasay City, Philippines</span>
        <span>Facebook · Instagram · TikTok <b>@artillimite.ph</b></span>
        <span>© Artillimite Portrait Studio</span>
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description: string }) {
  return <section className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="intro-copy">{description}</p></section>;
}

export function InquiryLink({ children = "Message us now to book your shoot!" }: { children?: React.ReactNode }) {
  return <Link className="text-link" href="/visit">{children} <span aria-hidden="true">↗</span></Link>;
}
