import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { STUDIO_IMAGES } from '../data/catalog';

export interface BagItem {
  id: string;
  slug: string;
  name: string;
  price: number;
  size: string;
  img: string;
  qty: number;
}

export interface CompletedOrder {
  orderNumber: string;
  items: BagItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customerName: string;
  email: string;
  address: string;
  placedAt: string;
}

const DEFAULT_BAG: BagItem[] = [
  {
    id: 'atelier-loopback-hoodie-espresso',
    slug: 'atelier-loopback-hoodie',
    name: 'Atelier Loopback Hoodie — Espresso',
    price: 148,
    size: 'M',
    img: STUDIO_IMAGES.prodHoodieEspresso,
    qty: 1,
  },
  {
    id: 'double-pleated-trouser-stone',
    slug: 'double-pleated-trouser',
    name: 'Double-Pleated Trouser — Warm Stone',
    price: 195,
    size: '32',
    img: STUDIO_IMAGES.prodTrouserPleated,
    qty: 1,
  },
];

const STORAGE_KEY = 'zelvo_bag';

interface BagContextValue {
  items: BagItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  lastOrder: CompletedOrder | null;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: Omit<BagItem, 'qty'>) => void;
  updateQty: (index: number, delta: number) => void;
  removeItem: (index: number) => void;
  completeCheckout: (details: {
    customerName: string;
    email: string;
    address: string;
  }) => CompletedOrder;
  clearLastOrder: () => void;
}

const BagContext = createContext<BagContextValue | null>(null);

function loadInitialBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_BAG;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_BAG;
    return parsed.filter(
      (entry): entry is BagItem =>
        entry &&
        typeof entry.name === 'string' &&
        typeof entry.price === 'number' &&
        typeof entry.size === 'string' &&
        typeof entry.img === 'string' &&
        typeof entry.qty === 'number' &&
        entry.qty > 0
    );
  } catch {
    return DEFAULT_BAG;
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>(() => loadInitialBag());
  const [isOpen, setIsOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [items]);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((newItem: Omit<BagItem, 'qty'>) => {
    setLastOrder(null);
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.name === newItem.name && i.size === newItem.size
      );
      if (idx !== -1) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { ...newItem, qty: 1 }];
    });
    setIsOpen(true);
  }, []);

  const updateQty = useCallback((index: number, delta: number) => {
    setItems((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const nextQty = target.qty + delta;
      if (nextQty <= 0) {
        return prev.filter((_, i) => i !== index);
      }
      return prev.map((entry, i) =>
        i === index ? { ...entry, qty: nextQty } : entry
      );
    });
  }, []);

  const removeItem = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const completeCheckout = useCallback(
    (details: { customerName: string; email: string; address: string }) => {
      const shipping = subtotal >= 180 ? 0 : 14;
      const orderNumber = `ZV-${Math.floor(1000 + Math.random() * 9000)}`;
      const order: CompletedOrder = {
        orderNumber,
        items: [...items],
        subtotal,
        shipping,
        total: subtotal + shipping,
        customerName: details.customerName,
        email: details.email,
        address: details.address,
        placedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };
      setLastOrder(order);
      setItems([]);
      return order;
    },
    [items, subtotal]
  );

  const clearLastOrder = useCallback(() => setLastOrder(null), []);

  const value = useMemo(
    () => ({
      items,
      isOpen,
      totalCount,
      subtotal,
      lastOrder,
      openBag,
      closeBag,
      addItem,
      updateQty,
      removeItem,
      completeCheckout,
      clearLastOrder,
    }),
    [
      items,
      isOpen,
      totalCount,
      subtotal,
      lastOrder,
      openBag,
      closeBag,
      addItem,
      updateQty,
      removeItem,
      completeCheckout,
      clearLastOrder,
    ]
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useBag must be used within BagProvider');
  return ctx;
}
