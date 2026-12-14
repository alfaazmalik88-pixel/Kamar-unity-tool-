import React from 'react';
import { X, ShieldCheck, FileText, RefreshCw, Truck, Mail, Phone, MapPin, Clock, Globe } from 'lucide-react';

export type LegalModalType = 'privacy' | 'terms' | 'refund' | 'shipping' | 'contact' | null;

interface LegalModalsProps {
  activeModal: LegalModalType;
  onClose: () => void;
}

export default function LegalModals({ activeModal, onClose }: LegalModalsProps) {
  if (!activeModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm no-print">
      <div className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl text-slate-700 overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5">
            {activeModal === 'privacy' && <ShieldCheck className="w-5 h-5 text-[#673DE6]" />}
            {activeModal === 'terms' && <FileText className="w-5 h-5 text-[#673DE6]" />}
            {activeModal === 'refund' && <RefreshCw className="w-5 h-5 text-[#673DE6]" />}
            {activeModal === 'shipping' && <Truck className="w-5 h-5 text-[#673DE6]" />}
            {activeModal === 'contact' && <Mail className="w-5 h-5 text-[#673DE6]" />}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 capitalize leading-tight">
                {activeModal === 'privacy' && 'Privacy Policy & Cookie Disclosure'}
                {activeModal === 'terms' && 'Terms and Conditions'}
                {activeModal === 'refund' && 'Cancellation & Refund Policy'}
                {activeModal === 'shipping' && 'Shipping & Delivery Policy'}
                {activeModal === 'contact' && 'Contact & Customer Support'}
              </h2>
              <span className="text-[11px] font-mono text-[#673DE6] font-semibold">
                Official Portal: https://viralclipai.in
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 text-sm text-slate-600 space-y-4 leading-relaxed">
          {activeModal === 'privacy' && (
            <>
              <p className="text-xs text-slate-400">Official Domain: viralclipai.in · Last Updated: November 2026</p>
              <h3 className="font-bold text-slate-900 text-base">1. 100% Client-Side Processing</h3>
              <p>
                <strong>FastUtility</strong> is committed to strict user data privacy. All photo resizing, signature processing, date-of-photo stamping, QR code generation, and cash memo calculations run <strong>100% locally within your web browser</strong> using HTML5 Canvas and Web APIs. Your uploaded photographs, signatures, and confidential documents are <strong>never transmitted or stored on any remote server</strong>.
              </p>

              <h3 className="font-bold text-slate-900 text-base">2. Google AdSense &amp; Third-Party Cookies</h3>
              <p>
                We use Google AdSense and analytics services on <strong>viralclipai.in</strong> to serve contextual advertisements. Google uses cookies to serve ads based on prior visits to our website. You may opt out of personalized advertising by visiting Google Ads Settings (<span className="text-[#673DE6] underline">adssettings.google.com</span>).
              </p>

              <h3 className="font-bold text-slate-900 text-base">3. LocalStorage Usage</h3>
              <p>
                We use browser <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-[#673DE6] font-mono">localStorage</code> exclusively on your device to remember form inputs (such as shop details for cash memos, candidate names, or target KB settings) across page refreshes. You can clear this anytime using your browser settings.
              </p>

              <h3 className="font-bold text-slate-900 text-base">4. Compliance with DPDP Act 2023</h3>
              <p>
                FastUtility adheres to the Digital Personal Data Protection Act (DPDP) 2023 of India and standard global data protection practices.
              </p>
            </>
          )}

          {activeModal === 'terms' && (
            <>
              <p className="text-xs text-slate-400">Official Domain: viralclipai.in · Last Updated: November 2026</p>
              <h3 className="font-bold text-slate-900 text-base">1. Acceptance of Terms</h3>
              <p>
                By accessing and utilizing <strong>FastUtility (https://viralclipai.in)</strong>, you agree to comply with these Terms and Conditions. The utilities provided (Resizer, DOP Photo Maker, QR Code Generator, Cash Memo Maker, Age Calculator, Photo PDF, CV Maker, GST Bill, and Marriage Biodata) are digital helper tools designed to assist users in preparing documents for personal and commercial usage.
              </p>

              <h3 className="font-bold text-slate-900 text-base">2. User Responsibility &amp; Accuracy</h3>
              <p>
                Users are solely responsible for ensuring that the entered details, candidate names, examination guidelines, and photo dimensions meet the specific instructions issued by relevant examination authorities (e.g., SSC, UPSC, IBPS, NTA, State PSC).
              </p>

              <h3 className="font-bold text-slate-900 text-base">3. Intellectual Property &amp; License</h3>
              <p>
                All software components, interactive canvas algorithms, and portal branding are the proprietary property of <strong>FastUtility</strong>. Generated receipts, resumes, biodata, and formatted photographs are owned entirely by the end user for lawful personal or business use.
              </p>
            </>
          )}

          {activeModal === 'refund' && (
            <>
              <p className="text-xs text-slate-400">Official Domain: viralclipai.in · Last Updated: November 2026</p>
              <h3 className="font-bold text-slate-900 text-base">1. Digital Products &amp; Instant Access</h3>
              <p>
                <strong>FastUtility</strong> offers both 100% free utility tools as well as optional micro-transactions (₹19 / ₹49) for unlocking watermark-free high-definition exports and premium template bundles. Because digital products and downloads are rendered immediately on the client browser upon payment confirmation, standard cancellations prior to delivery do not apply.
              </p>

              <h3 className="font-bold text-slate-900 text-base">2. Refund Eligibility</h3>
              <p>
                We guarantee a hassle-free full refund in the following circumstances:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                <li>Double or duplicate debit caused by network latency during UPI or card transactions.</li>
                <li>Technical failure where the payment was confirmed by Razorpay, but the clean PDF or unlocked file failed to generate.</li>
              </ul>

              <h3 className="font-bold text-slate-900 text-base">3. Refund Processing Timelines</h3>
              <p>
                Eligible refund requests sent to <span className="text-[#673DE6] font-semibold">kamarpathan0786@gmail.com</span> with the payment reference ID are investigated and processed within <strong>24 to 48 banking hours</strong> back to the original payment source (UPI VPA / Bank Account).
              </p>
            </>
          )}

          {activeModal === 'shipping' && (
            <>
              <p className="text-xs text-slate-400">Official Domain: viralclipai.in · Last Updated: November 2026</p>
              <h3 className="font-bold text-slate-900 text-base">1. 100% Electronic &amp; Digital Delivery</h3>
              <p>
                <strong>FastUtility</strong> provides exclusively web-based digital utility software, downloadable image files (JPG, PNG, SVG), and electronic PDF documents.
              </p>

              <h3 className="font-bold text-slate-900 text-base">2. Instant Delivery Timeline</h3>
              <p>
                All outputs—including resized passport photos, exam photos with Name &amp; Date, QR codes, Cash Memos, CVs, GST Invoices, and Marriage Biodata—are generated on-the-fly and delivered <strong>instantly via direct browser download</strong> without any waiting period.
              </p>

              <h3 className="font-bold text-slate-900 text-base">3. No Physical Shipping Required</h3>
              <p>
                No physical products are dispatched or mailed to any postal address. Hence, shipping charges are ₹0 (Nil).
              </p>
            </>
          )}

          {activeModal === 'contact' && (
            <>
              <p className="text-xs text-slate-400">Official Merchant &amp; Support Directory — FastUtility</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#673DE6] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">Official Website</h4>
                    <p className="text-[#673DE6] font-semibold text-sm mt-0.5">https://viralclipai.in</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">All 10 Online Utilities &amp; 50 Guides</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#673DE6] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">Email Support</h4>
                    <p className="text-[#673DE6] font-semibold text-sm mt-0.5">kamarpathan0786@gmail.com</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Queries answered within 2 hours</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Phone className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">Toll-Free Helpline</h4>
                    <p className="text-slate-900 font-semibold text-sm mt-0.5">+91 1800 200 4889</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Mon–Sat, 9:30 AM – 6:30 PM IST</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#673DE6] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">Grievance Officer</h4>
                    <p className="text-xs text-slate-700 mt-0.5 font-medium">
                      kamarpathan0786@gmail.com
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">DPDP Act Compliance Desk</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 sm:col-span-2">
                  <MapPin className="w-5 h-5 text-[#673DE6] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">Registered Office Address</h4>
                    <p className="text-slate-900 text-sm mt-0.5 font-semibold">
                      FastUtility Digital Services (viralclipai.in)
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Suite B-402, Cyber Tower 1, Sector 62, Electronic City, Noida, Uttar Pradesh – 201309, India
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            type="button"
            className="px-5 py-2 rounded-lg bg-[#673DE6] hover:bg-[#562FD4] text-white font-semibold text-xs transition-colors cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}
