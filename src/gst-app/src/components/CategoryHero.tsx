import React from 'react';
import type { GSTCategory } from '../types/gst';
import { gstCategories } from '../data/gstCategories';
import { ChevronRight, Home, Calculator, Sparkles, SlidersHorizontal } from 'lucide-react';

interface CategoryHeroProps {
  category: GSTCategory;
  onSelectCategory: (slug: string) => void;
  onOpenSearch: () => void;
}

export const CategoryHero: React.FC<CategoryHeroProps> = ({
  category,
  onSelectCategory,
  onOpenSearch,
}) => {
  return (
    <header className="mb-4 sm:mb-6">
      {/* Breadcrumbs for SEO and navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-2.5 flex-wrap">
        <a
          href="#/"
          onClick={e => {
            e.preventDefault();
            onSelectCategory('gold-jewellery');
          }}
          className="hover:text-emerald-600 flex items-center gap-1 transition"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </a>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="text-slate-600">Calculators</span>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded truncate max-w-[150px] sm:max-w-none">
          {category.categoryGroup}
        </span>
      </nav>

      {/* Main H1 & Meta Details */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-slate-900 text-white">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              pSEO Micro-Tool
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              Default: {category.defaultGSTRate}% GST
            </span>
          </div>

          <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {category.title}
          </h1>

          <p className="text-xs sm:text-base text-slate-600 mt-1.5 leading-relaxed">
            {category.metaDescription}
          </p>
        </div>

        {/* Quick Category Selector Dropdown (Responsive width on mobile) */}
        <div className="w-full md:w-auto shrink-0 flex items-center gap-2 mt-2 md:mt-0">
          <div className="relative flex-1 md:w-64">
            <select
              value={category.slug}
              onChange={e => onSelectCategory(e.target.value)}
              aria-label="Switch GST Category"
              className="w-full appearance-none bg-white border border-slate-300 hover:border-slate-400 text-slate-800 text-xs font-bold py-2 sm:py-2.5 pl-3 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-xs cursor-pointer truncate"
            >
              <optgroup label="Select GST Category:">
                {gstCategories.map(cat => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.title.replace('GST Calculator for ', '')} ({cat.defaultGSTRate}%)
                  </option>
                ))}
              </optgroup>
            </select>
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="p-2 sm:p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition border border-slate-200 shrink-0"
            title="Search all categories and HSN codes"
          >
            <span className="sr-only">Search</span>
            <Calculator className="w-4 h-4 text-emerald-700" />
          </button>
        </div>
      </div>
    </header>
  );
};
