import { STUDIO_IMAGES } from '../data/catalog';
import { StudioImage } from '../components/StudioImage';
import type { NavigateFn } from '../types/navigation';

interface AboutPageProps {
  onNavigate: NavigateFn;
}

const PILLARS = [
  {
    index: '01 / BARCELOS, PORTUGAL',
    title: '460 GSM Organic Loopback',
    body: 'Our hoodies are knitted in family-owned Portuguese mills using GOTS-certified organic cotton, brushed lightly inside for breathability and structure.',
  },
  {
    index: '02 / BIELLA, ITALY',
    title: 'Traceable Virgin Wool',
    body: 'Pleated and straight-leg trousers are tailored from mulesing-free Italian virgin wool blends chosen for natural crease recovery and clean drape.',
  },
  {
    index: '03 / SMALL-BATCH RUNS',
    title: 'Zero Overproduction',
    body: 'We produce numbered seasonal runs and restock core silhouettes based on verified demand rather than landfill-bound markdown cycles.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="flex-1">
      {/* Editorial Intro */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Founded 2022
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Quiet Tailoring for Everyday Permanence
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              ZELVO STUDIO was established to bridge architectural tailoring and relaxed winter comfort. Working across menswear, womenswear, and unisex essentials, we craft enduring cold-weather wardrobes—from heavyweight hoodies and waffle henleys to merino sweaters, turtlenecks, structured jackets, wool overcoats, and tailored trousers.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'shop', category: 'all' })}
                className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-light-primary text-light-on-primary uppercase transition-colors duration-state-change hover:bg-light-primary-container"
              >
                <span className="font-label text-label-lg">Explore Collection</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'help', section: 'contact' })}
                className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-light-primary text-light-primary uppercase transition-colors duration-state-change hover:bg-light-surface-container-low"
              >
                <span className="font-label text-label-lg">Contact Studio</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm aspect-square rounded-sm overflow-hidden border border-light-outline-variant bg-light-primary">
              <StudioImage
                src={STUDIO_IMAGES.brandMark}
                alt="ZELVO STUDIO official brand mark"
                fallbackLabel="ZELVO STUDIO"
                className="w-full h-full object-contain p-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Atelier Banner */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pb-section">
        <div className="rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container">
          <StudioImage
            src={STUDIO_IMAGES.aboutAtelier}
            alt="ZELVO pattern tables and natural fabric bolts"
            fallbackLabel="ZELVO Pattern Atelier"
            className="w-full aspect-video object-cover"
          />
        </div>
      </section>

      {/* Materials & Responsible Craft */}
      <section
        id="materials"
        className="bg-light-surface-container-low border-y border-light-outline-variant py-section scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="max-w-2xl mb-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Materials &amp; Mills
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Provenance in Every Seam
            </h2>
          </div>

          <div
            id="sustainability"
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch scroll-mt-24"
          >
            {PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-mono text-mono-md text-light-secondary">
                  {pillar.index}
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
