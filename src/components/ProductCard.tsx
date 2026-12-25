import { formatCurrency, type Product } from '../data/catalog';
import { useBag } from '../context/BagContext';
import type { NavigateFn } from '../types/navigation';
import { StudioImage } from './StudioImage';

interface ProductCardProps {
  product: Product;
  onNavigate: NavigateFn;
}

export function ProductCard({ product, onNavigate }: ProductCardProps) {
  const { addItem } = useBag();

  return (
    <article className="flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-state-change hover:border-light-primary/60">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'product', slug: product.slug })}
        className="aspect-[3/4] w-full bg-light-surface-container overflow-hidden block text-left"
      >
        <StudioImage
          src={product.image}
          alt={product.name}
          fallbackLabel={product.shortName}
          className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-surface-enter"
        />
      </button>

      <div className="p-gutter-md flex flex-col flex-1 gap-gutter-sm">
        <span
          className={`font-label text-label-sm uppercase ${
            product.kickerAccent
              ? 'text-light-secondary'
              : 'text-light-on-surface-variant'
          }`}
        >
          {product.kicker}
        </span>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'product', slug: product.slug })}
          className="text-left hover:text-light-secondary transition-colors duration-state-change"
        >
          <h3 className="font-title text-title-md text-light-on-surface">
            {product.name}
          </h3>
        </button>

        <div className="mt-auto pt-gutter-sm flex items-center justify-between gap-gutter-sm">
          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
            {formatCurrency(product.price)}
          </span>
          <button
            type="button"
            onClick={() =>
              addItem({
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                size: product.defaultSize,
                img: product.image,
              })
            }
            className="px-3 py-1.5 rounded-sm border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change uppercase whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-sm">Quick Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
