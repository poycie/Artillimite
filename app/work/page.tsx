import Image from "next/image";
import { InquiryLink, PageIntro } from "../components";

const photos = [
  "DSC02149", "DSC01628", "DSC01991", "DSC02099", "DSC01846", "DSC02197", "DSC02257", "DSC02320",
];

export const metadata = { title: "Client Work | Artillimite Portrait Studio" };

export default function WorkPage() {
  return <div className="page-shell"><PageIntro eyebrow="PREVIOUS CLIENTS" title="Portraits to remember." description="A selection of portraits from Artillimite Studio." />
    <div className="gallery-grid">{photos.map((name, i) => <figure className={`gallery-item gallery-${i + 1}`} key={name}><Image src={`/images/${name}.webp`} alt={`Artillimite portrait ${i + 1}`} fill sizes="(max-width: 700px) 50vw, 33vw" /></figure>)}</div>
    <div className="center-cta"><p>Ready to make a memory of your own?</p><InquiryLink /></div>
  </div>;
}
