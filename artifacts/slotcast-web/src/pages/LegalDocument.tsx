import { Fragment } from "react";
import { LegalLayout, LegalDraftNotice } from "../components/LegalLayout";
import { Panel } from "../components/Panel";
import { useLegal } from "../hooks/useData";
import type { LegalPageKey, LegalProfile } from "../types";

const titles: Record<LegalPageKey, string> = {
  impressum: "Impressum",
  datenschutz: "Datenschutzerklärung",
};

function substitute(text: string, profile?: LegalProfile) {
  return text.replace(/\{\{([a-zA-Z]+)\}\}/g, (_match, field: keyof LegalProfile) => {
    return profile?.[field] || `[Angabe ergänzen: ${field}]`;
  });
}

function formatted(text: string) {
  // Plain text only: never inject HTML from the JSON.
  return text.split(/(\*\*[^*]+\*\*|https:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}|\+49[ \t]+\d{2,5}[ \t]+\d{3,12}\b)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("https://")) {
      const match = part.match(/^(.*?)([.,;)]*)$/);
      const url = match?.[1] || part;
      return <Fragment key={i}><a className="underline break-all" href={url} target="_blank" rel="noopener noreferrer">{url}</a>{match?.[2]}</Fragment>;
    }
    if (/^[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return <a key={i} className="underline break-all" href={`mailto:${part}`}>{part}</a>;
    }
    if (/^\+49[ \t]+\d{2,5}[ \t]+\d{3,12}$/.test(part)) {
      return <a key={i} className="underline whitespace-nowrap" href={`tel:${part.replace(/[^+\d]/g, "")}`}>{part}</a>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function LegalDocument({ page }: { page: LegalPageKey }) {
  const { data, isLoading } = useLegal();
  const doc = data?.[page];
  return (
    <LegalLayout title={doc?.title || titles[page]}>
      {isLoading ? (
        <Panel><p role="status">Informationen werden geladen …</p></Panel>
      ) : !doc ? (
        <Panel><p>Diese Informationen konnten nicht geladen werden. Bitte versuche es erneut oder kontaktiere uns unter <a className="underline" href="mailto:kontakt.allingames@gmail.com">kontakt.allingames@gmail.com</a>.</p></Panel>
      ) : (
        <>
          <LegalDraftNotice legal={data} />
          <div className="space-y-6">
            {doc.content.map((section, i) => (
              <Panel key={i}>
                <h2 className="heading-exo text-2xl font-bold mb-3 [overflow-wrap:anywhere] hyphens-auto">{section.heading}</h2>
                <p className="text-black/85 leading-relaxed whitespace-pre-line break-words">{formatted(substitute(section.text, data?.profile))}</p>
              </Panel>
            ))}
          </div>
        </>
      )}
    </LegalLayout>
  );
}
