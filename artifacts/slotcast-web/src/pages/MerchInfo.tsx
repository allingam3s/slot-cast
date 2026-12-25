import { Link } from "wouter";
import { LegalLayout } from "../components/LegalLayout";
import { Panel } from "../components/Panel";

const variants = [
  { title: "Classic · Schwarz", image: "classic-schwarz.webp", detail: "Schriftzug vorne · Rückseite ohne Aufdruck" },
  { title: "Classic · Weiß", image: "classic-weiss.webp", detail: "Schriftzug vorne · Rückseite ohne Aufdruck" },
  { title: "Signature · Schwarz", image: "signature-schwarz.webp", detail: "Logo auf der Brust · Schriftzug hinten" },
  { title: "Signature · Weiß", image: "signature-weiss.webp", detail: "Logo auf der Brust · Schriftzug hinten" },
];

export default function MerchInfo() {
  return (
    <LegalLayout title="SLOT-CAST Merch">
      <Panel className="mb-7 !bg-[#fff1c8] !text-black">
        <h2 className="heading-exo text-xl font-bold mb-1">Coming soon</h2>
        <p>Derzeit sind noch keine Bestellungen möglich. Hier zeigen wir dir schon einmal unsere geplanten Designs.</p>
      </Panel>
      <section aria-labelledby="modelle" className="mb-8">
        <h2 id="modelle" className="heading-exo section-heading">Die T-Shirts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {variants.map((v) => (
            <Panel key={v.title} className="overflow-hidden">
              <h3 className="heading-exo text-xl font-bold mb-2">{v.title}</h3>
              <img src={`${import.meta.env.BASE_URL}images/merch/${v.image}`} alt={`${v.title}: Vorder- und Rückseitenansicht des T-Shirts`} className="w-full h-auto rounded-xl mb-2" loading="lazy" decoding="async" width="1536" height="1024" />
              <p className="text-sm text-black/80">{v.detail}</p>
            </Panel>
          ))}
        </div>
        <p className="mt-3 text-white text-sm">Designvorschauen. Geplante Größen: S bis 5XL.</p>
      </section>
      <Panel>
        <h2 className="heading-exo text-xl font-bold mb-2">Kontakt</h2>
        <p>Bei Fragen zur Merch-Vorschau findest du unsere Kontaktdaten im <Link href="/kontakt" className="underline font-semibold">Impressum</Link>.</p>
      </Panel>
    </LegalLayout>
  );
}
