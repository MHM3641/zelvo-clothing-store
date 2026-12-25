import type { CategorySlug } from '../data/catalog';

export type PageRoute =
  | { page: 'home' }
  | { page: 'shop'; category: CategorySlug; query?: string }
  | { page: 'product'; slug: string }
  | { page: 'about'; section?: string }
  | { page: 'help'; section?: string };

export type NavigateFn = (route: PageRoute) => void;
