import React, { useState } from 'react';
import type { HSNCodeItem } from '../types/gst';
import { Search, Copy, Check, Hash, Info, ExternalLink } from 'lucide-react';

interface HSNTableProps {
  hsnList: HSNCodeItem[];
  categoryTitle: string;
  onSelectRate?: (rate: number, code: string) => void;
}

export const HSNTable: React.FC<HSNTableProps> = ({
  hsnList,
  categoryTitle,
  onSelectRate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredList = hsnList.filter(
    item =>
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <section aria-labelledby="hsn-table-heading" className="bg-white rounded-2xl p-4 sm:p-7 border border-slate-200/90 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-5 pb-3 sm:pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md w-fit mb-1.5">
            <Hash className="w-3.5 h-3.5" />
            <span>Official Tariff Classification</span>
          </div>
          <h3 id="hsn-table-heading" className="text-lg font-bold text-slate-900">
            HSN / SAC Codes for {categoryTitle.replace('GST Calculator for ', '')}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Mandatory codes for tax invoices, e-way bills, and GSTR-1 filings.
          </p>
        </div>

        {/* Local Search inside HSN codes */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search code or item..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 text-xs uppercase tracking-wider font-bold">
              <th className="py-3 px-3 sm:px-4 rounded-l-lg">HSN / SAC Code</th>
              <th className="py-3 px-3 sm:px-4">Goods / Services Description</th>
              <th className="py-3 px-3 sm:px-4 text-center">Standard GST</th>
              <th className="py-3 px-3 sm:px-4 rounded-r-lg text-right">Quick Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredList.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-xs text-slate-400">
                  No HSN codes matching &ldquo;{searchTerm}&rdquo; found in this category.
                </td>
              </tr>
            ) : (
              filteredList.map((item, idx) => (
                <tr key={`${item.code}-${idx}`} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-3 sm:px-4 font-mono-numbers font-bold text-indigo-700 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="bg-indigo-50 border border-indigo-200/60 px-2 py-0.5 rounded text-xs">
                        {item.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(item.code)}
                        title="Copy HSN code"
                        className="text-slate-400 hover:text-slate-600 p-1"
                      >
                        {copiedCode === item.code ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 sm:px-4 text-slate-700 max-w-md leading-relaxed text-xs sm:text-sm">
                    {item.description}
                  </td>
                  <td className="py-3.5 px-3 sm:px-4 text-center whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">
                      {item.rate}%
                    </span>
                  </td>
                  <td className="py-3.5 px-3 sm:px-4 text-right whitespace-nowrap">
                    {onSelectRate && (
                      <button
                        type="button"
                        onClick={() => onSelectRate(item.rate, item.code)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-md transition"
                      >
                        <span>Apply Rate</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 gap-2">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>Rates sourced from official CBIC GST Tariff Schedule 2024–2026.</span>
        </div>
        <span className="text-[11px] text-slate-500">
          Turnover &gt; ₹5 Cr requires 6-digit HSN on B2B invoices.
        </span>
      </div>
    </section>
  );
};
