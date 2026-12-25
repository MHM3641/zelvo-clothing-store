import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { PRODUCTS, type CategorySlug } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import type { NavigateFn } from '../types/navigation';

interface ShopPageProps {
  activeCategory: CategorySlug;
  searchQuery?: string;
  onNavigate: NavigateFn;
}

const FILTER_OPTIONS: { slug: CategorySlug; label: string }[] = [
  { slug: 'all', label: 'All Pieces' },
  { slug: 'hoodies', label: 'Hoodies' },
  { slug: 'sweaters', label: 'Sweaters' },
  { slug: 'turtlenecks', label: 'Turtlenecks' },
  { slug: 'jackets', label: 'Jackets' },
  { slug: 'overcoats', label: 'Overcoats' },
  { slug: 'henleys', label: 'Henleys' },
  { slug: 'trousers', label: 'Trousers & Pants' },
  { slug: 'women', label: 'Women' },
  { slug: 'men', label: 'Men' },
];

type SortOption = 'featured' | 'low' | 'high';

export function ShopPage({
  activeCategory,
  searchQuery,
  onNavigate,
}: ShopPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat =
        activeCategory === 'all' || product.categories.includes(activeCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.kicker.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.categories.some((c) => c.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'low') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'high') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-section">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-secondary">
            Autumn / Winter 26
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            Winter Collection
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Hoodies, merino sweaters, turtlenecks, structured jackets, wool overcoats, thermal henleys, and tailored trousers for men and women.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
          </span>
        </div>
      </div>

      {/* Filter Chips & Sort Bar */}
      <div className="py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Category filters"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = activeCategory === option.slug;
            return (
              <button
                key={option.slug}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onNavigate({
                    page: 'shop',
                    category: option.slug,
                    query: searchQuery,
                  })
                }
                className={
                  active
                    ? 'inline-flex items-center px-4 py-2 rounded-full bg-light-primary text-light-on-primary uppercase transition-colors duration-state-change whitespace-nowrap shrink-0'
                    : 'inline-flex items-center px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface uppercase hover:border-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0'
                }
              >
                <span className="font-label text-label-md">{option.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-gutter-sm">
          <label
            htmlFor="sort-select"
            className="font-label text-label-md uppercase text-light-on-surface-variant"
          >
            Sort:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Active search feedback */}
      {searchQuery && (
        <div className="pb-gutter-md flex items-center gap-gutter-sm text-body-md text-light-on-surface-variant">
          <span>
            Showing results for <strong className="text-light-on-surface font-semibold">“{searchQuery}”</strong>
          </span>
          <button
            type="button"
            onClick={() =>
              onNavigate({ page: 'shop', category: activeCategory })
            }
            className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-secondary hover:underline"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>
      )}

      {/* 4-Column Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-section text-center border border-light-outline-variant rounded-sm bg-light-surface-container-lowest px-gutter-lg">
          <p className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">
            No matching pieces found
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-lg">
            Reset your filters or browse the full Autumn / Winter collection.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'all' })}
            className="px-6 py-2.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md uppercase hover:bg-light-primary-container transition-colors duration-state-change"
          >
            Show All Pieces
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch pt-gutter-sm">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </main>
  );
}
