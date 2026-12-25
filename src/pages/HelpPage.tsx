import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface HelpPageProps {
  section?: string;
}

export function HelpPage({ section }: HelpPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Sizing & Fit Advice');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-section">
      {/* Page Header */}
      <div className="max-w-2xl pb-gutter-xl border-b border-light-outline-variant flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md uppercase text-light-secondary">
          Client Care
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
          Help &amp; Frequently Asked Questions
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          Guidance on unisex and tailored sizing, worldwide shipping, 30-day returns, and garment care.
        </p>
      </div>

      {/* Two-Column Layout: FAQs + Contact Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pt-gutter-xl">
        {/* Left: FAQ Accordions */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
          {/* Sizing & Fit */}
          <section id="sizing" className="flex flex-col gap-gutter-md scroll-mt-24">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Sizing &amp; Fit
            </h2>
            <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
              <details className="group py-5" open>
                <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                  <span className="font-title text-title-md">
                    How do ZELVO unisex hoodies fit?
                  </span>
                  <ChevronDown
                    className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-3 pr-8">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Our 460 GSM hoodies feature a boxy, slightly dropped shoulder. Men should take their usual size for a relaxed fit; women typically prefer their true size for an oversized look or one size down for a closer drape.
                  </p>
                </div>
              </details>

              <details
                className="group py-5"
                open={section === 'sizing'}
              >
                <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                  <span className="font-title text-title-md">
                    How should I choose my trouser waist size?
                  </span>
                  <ChevronDown
                    className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-3 pr-8">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Pleated wool trousers and brushed flannel pants sit just below the natural waist. Measure around your waistband and match directly to our 28–36 waist scale. Each pair includes a 4 cm internal hem allowance for tailoring.
                  </p>
                </div>
              </details>

              <details className="group py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                  <span className="font-title text-title-md">
                    Should I size up in overcoats and jackets for winter layering?
                  </span>
                  <ChevronDown
                    className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-3 pr-8">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    No need to size up. Our wool overcoats and blouson jackets are patterned with extra ease through the shoulder and sleeve so you can layer comfortably over thermal henleys, ribbed turtlenecks, and heavyweight sweaters.
                  </p>
                </div>
              </details>
            </div>
          </section>

          {/* Shipping & Returns */}
          <section
            id="shipping"
            className="flex flex-col gap-gutter-md scroll-mt-24"
          >
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Shipping &amp; Delivery
            </h2>
            <div
              id="returns"
              className="border-t border-light-outline-variant divide-y divide-light-outline-variant scroll-mt-24"
            >
              <details className="group py-5" open>
                <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                  <span className="font-title text-title-md">
                    How long does delivery take?
                  </span>
                  <ChevronDown
                    className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-3 pr-8">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Orders placed before 2:00 PM EST ship the same business day. Domestic express arrives in 2–3 business days; international DHL Express arrives in 3–5 business days.
                  </p>
                </div>
              </details>

              <details
                className="group py-5"
                open={section === 'returns'}
              >
                <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                  <span className="font-title text-title-md">
                    What is your return and exchange policy?
                  </span>
                  <ChevronDown
                    className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-3 pr-8">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Unworn garments with original tags may be returned or exchanged within 30 days of delivery. Size exchanges are complimentary worldwide.
                  </p>
                </div>
              </details>

              <details
                id="privacy"
                className="group py-5 scroll-mt-24"
                open={section === 'privacy' || section === 'terms'}
              >
                <summary className="flex items-center justify-between cursor-pointer list-none text-light-on-surface">
                  <span className="font-title text-title-md">
                    Privacy &amp; Terms of Service
                  </span>
                  <ChevronDown
                    className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div id="terms" className="pt-3 pr-8 scroll-mt-24">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ZELVO STUDIO processes order and sizing preferences solely to fulfill your purchase and never sells client data to third parties.
                  </p>
                </div>
              </details>
            </div>
          </section>
        </div>

        {/* Right: Direct Support Form */}
        <aside id="contact" className="lg:col-span-5 scroll-mt-24">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
              <span className="font-label text-label-md uppercase text-light-secondary">
                Direct Assistance
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Contact Client Care
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Studio hours: Monday–Friday, 9:00 AM–6:00 PM EST. Typical response within 4 business hours.
              </p>
              <div className="pt-gutter-xs flex flex-col gap-1 font-body text-body-md text-light-on-surface">
                <span>care@zelvostudio.com</span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  +1 (212) 555-0194
                </span>
                <span className="text-light-on-surface-variant">
                  142 Mercer Street, SoHo, New York
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="support-name"
                  className="font-label text-label-md uppercase text-light-on-surface"
                >
                  Full Name
                </label>
                <input
                  id="support-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="support-email"
                  className="font-label text-label-md uppercase text-light-on-surface"
                >
                  Email Address
                </label>
                <input
                  id="support-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@domain.com"
                  className="px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="support-topic"
                  className="font-label text-label-md uppercase text-light-on-surface"
                >
                  Topic
                </label>
                <select
                  id="support-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                >
                  <option>Sizing &amp; Fit Advice</option>
                  <option>Order Status &amp; Tracking</option>
                  <option>Returns &amp; Exchanges</option>
                  <option>Wholesale &amp; Press</option>
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="support-msg"
                  className="font-label text-label-md uppercase text-light-on-surface"
                >
                  Message
                </label>
                <textarea
                  id="support-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Include your order number or garment name..."
                  className="px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-sm bg-light-primary text-light-on-primary uppercase hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">Send Inquiry</span>
              </button>

              {submitted && (
                <p className="font-body text-body-md text-light-secondary">
                  Thank you. Your inquiry has been logged with ZELVO Client Care.
                </p>
              )}
            </form>
          </div>
        </aside>
      </div>
    </main>
  );
}
