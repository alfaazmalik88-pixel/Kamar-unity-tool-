import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Users,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/blogs';
import {
  buildPlainShareSummary,
  buildWhatsAppShareUrl,
  convertHectareForState,
  formatHectare,
  formatNumber,
  OFFICIAL_BHULEKH_PORTALS,
  SHARE_PRESETS,
  SharePresetKey,
  StateLandProfile,
} from '../data/landUnits';
import WhatsAppShareButton from '../../components/common/WhatsAppShareButton';
import { LandFaqSection } from './LandFaqSection';

interface KhatauniCalculatorProps {
  stateProfile: StateLandProfile;
  onOpenBlog: (postId: string) => void;
}

const SAMPLE_HECTARES = ['0.1000', '0.2530', '0.5000', '1.0000'] as const;

type CustomShareMode = 'fraction' | 'owners';

export function KhatauniCalculator({ stateProfile, onOpenBlog }: KhatauniCalculatorProps) {
  const khatauniBlogs = useMemo(
    () => BLOG_POSTS.filter((p) => p.category === 'khatauni'),
    []
  );
  const [hectareInput, setHectareInput] = useState<string>('0.2530');
  const [sharePreset, setSharePreset] = useState<SharePresetKey>('1/2');
  const [customMode, setCustomMode] = useState<CustomShareMode>('fraction');
  const [customNumerator, setCustomNumerator] = useState<string>('2');
  const [customDenominator, setCustomDenominator] = useState<string>('5');
  const [ownerCount, setOwnerCount] = useState<string>('4');
  const [copied, setCopied] = useState(false);

  const parsedHectare = useMemo(() => {
    const cleaned = hectareInput.trim();
    if (!cleaned) return 0;
    const val = Number.parseFloat(cleaned);
    return Number.isFinite(val) && val >= 0 ? val : 0;
  }, [hectareInput]);

  const totalResult = useMemo(
    () => convertHectareForState(parsedHectare, stateProfile),
    [parsedHectare, stateProfile]
  );

  const { shareRatio, shareLabel, isValidShare } = useMemo(() => {
    if (sharePreset !== 'custom') {
      const found = SHARE_PRESETS.find((p) => p.key === sharePreset) ?? SHARE_PRESETS[0];
      return {
        shareRatio: found.numerator / found.denominator,
        shareLabel: found.label,
        isValidShare: true,
      };
    }

    if (customMode === 'owners') {
      const owners = Number.parseFloat(ownerCount);
      if (!Number.isFinite(owners) || owners <= 0) {
        return {
          shareRatio: 0,
          shareLabel: 'Custom (Enter valid owners)',
          isValidShare: false,
        };
      }
      const roundedDisplay = Number.isInteger(owners) ? String(owners) : owners.toFixed(2);
      return {
        shareRatio: 1 / owners,
        shareLabel: `1/${roundedDisplay} (${roundedDisplay} Owners)`,
        isValidShare: true,
      };
    }

    const num = Number.parseFloat(customNumerator);
    const den = Number.parseFloat(customDenominator);
    if (!Number.isFinite(num) || !Number.isFinite(den) || num < 0 || den <= 0) {
      return {
        shareRatio: 0,
        shareLabel: 'Custom Fraction',
        isValidShare: false,
      };
    }

    return {
      shareRatio: num / den,
      shareLabel: `${customNumerator || 0}/${customDenominator || 1}`,
      isValidShare: true,
    };
  }, [sharePreset, customMode, customNumerator, customDenominator, ownerCount]);

  const shareHectare = useMemo(
    () => (isValidShare ? parsedHectare * shareRatio : 0),
    [parsedHectare, shareRatio, isValidShare]
  );

  const shareResult = useMemo(
    () => convertHectareForState(shareHectare, stateProfile),
    [shareHectare, stateProfile]
  );

  const whatsappHref = useMemo(
    () =>
      buildWhatsAppShareUrl({
        stateName: stateProfile.name,
        totalHectare: parsedHectare,
        shareLabel,
        shareResult,
      }),
    [stateProfile.name, parsedHectare, shareLabel, shareResult]
  );

  const handleHectareChange = (raw: string) => {
    // Allow digits and a single decimal point, up to 4+ decimals cleanly
    if (raw === '' || /^\d*\.?\d{0,6}$/.test(raw)) {
      setHectareInput(raw);
    }
  };

  const handleCopySummary = async () => {
    const text = buildPlainShareSummary({
      stateName: stateProfile.name,
      totalHectare: parsedHectare,
      shareLabel,
      shareResult,
    });

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const resultMetrics = [
    {
      label: 'Bigha (Pucca)',
      value: formatNumber(totalResult.bighaPucca, 4),
      unit: 'Bigha',
      highlight: true,
    },
    ...(totalResult.bighaKaccha !== null
      ? [
          {
            label: 'Bigha (Kaccha)',
            value: formatNumber(totalResult.bighaKaccha, 4),
            unit: 'Bigha (K)',
            highlight: false,
          },
        ]
      : []),
    {
      label: stateProfile.subUnitLabel,
      value: formatNumber(totalResult.subUnit, 3),
      unit: stateProfile.subUnitShort,
      highlight: false,
    },
    {
      label: 'Square Yard / Gaj',
      value: formatNumber(totalResult.sqYard, 2),
      unit: 'Sq Yd',
      highlight: false,
    },
    {
      label: 'Square Feet',
      value: formatNumber(totalResult.sqFt, 2),
      unit: 'Sq Ft',
      highlight: false,
    },
    {
      label: 'Acre',
      value: formatNumber(totalResult.acre, 4),
      unit: 'Acre',
      highlight: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main 2-Column Calculator Grid on Desktop, Stacked on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Khatauni Raqba Input + Hissa Selector */}
        <section
          aria-labelledby="khatauni-raqba-heading"
          className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-6"
        >
          <div className="space-y-1">
            <h2
              id="khatauni-raqba-heading"
              className="text-lg sm:text-xl font-semibold text-slate-900 tracking-tight"
            >
              Khatauni Hectare to Local Units
            </h2>
            <p className="text-sm text-slate-600">
              Enter the 4-decimal Raqba from your Khatauni record for{' '}
              <span className="font-medium text-slate-800">{stateProfile.name}</span>.
            </p>
          </div>

          {/* Hectare Input */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="khatauni-hectare-input"
                className="text-sm font-medium text-slate-800"
              >
                Khatauni Hectare (Raqba)
              </label>
              {hectareInput !== '' && (
                <button
                  type="button"
                  onClick={() => setHectareInput('')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 min-h-[32px] px-2 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear
                </button>
              )}
            </div>

            <div className="relative">
              <input
                id="khatauni-hectare-input"
                type="text"
                inputMode="decimal"
                value={hectareInput}
                onChange={(e) => handleHectareChange(e.target.value)}
                placeholder="0.2530"
                aria-describedby="raqba-precision-hint"
                className="w-full h-14 pl-4 pr-20 text-2xl font-mono font-semibold tabular-nums text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 transition-colors"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500">
                Hectare
              </span>
            </div>

            <p id="raqba-precision-hint" className="text-xs text-slate-500">
              Supports 4-decimal Khatauni values like 0.1260, 0.2530, or 1.4120
            </p>

            {/* Quick Sample Buttons */}
            <div className="pt-1">
              <span className="block text-xs font-medium text-slate-500 mb-2">
                Quick samples (Hectare)
              </span>
              <div className="grid grid-cols-4 gap-2">
                {SAMPLE_HECTARES.map((sample) => {
                  const isActive = hectareInput === sample;
                  return (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => setHectareInput(sample)}
                      className={`min-h-[44px] px-2.5 py-2 rounded-xl font-mono text-sm font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                        isActive
                          ? 'bg-emerald-800 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                      }`}
                    >
                      {sample}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Hissa / Batwara Controls */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 tracking-tight">
                Hissa / Batwara (Share) Calculator
              </h3>
              <p className="text-sm text-slate-600">
                Select an owner’s share fraction from the total Khatauni Raqba.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SHARE_PRESETS.map((preset) => {
                const isSelected = sharePreset === preset.key;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => setSharePreset(preset.key)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                      isSelected
                        ? 'bg-emerald-800 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Custom Share Inputs */}
            {sharePreset === 'custom' && (
              <div className="bg-slate-50 rounded-xl p-4 space-y-3.5">
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setCustomMode('fraction')}
                    className={`flex-1 min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      customMode === 'fraction'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Custom Fraction (e.g. 2/5)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomMode('owners')}
                    className={`flex-1 min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 ${
                      customMode === 'owners'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    Number of Owners
                  </button>
                </div>

                {customMode === 'fraction' ? (
                  <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="share-numerator"
                        className="block text-xs font-medium text-slate-600"
                      >
                        Share Part (Hissa)
                      </label>
                      <input
                        id="share-numerator"
                        type="number"
                        min="0"
                        step="1"
                        inputMode="decimal"
                        value={customNumerator}
                        onChange={(e) => setCustomNumerator(e.target.value)}
                        className="w-full h-11 px-3 font-mono text-base font-medium tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                      />
                    </div>
                    <span className="pb-2.5 text-lg font-mono text-slate-400" aria-hidden="true">
                      /
                    </span>
                    <div className="space-y-1">
                      <label
                        htmlFor="share-denominator"
                        className="block text-xs font-medium text-slate-600"
                      >
                        Total Parts (Kul)
                      </label>
                      <input
                        id="share-denominator"
                        type="number"
                        min="1"
                        step="1"
                        inputMode="decimal"
                        value={customDenominator}
                        onChange={(e) => setCustomDenominator(e.target.value)}
                        className="w-full h-11 px-3 font-mono text-base font-medium tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="total-owners-input"
                      className="block text-xs font-medium text-slate-600"
                    >
                      Total Number of Equal Co-Owners (Khatedars)
                    </label>
                    <input
                      id="total-owners-input"
                      type="number"
                      min="1"
                      step="1"
                      inputMode="numeric"
                      value={ownerCount}
                      onChange={(e) => setOwnerCount(e.target.value)}
                      placeholder="e.g. 6"
                      className="w-full h-11 px-3 font-mono text-base font-medium tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                )}

                {!isValidShare && (
                  <p className="text-xs font-medium text-red-700">
                    Enter a valid positive denominator or number of owners greater than 0.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right Column: Instant Conversion & Share Output */}
        <div className="lg:col-span-6 space-y-6">
          {/* Total Khatauni Conversion Results */}
          <section
            aria-labelledby="converted-units-heading"
            className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="converted-units-heading"
                className="text-lg font-semibold text-slate-900 tracking-tight"
              >
                Total Area in {stateProfile.name}
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {formatHectare(parsedHectare)} Ha · {formatNumber(totalResult.sqMeter, 1)} Sq m
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {resultMetrics.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl p-3.5 ${
                    item.highlight
                      ? 'bg-emerald-50/90 text-emerald-950'
                      : 'bg-slate-50 text-slate-900'
                  }`}
                >
                  <div className="text-xs font-medium text-slate-600 truncate">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xl sm:text-2xl font-mono font-semibold tabular-nums tracking-tight">
                    {item.value}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{item.unit}</div>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 pt-1">{stateProfile.referenceNote}</p>
          </section>

          {/* Owner's Share Breakdown & WhatsApp Share */}
          <section
            aria-labelledby="owner-share-heading"
            className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                id="owner-share-heading"
                className="text-lg font-semibold text-slate-900 tracking-tight"
              >
                Single Person’s Share ({shareLabel})
              </h3>
              <span className="text-xs font-medium text-emerald-800">
                {isValidShare ? `${formatNumber(shareRatio * 100, 2)}% of total` : 'Invalid share'}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-sm text-slate-600">Hectare (Khatauni)</span>
                <span className="text-base font-mono font-semibold tabular-nums text-emerald-900">
                  {formatHectare(shareResult.hectare)} Ha
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-sm text-slate-600">Bigha (Pucca)</span>
                <span className="text-base font-mono font-semibold tabular-nums text-slate-900">
                  {formatNumber(shareResult.bighaPucca, 4)} Bigha
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-sm text-slate-600">{shareResult.subUnitLabel}</span>
                <span className="text-base font-mono font-semibold tabular-nums text-slate-900">
                  {formatNumber(shareResult.subUnit, 3)} {stateProfile.subUnitShort}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-sm text-slate-600">Gaj (Square Yard)</span>
                <span className="text-base font-mono font-semibold tabular-nums text-slate-900">
                  {formatNumber(shareResult.sqYard, 2)} Gaj
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-sm text-slate-600">Square Feet</span>
                <span className="text-base font-mono font-semibold tabular-nums text-slate-900">
                  {formatNumber(shareResult.sqFt, 2)} Sq Ft
                </span>
              </div>
            </div>

            {/* Share Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Share Result on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Copy Summary
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Section 3: Official Bhulekh Portals */}
      <section
        aria-labelledby="bhulekh-portals-heading"
        className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="bhulekh-portals-heading"
            className="text-lg font-semibold text-slate-900 tracking-tight"
          >
            Official Bhulekh Portals (Khatauni Kaise Dekhein)
          </h2>
          <p className="text-sm text-slate-600">
            Yeh tool sirf calculation ke liye hai; official Khatauni ke liye sarkari Bhulekh portal use karein.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {OFFICIAL_BHULEKH_PORTALS.map((portal) => (
            <a
              key={portal.url}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[56px] p-3.5 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/70 hover:border-emerald-300 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 group-hover:text-emerald-900 truncate">
                  {portal.title}
                </div>
                <div className="text-xs text-slate-500 truncate mt-0.5">
                  {portal.domain}
                </div>
              </div>
              <ExternalLink
                className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 shrink-0 transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      {/* 5 Hinglish Blog Pages for Khatauni Calculator */}
      <section
        aria-labelledby="khatauni-blogs-heading"
        className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="khatauni-blogs-heading"
            className="text-lg font-semibold text-slate-900 tracking-tight"
          >
            Khatauni &amp; Hissa Hinglish Guides (5 Blogs)
          </h2>
          <p className="text-sm text-slate-600">
            4-decimal Hectare Raqba, Hissa Batwara aur Bhulekh online dekhne ke 5 asaan guides.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {khatauniBlogs.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onOpenBlog(post.id)}
              className="w-full py-3.5 first:pt-1 last:pb-1 text-left flex items-center justify-between gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-lg"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="text-xs font-medium text-slate-500">
                  <span className="font-mono tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <div className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {post.title}
                </div>
              </div>
              <ArrowRight
                className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 shrink-0 transition-colors"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      <LandFaqSection category="khatauni" />

      <WhatsAppShareButton variant="banner" />
    </div>
  );
}
