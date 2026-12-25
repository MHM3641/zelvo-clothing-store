import { useState } from 'react';
import type { NavigateFn } from '../types/navigation';

interface FooterProps {
  onNavigate: NavigateFn;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-primary-container">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-on-primary/20">
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="flex flex-col leading-none items-start text-left"
            >
              <span className="font-headline text-headline-md text-light-on-primary">
                ZELVO
              </span>
              <span className="font-label text-label-sm uppercase text-light-inverse-primary">
                Studio
              </span>
            </button>
            <p className="font-body text-body-md text-light-inverse-primary max-w-sm text-pretty">
              Receive seasonal lookbooks, private restock alerts, and studio journal dispatches.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-gutter-sm max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="flex-1 min-w-0 px-3 py-2 rounded-sm bg-light-primary-container border border-light-on-primary/25 text-light-on-primary placeholder:text-light-inverse-primary text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus:border-light-on-primary"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-sm bg-light-surface-container-lowest text-light-primary uppercase hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-md">Join</span>
              </button>
            </form>
            {subscribed && (
              <p className="font-label text-label-md text-light-secondary-container">
                Subscribed to ZELVO Studio dispatches.
              </p>
            )}
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-label text-label-lg uppercase text-light-on-primary mb-gutter-xs">
              Shop
            </h3>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'all' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              All Winter Pieces
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'hoodies' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Hoodies
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'sweaters' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Sweaters
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'turtlenecks' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Turtlenecks
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'jackets' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Jackets
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'overcoats' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Overcoats
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'henleys' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Henleys
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'trousers' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Trousers &amp; Pants
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-label text-label-lg uppercase text-light-on-primary mb-gutter-xs">
              Studio
            </h3>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              About ZELVO
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about', section: 'materials' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Materials &amp; Mills
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ page: 'about', section: 'sustainability' })
              }
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Responsible Craft
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-label text-label-lg uppercase text-light-on-primary mb-gutter-xs">
              Client Care
            </h3>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Help &amp; FAQs
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help', section: 'shipping' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Shipping &amp; Delivery
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help', section: 'returns' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Returns &amp; Exchanges
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help', section: 'contact' })}
              className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Contact Support
            </button>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-label text-label-sm text-light-inverse-primary uppercase">
            © 2026 ZELVO STUDIO. All rights reserved.
          </p>
          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help', section: 'privacy' })}
              className="font-label text-label-sm uppercase text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help', section: 'terms' })}
              className="font-label text-label-sm uppercase text-light-inverse-primary hover:text-light-on-primary transition-colors duration-state-change"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
