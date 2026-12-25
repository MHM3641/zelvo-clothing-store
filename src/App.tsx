import { useCallback, useEffect, useState } from 'react';
import { BagProvider } from './context/BagContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { HelpPage } from './pages/HelpPage';
import { PRODUCTS, type CategorySlug } from './data/catalog';
import type { NavigateFn, PageRoute } from './types/navigation';

const VALID_CATEGORIES = new Set<CategorySlug>([
  'all',
  'hoodies',
  'sweaters',
  'turtlenecks',
  'jackets',
  'overcoats',
  'henleys',
  'trousers',
  'women',
  'men',
]);

function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '');
  if (!cleaned) return { page: 'home' };

  const [pathPart, queryPart] = cleaned.split('?');
  const [rawPath, section] = pathPart.split('#');
  const params = new URLSearchParams(queryPart || '');

  if (rawPath === 'shop') {
    const catParam = params.get('cat') as CategorySlug | null;
    const category =
      catParam && VALID_CATEGORIES.has(catParam) ? catParam : 'all';
    const query = params.get('q') || undefined;
    return { page: 'shop', category, query };
  }

  if (rawPath.startsWith('product/')) {
    const slug = rawPath.slice('product/'.length);
    return { page: 'product', slug: slug || PRODUCTS[0].slug };
  }

  if (rawPath === 'about') {
    return { page: 'about', section: section || undefined };
  }

  if (rawPath === 'help') {
    return { page: 'help', section: section || undefined };
  }

  return { page: 'home' };
}

function serializeRoute(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop': {
      const params = new URLSearchParams();
      if (route.category && route.category !== 'all') {
        params.set('cat', route.category);
      }
      if (route.query) {
        params.set('q', route.query);
      }
      const qs = params.toString();
      return qs ? `#/shop?${qs}` : '#/shop';
    }
    case 'product':
      return `#/product/${route.slug}`;
    case 'about':
      return route.section ? `#/about#${route.section}` : '#/about';
    case 'help':
      return route.section ? `#/help#${route.section}` : '#/help';
  }
}

function getDocumentTitle(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return 'ZELVO STUDIO — Contemporary Menswear & Womenswear';
    case 'shop':
      return 'Shop Collection — ZELVO STUDIO';
    case 'product': {
      const product = PRODUCTS.find((p) => p.slug === route.slug);
      return `${product ? product.shortName : 'Atelier Loopback Hoodie'} — ZELVO STUDIO`;
    }
    case 'about':
      return 'About Studio — ZELVO STUDIO';
    case 'help':
      return route.section === 'contact'
        ? 'Contact — ZELVO STUDIO'
        : 'Help & FAQs — ZELVO STUDIO';
  }
}

function StorefrontShell() {
  const [route, setRoute] = useState<PageRoute>(() =>
    parseHashRoute(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = getDocumentTitle(route);
  }, [route]);

  useEffect(() => {
    const targetSection =
      (route.page === 'about' || route.page === 'help') && route.section
        ? route.section
        : null;

    if (targetSection) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route]);

  const navigate: NavigateFn = useCallback((nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const nextHash = serializeRoute(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header route={route} onNavigate={navigate} />

      {route.page === 'home' && <HomePage onNavigate={navigate} />}
      {route.page === 'shop' && (
        <ShopPage
          activeCategory={route.category}
          searchQuery={route.query}
          onNavigate={navigate}
        />
      )}
      {route.page === 'product' && (
        <ProductDetailPage slug={route.slug} onNavigate={navigate} />
      )}
      {route.page === 'about' && <AboutPage onNavigate={navigate} />}
      {route.page === 'help' && <HelpPage section={route.section} />}

      <Footer onNavigate={navigate} />
      <BagDrawer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <BagProvider>
      <StorefrontShell />
    </BagProvider>
  );
}
