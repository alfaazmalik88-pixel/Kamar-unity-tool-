import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  FileText,
  RefreshCw,
  Info,
  Mail,
  Globe,
  Lock,
  Zap,
  CreditCard,
  Copy,
  Check,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { PageRoute } from '../App';

export type LegalPageRoute = 'about' | 'contact' | 'privacy' | 'terms' | 'refundPolicy';

interface LegalPagesProps {
  page: LegalPageRoute;
  onNavigate: (page: PageRoute) => void;
}

const SUPPORT_EMAIL = 'support@viralclipai.in';
const SECONDARY_SUPPORT_EMAIL = 'fastutility@zohomail.in';

const TRUST_NAV_LINKS: { id: LegalPageRoute; label: string; path: string }[] = [
  { id: 'about', label: 'About Us', path: '/about' },
  { id: 'contact', label: 'Contact Us', path: '/contact' },
  { id: 'privacy', label: 'Privacy Policy', path: '/privacy-policy' },
  { id: 'terms', label: 'Terms & Conditions', path: '/terms' },
  { id: 'refundPolicy', label: 'Refund & Cancellation Policy', path: '/refund-policy' },
];

export default function LegalPages({ page, onNavigate }: LegalPagesProps) {
  const [copiedEmailKey, setCopiedEmailKey] = useState<'primary' | 'secondary' | null>(null);

  const handleCopyEmail = async (email: string, key: 'primary' | 'secondary') => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmailKey(key);
      setTimeout(() => setCopiedEmailKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedEmailKey(key);
      setTimeout(() => setCopiedEmailKey((prev) => (prev === key ? null : prev)), 2000);
    }
  };

  const activeNav = TRUST_NAV_LINKS.find((l) => l.id === page) || TRUST_NAV_LINKS[0];

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-900 pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-2.5 shadow-2xs">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-sky-600" />
              <span>viralclipai.in</span>
            </button>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span className="text-slate-900 font-bold">{activeNav.label}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:text-sky-900 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Tools (17)</span>
          </button>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Trust Pages Quick Switcher */}
        <nav
          aria-label="Trust and Legal Pages"
          className="flex flex-wrap items-center gap-2"
        >
          {TRUST_NAV_LINKS.map((item) => {
            const isActive = item.id === page;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400 hover:text-sky-800'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Dedicated Page Card */}
        <article className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#0B192C] via-sky-600 to-orange-500" />

          <div className="p-6 sm:p-10 space-y-6 text-sm text-slate-700 leading-relaxed">
            {/* ==================== ABOUT US (/about) ==================== */}
            {page === 'about' && (
              <>
                <header className="space-y-2 pb-5 border-b border-slate-100">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700">
                    <Info className="w-4 h-4" />
                    <span>About FastUtility · viralclipai.in</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    About FastUtility (by ViralClipAI.in)
                  </h1>
                  <p className="text-sm text-slate-600">
                    A fast, privacy-first utility hub built for Indian students, job seekers, small shopkeepers, families, and content creators.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    Our Mission: Zero-Friction, Browser-Native Tools
                  </h2>
                  <p>
                    <strong>FastUtility</strong> (hosted at{' '}
                    <strong className="text-slate-900">https://viralclipai.in</strong>) brings together
                    17 essential everyday tools in one clean, fast-loading web application—without
                    forcing signups, app installations, or intrusive popups.
                  </p>
                  <p>
                    Whether you are compressing a passport photo to 20KB–50KB for SSC/UPSC exams,
                    creating a clean Shaadi Bio-Data PDF, building an ATS-ready Resume, printing a
                    GST Tax Invoice or Cash Memo, checking Instagram Reels safe zones, or styling a
                    BGMI &amp; Instagram bio name, every utility runs directly inside your browser.
                  </p>
                </section>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <Lock className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-extrabold text-slate-900 text-sm">100% Client-Side Privacy</h3>
                    <p className="text-xs text-slate-600">
                      Your photos, signatures, biodata, and invoices stay on your device and are never uploaded to our servers.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <Zap className="w-5 h-5 text-sky-600" />
                    <h3 className="font-extrabold text-slate-900 text-sm">Instant Preview &amp; Export</h3>
                    <p className="text-xs text-slate-600">
                      Live A4 PDF previews, instant HTML5 Canvas processing, and 1-tap downloads built for mobile and desktop.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <CreditCard className="w-5 h-5 text-orange-600" />
                    <h3 className="font-extrabold text-slate-900 text-sm">Transparent Micro-Pricing</h3>
                    <p className="text-xs text-slate-600">
                      Core exam, QR, cash memo, and creator tools are 100% free; optional Pro PDF exports use secure UPI/Card checkout via Razorpay.
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* ==================== CONTACT US (/contact) ==================== */}
            {page === 'contact' && (
              <>
                <header className="space-y-2 pb-5 border-b border-slate-100">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700">
                    <Mail className="w-4 h-4" />
                    <span>Customer Support · FastUtility (viralclipai.in)</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Contact Us
                  </h1>
                  <p className="text-sm text-slate-600">
                    Have a question about a tool, need help with a Razorpay PDF download, or want to report a bug? Reach our support desk directly.
                  </p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Primary Official Support Email */}
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>Official Support Email (Primary)</span>
                    </div>
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="block text-base sm:text-lg font-extrabold text-sky-700 hover:text-sky-900 break-all"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                    <p className="text-xs text-slate-600">
                      For Razorpay PDF downloads, billing &amp; technical support
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(SUPPORT_EMAIL, 'primary')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B192C] hover:bg-[#162B48] text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        {copiedEmailKey === 'primary' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Email Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                      <a
                        href={`mailto:${SUPPORT_EMAIL}?subject=FastUtility%20Support%20Request`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
                      >
                        <span>Send Email</span>
                      </a>
                    </div>
                  </div>

                  {/* Secondary Direct Desk Email */}
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>FastUtility Direct Desk (Secondary)</span>
                    </div>
                    <a
                      href={`mailto:${SECONDARY_SUPPORT_EMAIL}`}
                      className="block text-base sm:text-lg font-extrabold text-sky-700 hover:text-sky-900 break-all"
                    >
                      {SECONDARY_SUPPORT_EMAIL}
                    </a>
                    <p className="text-xs text-slate-600">
                      For general tool feedback, suggestions &amp; direct replies
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(SECONDARY_SUPPORT_EMAIL, 'secondary')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B192C] hover:bg-[#162B48] text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        {copiedEmailKey === 'secondary' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Email Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                      <a
                        href={`mailto:${SECONDARY_SUPPORT_EMAIL}?subject=FastUtility%20Feedback%20%26%20Inquiry`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
                      >
                        <span>Send Email</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span>Support Hours &amp; Portal Details</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    Monday – Saturday, 10:00 AM – 7:00 PM IST
                  </p>
                  <p className="text-xs text-slate-600">
                    Most support and Razorpay payment/refund emails receive a reply within 24 hours.
                  </p>
                  <p className="text-xs font-mono text-sky-700 font-semibold pt-1">
                    Website: https://viralclipai.in
                  </p>
                </div>

                <section className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 sm:p-5 space-y-1.5 text-xs sm:text-sm text-amber-950">
                  <h2 className="font-extrabold text-amber-900">
                    For Payment or PDF Download Help:
                  </h2>
                  <p>
                    Please include your <strong>Razorpay Payment ID / UPI Reference Number</strong>,
                    the tool name (Shaadi Bio-Data, Resume Builder, or GST Invoice), and the date of
                    transaction when emailing <strong>{SUPPORT_EMAIL}</strong> so we can resolve
                    your request quickly.
                  </p>
                </section>
              </>
            )}

            {/* ==================== PRIVACY POLICY (/privacy) ==================== */}
            {page === 'privacy' && (
              <>
                <header className="space-y-2 pb-5 border-b border-slate-100">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Privacy Policy · FastUtility (viralclipai.in)</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Privacy Policy
                  </h1>
                  <p className="text-xs text-slate-500">
                    Official Domain: https://viralclipai.in · Brand: FastUtility (by ViralClipAI) · Effective: 2026
                  </p>
                </header>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    1. 100% Client-Side Browser Processing
                  </h2>
                  <p>
                    At <strong>FastUtility (viralclipai.in)</strong>, your privacy comes first. All
                    17 tools—including Corporate Invoice Generator &amp; Work Tracker, GST Bill Maker &amp; Khata Book, Indian Land Area Converter,
                    Khatauni Calculator, Passport Photo &amp; Signature Resizer, Name &amp; Date on
                    Photo Maker, Shaadi Bio-Data Maker, CV/Resume Maker, Cash Memo Maker, UPI QR
                    Generator, Photo PDF Maker, and all Creator Tools—run{' '}
                    <strong>100% locally inside your web browser</strong> using HTML5 Canvas and
                    client-side JavaScript. Your uploaded photos, signatures, family biodata,
                    resumes, and business bills are <strong>never uploaded to or saved on our servers</strong>.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    2. Local Browser Storage (localStorage)
                  </h2>
                  <p>
                    Certain tools use your browser&apos;s built-in <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono text-sky-700">localStorage</code>{' '}
                    solely on your own device to preserve your draft inputs (such as shop header
                    details, GST ledger entries, or active preferences) if you refresh the page. You
                    can clear this data anytime through your browser settings.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    3. Payments &amp; Razorpay Checkout
                  </h2>
                  <p>
                    When you choose an optional paid PDF export (such as Pro Shaadi Bio-Data,
                    Executive Color Resume, or GST Tax Invoice), payment processing is handled
                    securely by <strong>Razorpay</strong> (UPI, Cards, NetBanking). FastUtility does
                    not collect or store your card numbers, CVV, UPI PIN, or banking credentials.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    4. Google AdSense, Third-Party Advertising &amp; Cookies
                  </h2>
                  <p>
                    <strong>FastUtility (https://viralclipai.in)</strong> uses{' '}
                    <strong>Google AdSense</strong> and approved third-party advertising partners
                    to keep our utility tools free. Third-party vendors, including Google, use
                    cookies (such as Google advertising and DoubleClick cookies) to serve ads based
                    on a user&apos;s prior visits to this website or other websites on the internet.
                  </p>
                  <p>
                    Google&apos;s use of advertising cookies enables it and its partners to serve
                    ads to our visitors based on their browsing activity. You may opt out of
                    personalized advertising at any time by visiting{' '}
                    <a
                      href="https://adssettings.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 underline font-semibold"
                    >
                      Google Ads Settings
                    </a>{' '}
                    or opt out of third-party vendor cookies for personalized advertising via{' '}
                    <a
                      href="https://www.aboutads.info/choices/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 underline font-semibold"
                    >
                      www.aboutads.info
                    </a>
                    . You can also manage or disable cookies directly in your browser settings.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    5. DPDP Act 2023 Compliance &amp; Privacy Contact
                  </h2>
                  <p>
                    FastUtility follows India&apos;s Digital Personal Data Protection (DPDP) Act
                    2023 principles of data minimization. For any privacy questions or data
                    inquiries, contact us at{' '}
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-sky-700 font-bold underline"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                    .
                  </p>
                </section>
              </>
            )}

            {/* ==================== TERMS & CONDITIONS (/terms) ==================== */}
            {page === 'terms' && (
              <>
                <header className="space-y-2 pb-5 border-b border-slate-100">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700">
                    <FileText className="w-4 h-4" />
                    <span>Terms &amp; Conditions · FastUtility (viralclipai.in)</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Terms &amp; Conditions
                  </h1>
                  <p className="text-xs text-slate-500">
                    Official Domain: https://viralclipai.in · Brand: FastUtility (by ViralClipAI) · Effective: 2026
                  </p>
                </header>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    1. Acceptance of Terms
                  </h2>
                  <p>
                    By accessing or using <strong>FastUtility</strong> at{' '}
                    <strong>https://viralclipai.in</strong>, you agree to be bound by these Terms
                    and Conditions. If you do not agree with any part of these terms, please
                    discontinue use of the website.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    2. Utility Tools &amp; User Verification Responsibility
                  </h2>
                  <p>
                    FastUtility provides browser-based document, image, tax calculation, and creator
                    formatting tools as productivity helpers. You are solely responsible for
                    reviewing and verifying all generated outputs—including Sarkari exam photo/KB
                    specifications (SSC, UPSC, IBPS, Railway, State PSC), GST tax rates/HSN codes,
                    resumes, and marriage biodata—before official submission or commercial use.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    3. Free Utilities &amp; Paid Pro Document Exports
                  </h2>
                  <p>
                    Most utilities on FastUtility are completely free. Certain premium document
                    layouts and watermark-free HD PDF exports (such as Pro Shaadi Bio-Data, Color
                    Resume themes, and GST Tax Invoices) require a one-time micro-payment processed
                    via Razorpay. All paid downloads are governed by our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('refundPolicy')}
                      className="text-sky-700 font-bold underline cursor-pointer"
                    >
                      Refund &amp; Cancellation Policy
                    </button>
                    .
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    4. Ownership of Your Documents
                  </h2>
                  <p>
                    You retain 100% ownership of all photos, text, invoices, CVs, and biodata PDFs
                    that you create using FastUtility. The site design, templates, and software code
                    remain the intellectual property of <strong>FastUtility</strong>.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    5. Limitation of Liability &amp; Contact
                  </h2>
                  <p>
                    FastUtility is provided on an &ldquo;as-is&rdquo; basis without warranties of
                    uninterrupted availability. For legal or support queries, email{' '}
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-sky-700 font-bold underline"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                    .
                  </p>
                </section>
              </>
            )}

            {/* ==================== REFUND & CANCELLATION POLICY (/refund-policy) ==================== */}
            {page === 'refundPolicy' && (
              <>
                <header className="space-y-2 pb-5 border-b border-slate-100">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">
                    <RefreshCw className="w-4 h-4" />
                    <span>Refund &amp; Cancellation Policy · FastUtility (viralclipai.in)</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Refund &amp; Cancellation Policy
                  </h1>
                  <p className="text-xs text-slate-500">
                    Official Domain: https://viralclipai.in · Payments via Razorpay · Effective: 2026
                  </p>
                </header>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    1. Instant Digital PDF Delivery (₹19 / ₹49 Razorpay Downloads)
                  </h2>
                  <p>
                    <strong>FastUtility (viralclipai.in)</strong> provides instant digital document
                    generation. Before making any payment, you can view a complete live preview of
                    your document (Shaadi Bio-Data, Resume/CV, or GST Tax Invoice) for free. When
                    you pay a one-time fee (such as <strong>₹19</strong> for Resume/GST Bill or{' '}
                    <strong>₹49</strong> for Shaadi Bio-Data via <strong>Razorpay UPI / Card Checkout</strong>), your
                    high-resolution, watermark-free PDF is unlocked and delivered{' '}
                    <strong>immediately inside your browser</strong>.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    2. Cancellation Policy
                  </h2>
                  <p>
                    Because paid PDF files are digital goods generated and delivered instantaneously
                    upon payment confirmation, order cancellations or change-of-mind refunds are not
                    possible once the unlocked PDF download has been delivered. No physical shipping
                    is involved (digital delivery fee is ₹0).
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    3. When You Are Eligible for a 100% Full Refund
                  </h2>
                  <p>
                    We gladly issue a <strong>100% full refund</strong> in any of the following
                    cases:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                    <li>
                      <strong>Duplicate / Double Charge:</strong> Your UPI account or card was
                      debited more than once for the same download due to a bank or network glitch.
                    </li>
                    <li>
                      <strong>Failed Delivery After Confirmed Payment:</strong> Your Razorpay
                      transaction succeeded, but a browser or technical error prevented the
                      unlocked PDF from downloading.
                    </li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    4. How to Request a Refund &amp; Processing Time
                  </h2>
                  <p>
                    Email us within <strong>7 days</strong> of the transaction at{' '}
                    <a
                      href={`mailto:${SUPPORT_EMAIL}?subject=Refund%20Request%20-%20FastUtility`}
                      className="text-sky-700 font-bold underline"
                    >
                      {SUPPORT_EMAIL}
                    </a>{' '}
                    with your <strong>Razorpay Payment ID</strong> or <strong>UPI Reference Number</strong>{' '}
                    and the tool name. Verified refunds are initiated within{' '}
                    <strong>24 to 48 hours</strong> and credited back to your original payment
                    source (UPI / Card / Bank Account) within 3–5 working days depending on your
                    bank.
                  </p>
                </section>
              </>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
