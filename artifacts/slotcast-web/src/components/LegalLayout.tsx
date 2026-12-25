import { useEffect, type ReactNode } from "react";
import { Link } from "wouter";
import { Panel } from "./Panel";
import { Footer } from "./Footer";
import type { LegalData } from "../types";

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title} | SLOT-CAST`;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", `${title} – SLOT-CAST und all_in_gam3s`);
  }, [title]);
  return (
    <div className="page-bg" style={{ backgroundImage: "linear-gradient(to bottom, #0847E4 0%, #1267A5 50%, #08727D 100%)" }}>
      <div className="max-w-[900px] mx-auto px-5 md:px-10 pt-16 pb-8 min-h-screen flex flex-col">
        <nav className="mb-9 stagger-enter">
          <Link href="/" className="text-white hover:underline font-bold text-lg inline-flex items-center gap-2">
            <span aria-hidden="true">←</span> Zurück zur Podcast-Übersicht
          </Link>
        </nav>
        <main className="flex-grow stagger-enter min-w-0" style={{ animationDelay: "100ms" }}>
          <h1 className="heading-exo text-4xl md:text-5xl font-bold text-white mb-8 [overflow-wrap:anywhere] hyphens-auto">{title}</h1>
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export function legalApproved(legal: LegalData | null): boolean {
  return legal?.releaseMode === "podcast-preview" && legal?.reviewStatus === "approved" && !!legal.profile &&
    Object.values(legal.profile).every((value) => typeof value === "string" && value.trim() !== "" && !value.includes("["));
}

export function LegalDraftNotice({ legal }: { legal: LegalData | null }) {
  if (legalApproved(legal)) return null;
  return (
    <Panel className="mb-7 !bg-[#fff1c8] !text-black">
      <p className="font-bold">Lokale Vorschau – noch nicht zur Veröffentlichung freigegeben</p>
      <p className="mt-1 text-sm leading-relaxed">
        Bitte Impressum und Datenschutzerklärung vor der Veröffentlichung prüfen.
      </p>
    </Panel>
  );
}
