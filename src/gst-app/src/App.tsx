/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Receipt } from 'lucide-react';
import { getCategoryBySlug, defaultCategory } from './data/gstCategories';
import type { GSTCategory } from './types/gst';
import { Navbar } from './components/Navbar';
import { CategoryHero } from './components/CategoryHero';
import { GSTCalculator } from './components/GSTCalculator';
import { HSNTable } from './components/HSNTable';
import { TaxGuidance } from './components/TaxGuidance';
import { FAQAccordion } from './components/FAQAccordion';
import { RelatedCalculators } from './components/RelatedCalculators';
import { AdSlot } from './components/AdSlot';
import { SEOMetadata } from './components/SEOMetadata';
import { SearchModal } from './components/SearchModal';
import { GSTInvoiceApp } from './components/GSTInvoiceApp';
import { KhataBookApp } from './components/KhataBookApp';
import { Footer } from './components/Footer';

interface GstAppProps {
  controlledView?: 'calculator' | 'invoice' | 'khatabook';
  onViewChange?: (view: 'calculator' | 'invoice' | 'khatabook') => void;
}

export default function App({ controlledView, onViewChange }: GstAppProps = {}) {
  // Extract initial view/slug from pathname, URL hash, or query params
  const getInitialState = () => {
    try {
      const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
      if (path === '/gst-khata-book' || path === '/khata-book' || hash === 'khata' || hash === 'khatabook') {
        return { view: 'khatabook' as const, slug: defaultCategory.slug };
      }
      if (
        path === '/gst-bill-maker' ||
        path === '/gst-invoice-maker' ||
        path === '/gst-bill' ||
        hash === 'invoice' ||
        hash === 'bill'
      ) {
        return { view: 'invoice' as const, slug: defaultCategory.slug };
      }
      if (hash && getCategoryBySlug(hash)) {
        return { view: 'calculator' as const, slug: hash };
      }
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('category') || params.get('slug');
      if (catParam && getCategoryBySlug(catParam)) {
        return { view: 'calculator' as const, slug: catParam };
      }
      if (path === '/gst-calculator-invoice') {
        return { view: 'calculator' as const, slug: defaultCategory.slug };
      }
    } catch {
      // ignore
    }
    return { view: controlledView || ('invoice' as const), slug: defaultCategory.slug };
  };

  const initial = getInitialState();
  const [internalView, setInternalView] = useState<'calculator' | 'invoice' | 'khatabook'>(
    controlledView || initial.view
  );
  const activeView = controlledView || internalView;
  const setActiveView = useCallback(
    (next: 'calculator' | 'invoice' | 'khatabook') => {
      setInternalView(next);
      onViewChange?.(next);
    },
    [onViewChange]
  );

  const [currentSlug, setCurrentSlug] = useState<string>(initial.slug);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedHSN, setSelectedHSN] = useState<string | undefined>(undefined);

  const currentCategory: GSTCategory = getCategoryBySlug(currentSlug) || defaultCategory;

  // Handle browser back/forward, pathname, and hash changes
  useEffect(() => {
    const handleUrlChange = () => {
      const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
      if (path === '/gst-khata-book' || path === '/khata-book' || hash === 'khata' || hash === 'khatabook') {
        setActiveView('khatabook');
        return;
      }
      if (
        path === '/gst-bill-maker' ||
        path === '/gst-invoice-maker' ||
        path === '/gst-bill' ||
        hash === 'invoice' ||
        hash === 'bill'
      ) {
        setActiveView('invoice');
        return;
      }
      if (path === '/gst-calculator-invoice') {
        setActiveView('calculator');
      }
      if (hash && getCategoryBySlug(hash)) {
        setActiveView('calculator');
        setCurrentSlug(hash);
      }
    };

    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);

    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, [setActiveView]);

  const handleChangeView = useCallback(
    (view: 'calculator' | 'invoice' | 'khatabook') => {
      setActiveView(view);
      if (onViewChange) return;
      try {
        if (view === 'invoice') {
          window.history.pushState(null, '', '/gst-bill-maker');
        } else if (view === 'calculator') {
          window.history.pushState(null, '', '/gst-calculator-invoice');
        } else if (view === 'khatabook') {
          window.history.pushState(null, '', '/gst-khata-book');
        }
      } catch {
        // ignore history errors
      }
    },
    [onViewChange, setActiveView]
  );

  // Navigate to a new category slug and sync URL
  const handleSelectCategory = useCallback(
    (slug: string) => {
      setActiveView('calculator');
      setCurrentSlug(slug);
      setSelectedHSN(undefined);
      try {
        window.history.replaceState(null, '', `/gst-calculator-invoice#/${slug}`);
      } catch {
        // ignore
      }
    },
    [setActiveView]
  );

  const handleApplyHSNRate = (rate: number, code: string) => {
    setSelectedHSN(code);
    const calcEl = document.getElementById('gst-calculator-section');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white overflow-x-hidden">
      {/* Dynamic SEO Meta Tags & JSON-LD Structured Data Injection */}
      <SEOMetadata category={currentCategory} activeView={activeView} />

      {/* Top Global Navigation Bar */}
      <Navbar
        currentCategory={currentCategory}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        activeView={activeView}
        onChangeView={handleChangeView}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-2.5 sm:px-6 lg:px-8 py-3.5 sm:py-8 space-y-4 sm:space-y-8">
        {/* Google AdSense Top Slot (Hidden until filled) */}
        <AdSlot
          type="top-banner"
          categoryName={
            activeView === 'khatabook'
              ? 'Khata Book & Business Credit'
              : activeView === 'invoice'
              ? 'GST Invoicing Software & Billing'
              : currentCategory.title.replace('GST Calculator for ', '')
          }
        />

        {activeView === 'khatabook' ? (
          /* DEDICATED KHATA BOOK & WHATSAPP LEDGER VIEW */
          <KhataBookApp />
        ) : activeView === 'invoice' ? (
          /* MANUAL GST BILL / INVOICE GENERATOR VIEW */
          <GSTInvoiceApp />
        ) : (
          /* PSEO GST CALCULATORS DIRECTORY VIEW */
          <>
            {/* Programmatic SEO Category Header & H1 Title */}
            <CategoryHero
              category={currentCategory}
              onSelectCategory={handleSelectCategory}
              onOpenSearch={() => setIsSearchOpen(true)}
            />

            {/* Core Interactive GST Calculator Widget with side 300x250 Ad */}
            <section id="gst-calculator-section" aria-label="GST Calculator Tool">
              <GSTCalculator
                category={currentCategory}
                selectedHSN={selectedHSN}
                onSelectHSN={code => setSelectedHSN(code)}
              />
            </section>

            {/* Direct CTA to Open 20-Theme GST Bill Maker */}
            <section
              aria-label="GST Bill Maker"
              className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-4 sm:p-5 border border-blue-800/60 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full">
                  20 Invoice Themes
                </span>
                <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
                  Need a Printable Tax Invoice (CGST / SGST / IGST) PDF?
                </h2>
                <p className="text-xs text-slate-300">
                  Switch to GST Bill Maker to generate clean A4 Tax Invoices with 20 royal themes, HSN/SAC table &amp; Full HD PDF download.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleChangeView('invoice')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold shadow-md transition shrink-0 cursor-pointer"
              >
                <Receipt className="w-4 h-4" />
                <span>Open GST Bill Maker</span>
              </button>
            </section>

            {/* Category-Specific HSN / SAC Code Reference Table */}
            <HSNTable
              hsnList={currentCategory.hsnCodeList}
              categoryTitle={currentCategory.title}
              onSelectRate={handleApplyHSNRate}
            />

            {/* In-depth Tax Guidance, ITC Rules & Legal Compliance Notes */}
            <TaxGuidance category={currentCategory} />

            {/* Interactive FAQ Accordion (Aligned with FAQPage Schema) */}
            <FAQAccordion
              faqs={currentCategory.faqs}
              categoryTitle={currentCategory.title}
            />

            {/* Google AdSense In-Feed Slot (Hidden until filled) */}
            <AdSlot
              type="in-feed"
              categoryName={currentCategory.title.replace('GST Calculator for ', '')}
            />

            {/* Bottom Internal Linking Grid for Fast Google Crawling & Link Equity */}
            <RelatedCalculators
              currentSlug={currentCategory.slug}
              onSelectCategory={handleSelectCategory}
            />
          </>
        )}
      </main>

      {/* Fast Global Search Modal (⌘K) */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectCategory={handleSelectCategory}
      />

      {/* Footer with Directory Links & Disclaimers */}
      <Footer onSelectCategory={handleSelectCategory} />
    </div>
  );
}
