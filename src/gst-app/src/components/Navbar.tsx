import React, { useState } from 'react';
import type { GSTCategory } from '../types/gst';
import { gstCategories } from '../data/gstCategories';
import {
  Calculator,
  Search,
  ChevronDown,
  Layers,
  ExternalLink,
  Receipt,
  FileSpreadsheet,
  BookOpen,
} from 'lucide-react';

interface NavbarProps {
  currentCategory: GSTCategory;
  onSelectCategory: (slug: string) => void;
  onOpenSearch: () => void;
  activeView: 'calculator' | 'invoice' | 'khatabook';
  onChangeView: (view: 'calculator' | 'invoice' | 'khatabook') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCategory,
  onSelectCategory,
  onOpenSearch,
  activeView,
  onChangeView,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all no-print">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          {/* Logo & Branding */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="#/"
              onClick={e => {
                e.preventDefault();
                onChangeView('calculator');
                onSelectCategory('gold-jewellery');
              }}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform shrink-0">
                <Calculator className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight">
                    GSTCalc<span className="text-emerald-600">Pro</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-1 py-0.2 rounded">
                    IN
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-500 hidden md:block">
                  Calculators • Bill Maker • Khata Book
                </p>
              </div>
            </a>
          </div>

          {/* Desktop/Tablet Mode Switcher (3 Tabs) */}
          <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => {
                onChangeView('calculator');
                window.location.hash = `#/${currentCategory.slug}`;
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                activeView === 'calculator'
                  ? 'bg-white text-emerald-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Calculators</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onChangeView('invoice');
                window.location.hash = '#/invoice';
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                activeView === 'invoice'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>Bill Maker</span>
              <span className="text-[9px] bg-blue-100 text-blue-900 font-black px-1.5 py-0.2 rounded-full">
                PDF
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onChangeView('khatabook');
                window.location.hash = '#/khata';
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                activeView === 'khatabook'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Khata Book</span>
              <span className="text-[9px] bg-emerald-200/70 text-emerald-950 font-black px-1.5 py-0.2 rounded-full">
                WhatsApp
              </span>
            </button>
          </div>

          {/* Center Search Trigger (Desktop) */}
          {activeView === 'calculator' && (
            <div className="flex-1 max-w-xs hidden xl:block">
              <button
                type="button"
                onClick={onOpenSearch}
                className="w-full flex items-center justify-between px-3 py-1.5 bg-slate-100 hover:bg-slate-200/70 border border-slate-200 rounded-xl text-xs text-slate-500 transition group"
              >
                <span className="flex items-center gap-2">
                  <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600" />
                  <span className="truncate">Search 16+ calculators...</span>
                </span>
                <kbd className="inline-flex items-center text-[10px] font-mono bg-white border border-slate-300 rounded px-1 text-slate-400">
                  ⌘K
                </kbd>
              </button>
            </div>
          )}

          {/* Right Tools Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search Button for Mobile & Tablet */}
            {activeView === 'calculator' && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
                title="Search calculators"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            {/* Quick Category Dropdown */}
            {activeView === 'calculator' && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl transition"
                >
                  <Layers className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="hidden md:inline">Categories</span>
                  <span className="text-[10px] bg-emerald-200/70 text-emerald-900 font-extrabold px-1.5 py-0.2 rounded-full">
                    16
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-72 sm:w-80 max-h-96 overflow-y-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-40 divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-100">
                      <div className="p-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Select GST Calculator
                      </div>
                      <div className="py-1">
                        {gstCategories.map(cat => (
                          <button
                            key={cat.slug}
                            type="button"
                            onClick={() => {
                              onSelectCategory(cat.slug);
                              setDropdownOpen(false);
                            }}
                            className={`w-full text-left p-2 rounded-lg text-xs font-semibold transition flex items-center justify-between ${
                              currentCategory.slug === cat.slug
                                ? 'bg-emerald-50 text-emerald-800 font-bold'
                                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                          >
                            <span className="truncate pr-2">
                              {cat.title.replace('GST Calculator for ', '')}
                            </span>
                            <span className="text-[10px] font-extrabold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded shrink-0">
                              {cat.defaultGSTRate}%
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Official Portal Link (Desktop only) */}
            <a
              href="https://www.gst.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition"
              title="Official GST Portal of India"
            >
              <span>Portal</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Mobile View Switcher (3 Compact Buttons on Mobile Phone Screen) */}
        <div className="sm:hidden pb-2.5 pt-1 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              onChangeView('calculator');
              window.location.hash = `#/${currentCategory.slug}`;
            }}
            className={`flex-1 py-1.5 px-1.5 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1 ${
              activeView === 'calculator'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            <FileSpreadsheet className="w-3 h-3" />
            <span>Calculators</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onChangeView('invoice');
              window.location.hash = '#/invoice';
            }}
            className={`flex-1 py-1.5 px-1.5 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1 ${
              activeView === 'invoice'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            <Receipt className="w-3 h-3" />
            <span>Bill Maker</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onChangeView('khatabook');
              window.location.hash = '#/khata';
            }}
            className={`flex-1 py-1.5 px-1.5 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1 ${
              activeView === 'khatabook'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            <BookOpen className="w-3 h-3" />
            <span>Khata Book</span>
          </button>
        </div>
      </div>
    </header>
  );
};
