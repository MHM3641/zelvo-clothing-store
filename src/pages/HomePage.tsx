import { ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS, STUDIO_IMAGES } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { StudioImage } from '../components/StudioImage';
import type { NavigateFn } from '../types/navigation';

interface HomePageProps {
  onNavigate: NavigateFn;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative w-full min-h-[560px] flex items-center justify-center overflow-hidden bg-light-primary-container">
        <StudioImage
          src={STUDIO_IMAGES.heroCampaign}
          alt="ZELVO STUDIO Autumn Winter campaign featuring tailored trousers and heavyweight hoodies"
          fallbackLabel="ZELVO STUDIO Autumn / Winter Collection"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-light-primary/45" />
        <div className="relative z-10 max-w-3xl mx-auto px-gutter-md text-center flex flex-col items-center gap-gutter-lg py-section">
          <span className="font-label text-label-md uppercase text-light-on-primary">
            Autumn / Winter Collection
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
            Tailored Winter Form for Men &amp; Women
          </h1>
          <p className="font-body text-body-lg text-light-on-primary max-w-prose text-pretty">
            Heavyweight hoodies, merino sweaters, fine-ribbed turtlenecks, structured wool jackets, overcoats, thermal henleys, and tailored trousers crafted for everyday permanence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'all' })}
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-light-surface-container-lowest text-light-primary uppercase transition-colors duration-state-change hover:bg-light-surface-container"
            >
              <span className="font-label text-label-lg">Shop Winter Edit</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-light-on-primary text-light-on-primary uppercase transition-colors duration-state-change hover:bg-light-primary/40"
            >
              <span className="font-label text-label-lg">Our Studio</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Winter Categories Showcase */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Winter Silhouettes
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Shop by Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'all' })}
            className="font-label text-label-lg uppercase text-light-primary border-b border-light-primary pb-1 self-start md:self-auto hover:text-light-secondary hover:border-light-secondary transition-colors duration-state-change"
          >
            View All 14 Pieces
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() =>
                onNavigate({ page: 'shop', category: category.slug })
              }
              className="group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-state-change hover:border-light-primary"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container">
                <StudioImage
                  src={category.image}
                  alt={category.alt}
                  fallbackLabel={category.title}
                  className="w-full h-full object-cover object-top transition-transform duration-surface-enter group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-gutter-md w-full flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface truncate">
                    {category.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant truncate">
                    {category.subtitle}
                  </p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change shrink-0"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Curated Bestsellers Grid */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-secondary">
                Studio Favorites
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                Winter Arrivals
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Small-batch coats, sweaters, turtlenecks, henleys, hoodies, and flannel trousers milled in Portugal and Italy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Studio & Help Preview */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
            <StudioImage
              src={STUDIO_IMAGES.aboutAtelier}
              alt="Inside ZELVO design studio and fabric archive"
              fallbackLabel="ZELVO Design Studio"
              className="w-full aspect-video object-cover"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-light-secondary">
              The ZELVO Standard
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Natural Fibers, Transparent Craft
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Every ZELVO garment is patterned in-house for balanced unisex proportions and women&apos;s tailored silhouettes, milled with OEKO-TEX certified cotton and traceable virgin wool.
            </p>
            <div className="grid grid-cols-2 gap-gutter-md py-gutter-sm border-y border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  460 GSM
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Organic cotton fleece
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  30 Days
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Complimentary exchanges
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-light-primary text-light-on-primary uppercase transition-colors duration-state-change hover:bg-light-primary-container"
              >
                <span className="font-label text-label-lg">Read Our Story</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'help', section: 'sizing' })}
                className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-light-primary text-light-primary uppercase transition-colors duration-state-change hover:bg-light-surface-container-low"
              >
                <span className="font-label text-label-lg">Sizing &amp; FAQs</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
