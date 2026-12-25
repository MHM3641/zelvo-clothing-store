import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { formatCurrency, PRODUCTS } from '../data/catalog';
import { useBag } from '../context/BagContext';
import { ProductCard } from '../components/ProductCard';
import { StudioImage } from '../components/StudioImage';
import type { NavigateFn } from '../types/navigation';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: NavigateFn;
}

export function ProductDetailPage({
  slug,
  onNavigate,
}: ProductDetailPageProps) {
  const { addItem } = useBag();
  const product =
    PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] ?? {
      label: product.colorName,
      shortLabel: product.colorName,
      image: product.image,
    }
  );
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);

  useEffect(() => {
    setSelectedColor(
      product.colors[0] ?? {
        label: product.colorName,
        shortLabel: product.colorName,
        image: product.image,
      }
    );
    setSelectedSize(product.defaultSize);
  }, [product]);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    4
  );

  const handleAddToBag = () => {
    const colorSuffix = selectedColor.label.split(' ').pop() || selectedColor.shortLabel;
    const itemName =
      product.colors.length > 1
        ? `${product.shortName} — ${colorSuffix}`
        : product.name;

    addItem({
      id: `${product.id}-${selectedColor.shortLabel.toLowerCase()}`,
      slug: product.slug,
      name: itemName,
      price: product.price,
      size: selectedSize,
      img: selectedColor.image,
    });
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-gutter-xl">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-gutter-lg flex flex-wrap items-center gap-gutter-sm text-light-on-surface-variant"
      >
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="font-label text-label-md uppercase hover:text-light-primary transition-colors duration-state-change"
        >
          Home
        </button>
        <span className="text-label-md" aria-hidden="true">
          /
        </span>
        <button
          type="button"
          onClick={() =>
            onNavigate({ page: 'shop', category: product.primaryCategorySlug })
          }
          className="font-label text-label-md uppercase hover:text-light-primary transition-colors duration-state-change"
        >
          {product.primaryCategoryLabel}
        </button>
        <span className="text-label-md" aria-hidden="true">
          /
        </span>
        <span className="font-label text-label-md uppercase text-light-on-surface">
          {product.shortName}
        </span>
      </nav>

      {/* Product Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="aspect-[3/4] bg-light-surface-container border border-light-outline-variant rounded-sm overflow-hidden">
            <StudioImage
              src={selectedColor.image}
              alt={`${product.shortName} in ${selectedColor.label}`}
              fallbackLabel={product.shortName}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="aspect-[3/4] bg-light-surface-container border border-light-outline-variant rounded-sm overflow-hidden">
            <StudioImage
              src={product.secondaryImage}
              alt={`${product.shortName} alternate silhouette`}
              fallbackLabel={product.shortName}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Right: Purchase & Details */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg lg:sticky lg:top-28">
          <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
            <span className="font-label text-label-md uppercase text-light-secondary">
              {product.kicker}
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {product.shortName}
            </h1>
            <p className="font-mono text-mono-md text-light-on-surface tabular-nums pt-gutter-xs">
              {formatCurrency(product.price)}
            </p>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-on-surface">
              Color:{' '}
              <span className="text-light-on-surface-variant">
                {selectedColor.label}
              </span>
            </span>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {product.colors.map((option) => {
                const active = option.label === selectedColor.label;
                return (
                  <button
                    key={option.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedColor(option)}
                    className={
                      active
                        ? 'px-4 py-2 rounded-sm border border-light-primary bg-light-surface-container-lowest text-light-on-surface transition-colors duration-state-change'
                        : 'px-4 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors duration-state-change'
                    }
                  >
                    <span className="font-label text-label-md">
                      {option.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md uppercase text-light-on-surface">
                Size:{' '}
                <span className="text-light-on-surface-variant">
                  {selectedSize}
                </span>
              </span>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'help', section: 'sizing' })}
                className="font-label text-label-md uppercase text-light-secondary hover:underline"
              >
                Size &amp; Fit Guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-gutter-sm">
              {product.sizes.map((size) => {
                const active = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSize(size)}
                    className={
                      active
                        ? 'py-2.5 rounded-sm border border-light-primary bg-light-primary text-light-on-primary transition-colors duration-state-change'
                        : 'py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors duration-state-change'
                    }
                  >
                    <span className="font-mono text-mono-md">{size}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Add to Bag */}
          <button
            type="button"
            onClick={handleAddToBag}
            className="w-full py-4 rounded-sm bg-light-primary text-light-on-primary uppercase transition-colors duration-state-change hover:bg-light-primary-container"
          >
            <span className="font-label text-label-lg tabular-nums">
              Add to Bag — {formatCurrency(product.price)}
            </span>
          </button>

          {/* Product Details Accordions */}
          <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
            <details className="group py-4" open>
              <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                <span className="font-title text-title-md">
                  Fabric &amp; Construction
                </span>
                <ChevronDown
                  className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-3 pr-6">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {product.fabricDetails}
                </p>
              </div>
            </details>

            <details className="group py-4">
              <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                <span className="font-title text-title-md">
                  Care Instructions
                </span>
                <ChevronDown
                  className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-3 pr-6">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {product.careInstructions}
                </p>
              </div>
            </details>

            <details className="group py-4">
              <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                <span className="font-title text-title-md">
                  Shipping &amp; 30-Day Returns
                </span>
                <ChevronDown
                  className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-3 pr-6">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {product.shippingDetails}
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Pair With / Related Collection */}
      <section className="pt-section mt-section border-t border-light-outline-variant">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Complete the Silhouette
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              More from the Collection
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'all' })}
            className="font-label text-label-lg uppercase text-light-primary border-b border-light-primary pb-1 self-start sm:self-auto hover:text-light-secondary hover:border-light-secondary transition-colors duration-state-change"
          >
            Shop All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} onNavigate={onNavigate} />
          ))}
        </div>
      </section>
    </main>
  );
}
