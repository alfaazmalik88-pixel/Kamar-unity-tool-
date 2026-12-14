import React, { useState } from 'react';
import { ExternalLink, Info, Code, Eye, Sparkles, Building2, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface AdSlotProps {
  type: 'top-banner' | 'side-rectangle' | 'in-feed';
  className?: string;
  categoryName?: string;
}

interface FinancialAdCampaign {
  sponsor: string;
  badge: string;
  headline: string;
  subtext: string;
  ctaText: string;
  targetUrl: string;
  accentColor: string;
  highlightText: string;
}

const CAMPAIGNS: Record<string, FinancialAdCampaign[]> = {
  'top-banner': [
    {
      sponsor: 'Zoho Books & GST Cloud',
      badge: 'Certified E-Invoicing',
      headline: 'Automate 100% of GST & E-Way Bills in 1 Click',
      subtext: 'Auto-reconcile GSTR-2B, generate IRN via direct GSTN API, and send instant WhatsApp invoices.',
      ctaText: 'Claim 30-Day Free Access',
      targetUrl: 'https://www.zoho.com/books/',
      accentColor: 'from-blue-600 to-indigo-700',
      highlightText: 'Rated #1 by 250,000+ Indian MSMEs',
    },
    {
      sponsor: 'HDFC BizPower Business',
      badge: 'Zero Balance Current A/C',
      headline: 'Open Digital Current Account with Instant Pre-Approved OD',
      subtext: 'Overdraft limit up to ₹50 Lakhs with seamless GST portal direct bank integration.',
      ctaText: 'Open Account Online',
      targetUrl: 'https://www.hdfcbank.com/',
      accentColor: 'from-blue-700 to-sky-800',
      highlightText: 'Instant Virtual Debit Card & POS',
    },
  ],
  'side-rectangle': [
    {
      sponsor: 'ClearTax GST Pro Suite',
      badge: 'High-CPC Financial Partner',
      headline: 'Match 100% ITC with AI-Powered GSTR-2B Reconciliation',
      subtext: 'Save up to 4% on blocked tax credits and avoid costly department notices.',
      ctaText: 'Start Free Trial',
      targetUrl: 'https://cleartax.in/',
      accentColor: 'from-emerald-600 to-teal-700',
      highlightText: 'Avoid ₹25,000+ Penalty Risk',
    },
    {
      sponsor: 'Bajaj Finserv MSME Loans',
      badge: 'Fast Working Capital',
      headline: 'Unsecured Business Loan up to ₹45 Lakhs in 24 Hours',
      subtext: 'Minimal documentation for GST registered business owners. Flexi EMI options.',
      ctaText: 'Check Eligibility',
      targetUrl: 'https://www.bajajfinserv.in/',
      accentColor: 'from-amber-600 to-orange-700',
      highlightText: 'Interest rates from 9.75% p.a.',
    },
  ],
  'in-feed': [
    {
      sponsor: 'RazorpayX Business Banking',
      badge: 'Automated Tax Payouts',
      headline: 'Schedule Vendor Payments, TDS & Advance GST in 1 Dashboard',
      subtext: 'Connect current accounts, automate bulk NEFT/RTGS payouts, and never miss tax filing deadlines.',
      ctaText: 'Explore RazorpayX',
      targetUrl: 'https://razorpay.com/x/',
      accentColor: 'from-cyan-600 to-blue-700',
      highlightText: 'Zero manual reconciliation',
    },
    {
      sponsor: 'TallyPrime on AWS Cloud',
      badge: 'Authorized Tally Partner',
      headline: 'Access Tally 24/7 Anywhere on Mac, Windows & iPad',
      subtext: 'Multi-branch GST accounting, automated backups, and banking reconciliation on secure cloud.',
      ctaText: 'Get 7-Day Demo',
      targetUrl: 'https://tallysolutions.com/',
      accentColor: 'from-purple-600 to-indigo-800',
      highlightText: 'No local server hardware needed',
    },
  ],
};

export const AdSlot: React.FC<AdSlotProps> = ({ type, className = '', categoryName }) => {
  const [showCodeSnippet, setShowCodeSnippet] = useState(false);
  const [activeAdIndex, setActiveAdIndex] = useState(0);

  const campaigns = CAMPAIGNS[type] || CAMPAIGNS['top-banner'];
  const ad = campaigns[activeAdIndex % campaigns.length];

  const handleNextAd = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveAdIndex(prev => prev + 1);
  };

  const adSlotId = type === 'top-banner' ? '1092837465' : type === 'side-rectangle' ? '9283746510' : '4738291056';

  return (
    <aside
      aria-label={`Advertisement: ${ad.sponsor}`}
      className={`relative rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-2 sm:p-3 transition-all hover:border-slate-400 ${className}`}
    >
      {/* AdSense Top Micro Header */}
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 px-1 mb-1.5 select-none">
        <div className="flex items-center gap-1.5">
          <span className="uppercase tracking-wider text-[10px] font-semibold text-slate-500 bg-slate-200/70 px-1.5 py-0.5 rounded">
            Ad
          </span>
          <span className="hidden sm:inline">Sponsored Financial Offer</span>
          {categoryName && (
            <span className="hidden md:inline text-slate-400">• Related to {categoryName}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCodeSnippet(!showCodeSnippet)}
            title="Inspect Google AdSense code embed snippet"
            className="flex items-center gap-1 text-[10px] text-slate-500 hover:text-emerald-700 bg-white border border-slate-200 rounded px-1.5 py-0.5 transition"
          >
            {showCodeSnippet ? <Eye className="w-2.5 h-2.5" /> : <Code className="w-2.5 h-2.5" />}
            <span>{showCodeSnippet ? 'Preview Ad' : 'AdSense Tag'}</span>
          </button>
          <button
            type="button"
            onClick={handleNextAd}
            title="Rotate advertiser campaign"
            className="text-[10px] text-slate-400 hover:text-slate-600 underline"
          >
            Rotate Ad
          </button>
          <a
            href="https://support.google.com/adsense/answer/163837"
            target="_blank"
            rel="noopener noreferrer"
            title="About Google Ads"
            className="text-slate-400 hover:text-slate-600"
          >
            <Info className="w-3 h-3" />
          </a>
        </div>
      </div>

      {showCodeSnippet ? (
        /* AdSense Code View for Webmasters */
        <div className="bg-slate-900 text-slate-200 p-3 rounded-lg font-mono text-[11px] overflow-x-auto select-all">
          <div className="text-emerald-400 font-semibold mb-1">// Google AdSense / AdX Production Tag</div>
          <code>
            {`<!-- Google AdSense - GSTCalc pSEO Unit: ${type} -->
<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="${adSlotId}"
     data-ad-format="${type === 'side-rectangle' ? 'rectangle' : 'auto'}"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>`}
          </code>
        </div>
      ) : (
        /* Realistic Contextual High-CPC Financial Ad */
        <div>
          {type === 'top-banner' && (
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-3 text-white shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-3 min-h-[78px]">
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex w-10 h-10 rounded-lg bg-white/10 items-center justify-center shrink-0 border border-white/10">
                  <Building2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-400">{ad.sponsor}</span>
                    <span className="text-[10px] bg-white/15 px-1.5 py-0.2 rounded text-slate-200">
                      {ad.badge}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug">
                    {ad.headline}
                  </h4>
                  <p className="text-xs text-slate-300 hidden sm:block max-w-xl truncate">
                    {ad.subtext}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                <span className="text-[11px] font-medium text-emerald-300 hidden lg:inline bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                  {ad.highlightText}
                </span>
                <a
                  href={ad.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-lg transition shadow-sm hover:shadow"
                >
                  <span>{ad.ctaText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {type === 'side-rectangle' && (
            <div className="rounded-lg bg-gradient-to-b from-slate-900 to-slate-800 p-4 text-white shadow-sm flex flex-col justify-between min-h-[240px]">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-400">{ad.sponsor}</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">
                    {ad.badge}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white leading-tight mb-2">
                  {ad.headline}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {ad.subtext}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/10 p-2 rounded border border-amber-500/20 mb-3">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{ad.highlightText}</span>
                </div>
              </div>

              <a
                href={ad.targetUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-3 py-2.5 rounded-lg transition shadow-sm text-center"
              >
                <span>{ad.ctaText}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {type === 'in-feed' && (
            <div className="rounded-lg bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-3.5 text-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0 border border-indigo-400/20">
                  <ShieldCheck className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-400">{ad.sponsor}</span>
                    <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-300">
                      {ad.badge}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white">
                    {ad.headline}
                  </h4>
                  <p className="text-xs text-slate-300 hidden md:block">
                    {ad.subtext}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <span className="text-xs text-emerald-400 hidden lg:inline">
                  {ad.highlightText}
                </span>
                <a
                  href={ad.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1.5 bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs px-3.5 py-2 rounded-lg transition shadow-sm"
                >
                  <span>{ad.ctaText}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
