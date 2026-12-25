import { useEffect } from "react";
import { Link } from "wouter";
import { Panel } from "../components/Panel";
import { Header } from "../components/Header";
import { LatestEpisode } from "../components/LatestEpisode";
import { AllEpisodes } from "../components/AllEpisodes";
import { Platforms } from "../components/Platforms";
import { AdditionalLinks } from "../components/AdditionalLinks";
import { Footer } from "../components/Footer";
import { useSiteConfig, useEpisodes } from "../hooks/useData";

export default function Home() {
  const { data: config } = useSiteConfig();
  const { data: episodesData } = useEpisodes();

  useEffect(() => {
    // Add SEO Meta tags programmatically if not fully matching index.html
    if (config) {
      document.title = config.title;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", config.description);
    }
  }, [config]);

  const episodes = episodesData?.episodes || [];
  const latestEpisode = episodes.length > 0 ? episodes[0] : null;

  return (
    <div className="page-bg">
      <div className="max-w-[900px] mx-auto px-5 md:px-10 pb-8 min-h-screen flex flex-col">
        {config && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "PodcastSeries",
                name: config.title,
                description: config.description,
                author: { "@type": "Person", name: config.author },
                inLanguage: config.language,
                webFeed: config.rssUrl,
              }),
            }}
          />
        )}
        
        {latestEpisode && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "PodcastEpisode",
                name: latestEpisode.title,
                description: latestEpisode.description,
                datePublished: latestEpisode.pubDate,
                url: latestEpisode.url,
                partOfSeries: {
                  "@type": "PodcastSeries",
                  name: config?.title || "SLOT-CAST",
                },
              }),
            }}
          />
        )}

        <Header />
        <main className="flex-grow">
          <LatestEpisode />
          <AllEpisodes />
          <Platforms />
          <AdditionalLinks />
          <section aria-labelledby="merch-preview-title" className="mb-10 md:mb-14">
            <h2 id="merch-preview-title" className="heading-exo section-heading">SLOT-CAST Merch</h2>
            <Panel className="flex flex-col sm:flex-row gap-5 items-center">
              <img src={`${import.meta.env.BASE_URL}images/merch/classic-schwarz.webp`} alt="Vorschau des schwarzen SLOT-CAST Classic-Shirts" className="w-full sm:w-44 rounded-xl object-contain" width="1536" height="1024" loading="lazy" />
              <div className="flex-1">
                <h3 className="heading-exo text-xl font-bold">Unser Community-Merch kommt bald</h3>
                <p className="mt-1 mb-3">Derzeit sind noch keine Bestellungen möglich.</p>
                <Link href="/merch-info" className="inline-flex bg-black text-[#B7F3E8] px-4 py-2.5 rounded-lg font-bold hover:bg-black/80">Designs ansehen →</Link>
              </div>
            </Panel>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
