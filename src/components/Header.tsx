import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { formatCurrency, PRODUCTS, type CategorySlug } from '../data/catalog';
import { useBag } from '../context/BagContext';
import type { NavigateFn, PageRoute } from '../types/navigation';
import { StudioImage } from './StudioImage';

interface HeaderProps {
  route: PageRoute;
  onNavigate: NavigateFn;
}

export function Header({ route, onNavigate }: HeaderProps) {
  const { totalCount, openBag } = useBag();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [route]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.kicker.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const isShopActive =
    route.page === 'shop' && route.category === 'all';
  const isWomenActive =
    route.page === 'shop' && route.category === 'women';
  const isMenActive =
    route.page === 'shop' && route.category === 'men';
  const isProductActive = route.page === 'product';

  const navClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg uppercase text-light-secondary border-b border-light-secondary pb-1 whitespace-nowrap shrink-0'
      : 'font-label text-label-lg uppercase text-light-on-surface hover:text-light-secondary transition-colors duration-state-change whitespace-nowrap shrink-0';

  const goToCategory = (category: CategorySlug) => {
    onNavigate({ page: 'shop', category });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({
      page: 'shop',
      category: 'all',
      query: searchQuery.trim() || undefined,
    });
    setSearchOpen(false);
  };

  return (
    <>
      {/* Announcement Strip */}
      <div className="bg-light-primary text-light-on-primary py-2 px-gutter-md md:px-page-margin text-center">
        <p className="font-label text-label-sm uppercase">
          Complimentary express shipping on orders over $180 · 30-day studio returns
        </p>
      </div>

      {/* Shared Sticky Header */}
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="flex flex-col items-start leading-none text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span className="font-headline text-headline-md text-light-on-surface tracking-tight whitespace-nowrap">
                ZELVO
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase whitespace-nowrap">
                Studio
              </span>
            </button>
          </div>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-gutter-lg"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className={navClass(route.page === 'home')}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => goToCategory('all')}
              className={navClass(isShopActive || isProductActive)}
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => goToCategory('women')}
              className={navClass(isWomenActive)}
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => goToCategory('men')}
              className={navClass(isMenActive)}
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className={navClass(route.page === 'about')}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help' })}
              className={navClass(
                route.page === 'help' && route.section !== 'contact'
              )}
            >
              FAQs
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help', section: 'contact' })}
              className={navClass(
                route.page === 'help' && route.section === 'contact'
              )}
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search catalog"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              {searchOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Search className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={openBag}
              className="inline-flex items-center justify-center gap-2 px-4 h-10 rounded-sm bg-light-primary text-light-on-primary uppercase transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-md tabular-nums">
                Bag ({totalCount})
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Panel */}
        {searchOpen && (
          <div className="border-t border-light-outline-variant bg-light-surface-container-lowest">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg">
              <form
                onSubmit={handleSearchSubmit}
                className="flex flex-col sm:flex-row gap-gutter-sm mb-gutter-md"
              >
                <input
                  ref={inputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search hoodies, sweaters, turtlenecks, jackets, overcoats, henleys, trousers..."
                  aria-label="Search garments"
                  className="flex-1 px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md uppercase hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  View All Results
                </button>
              </form>

              <div className="flex flex-col gap-gutter-sm">
                <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {searchQuery.trim()
                    ? `${searchResults.length} matching ${searchResults.length === 1 ? 'piece' : 'pieces'}`
                    : 'Featured Pieces'}
                </p>

                {searchResults.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-2">
                    No garments matched “{searchQuery}”. Try searching for hoodie, trouser, wool, or coat.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                    {searchResults.slice(0, 4).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onNavigate({ page: 'product', slug: item.slug });
                        }}
                        className="flex items-center gap-3 p-2 rounded-sm border border-light-outline-variant bg-light-surface hover:border-light-primary text-left transition-colors duration-state-change"
                      >
                        <StudioImage
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-16 object-cover rounded-sm shrink-0 bg-light-surface-container"
                        />
                        <div className="min-w-0 flex flex-col gap-0.5">
                          <span className="font-title text-body-md font-semibold text-light-on-surface truncate">
                            {item.shortName}
                          </span>
                          <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                            {item.colorName}
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                            {formatCurrency(item.price)}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md flex flex-col gap-gutter-md"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="text-left font-label text-label-lg uppercase text-light-on-surface py-1"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => goToCategory('all')}
              className="text-left font-label text-label-lg uppercase text-light-on-surface py-1"
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => goToCategory('women')}
              className="text-left font-label text-label-lg uppercase text-light-on-surface py-1"
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => goToCategory('men')}
              className="text-left font-label text-label-lg uppercase text-light-on-surface py-1"
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="text-left font-label text-label-lg uppercase text-light-on-surface py-1"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help' })}
              className="text-left font-label text-label-lg uppercase text-light-on-surface py-1"
            >
              FAQs
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help', section: 'contact' })}
              className="text-left font-label text-label-lg uppercase text-light-on-surface py-1"
            >
              Contact
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
