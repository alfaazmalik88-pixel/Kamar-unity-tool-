/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { gstCategories, getCategoryBySlug, defaultCategory } from './data/gstCategories';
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

export default function App() {
  // Extract initial view/slug from pathname, URL hash, or query params
  const getInitialState = () => {
    try {
      const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
      if (hash === 'khata' || hash === 'khatabook') {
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
    return { view: 'invoice' as const, slug: defaultCategory.slug };
  };

  const initial = getInitialState();
  const [activeView, setActiveView] = useState<'calculator' | 'invoice' | 'khatabook'>(initial.view);
  const [currentSlug, setCurrentSlug] = useState<string>(initial.slug);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedHSN, setSelectedHSN] = useState<string | undefined>(undefined);

  const currentCategory: GSTCategory = getCategoryBySlug(currentSlug) || defaultCategory;

  // Handle browser back/forward, pathname, and hash changes
  useEffect(() => {
    const handleUrlChange = () => {
      const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
      if (hash === 'khata' || hash === 'khatabook') {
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
  }, []);

  const handleChangeView = useCallback((view: 'calculator' | 'invoice' | 'khatabook') => {
    setActiveView(view);
    try {
      if (view === 'invoice') {
        window.history.pushState(null, '', '/gst-bill-maker');
      } else if (view === 'calculator') {
        window.history.pushState(null, '', '/gst-calculator-invoice');
      } else if (view === 'khatabook') {
        window.history.pushState(null, '', '/gst-bill-maker#khata');
      }
    } catch {
      // ignore history errors
    }
  }, []);

  // Navigate to a new category slug and sync URL
  const handleSelectCategory = useCallback((slug: string) => {
    setActiveView('calculator');
    setCurrentSlug(slug);
    setSelectedHSN(undefined);
    try {
      window.history.pushState(null, '', `/gst-calculator-invoice#/${slug}`);
    } catch {
      // ignore
    }
  }, []);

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

            {/* GST Bill Maker with 20 Royal Invoice Themes (1 Free B&W + 19 Royal Themes) */}
            <section id="gst-bill-themes-section" aria-label="GST Bill Maker & 20 Themes">
              <GSTInvoiceApp />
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
