import { useMemo, useState } from 'react';
import { ArrowLeftRight, ArrowRight, RotateCcw } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogs';
import {
  AreaUnitId,
  formatNumber,
  getAreaUnitsForState,
  StateLandProfile,
} from '../data/landUnits';
import WhatsAppShareButton from '../../components/common/WhatsAppShareButton';
import { LandFaqSection } from './LandFaqSection';

interface AreaConverterProps {
  stateProfile: StateLandProfile;
  onOpenBlog: (postId: string) => void;
}

export function AreaConverter({ stateProfile, onOpenBlog }: AreaConverterProps) {
  const converterBlogs = useMemo(
    () => BLOG_POSTS.filter((p) => p.category === 'converter'),
    []
  );
  const units = useMemo(() => getAreaUnitsForState(stateProfile), [stateProfile]);

  const [amountInput, setAmountInput] = useState<string>('1');
  const [fromUnitId, setFromUnitId] = useState<AreaUnitId>('bigha_pucca');
  const [toUnitId, setToUnitId] = useState<AreaUnitId>('sq_yard');

  const safeFromUnit = useMemo(
    () => units.find((u) => u.id === fromUnitId) ?? units[0],
    [units, fromUnitId]
  );

  const safeToUnit = useMemo(
    () => units.find((u) => u.id === toUnitId) ?? units[units.length - 1],
    [units, toUnitId]
  );

  const numericValue = useMemo(() => {
    const val = Number.parseFloat(amountInput);
    return Number.isFinite(val) && val >= 0 ? val : 0;
  }, [amountInput]);

  const totalSqFt = numericValue * safeFromUnit.sqFtFactor;
  const directOutput = totalSqFt / safeToUnit.sqFtFactor;

  const handleSwap = () => {
    setFromUnitId(safeToUnit.id);
    setToUnitId(safeFromUnit.id);
  };

  const handleAmountChange = (raw: string) => {
    if (raw === '' || /^\d*\.?\d{0,6}$/.test(raw)) {
      setAmountInput(raw);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Direct Unit-to-Unit Converter */}
      <section
        aria-labelledby="area-converter-heading"
        className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2
              id="area-converter-heading"
              className="text-lg sm:text-xl font-semibold text-slate-900 tracking-tight"
            >
              Plot &amp; Land Unit Converter
            </h2>
            <p className="text-sm text-slate-600">
              Instant conversion calibrated for {stateProfile.name}.
            </p>
          </div>
          {amountInput !== '1' && (
            <button
              type="button"
              onClick={() => setAmountInput('1')}
              className="min-h-[36px] px-2.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>

        {/* Input Value */}
        <div className="space-y-2">
          <label htmlFor="area-amount-input" className="block text-sm font-medium text-slate-800">
            Enter Area Value
          </label>
          <input
            id="area-amount-input"
            type="text"
            inputMode="decimal"
            value={amountInput}
            onChange={(e) => handleAmountChange(e.target.value)}
            placeholder="1"
            className="w-full h-13 px-4 text-xl font-mono font-semibold tabular-nums text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
        </div>

        {/* From / Swap / To */}
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label htmlFor="from-unit-select" className="block text-xs font-medium text-slate-600">
              From Unit
            </label>
            <select
              id="from-unit-select"
              value={safeFromUnit.id}
              onChange={(e) => setFromUnitId(e.target.value as AreaUnitId)}
              className="w-full h-12 px-3.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
            >
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
              Swap Units
            </button>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="to-unit-select" className="block text-xs font-medium text-slate-600">
              To Unit
            </label>
            <select
              id="to-unit-select"
              value={safeToUnit.id}
              onChange={(e) => setToUnitId(e.target.value as AreaUnitId)}
              className="w-full h-12 px-3.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
            >
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Direct Result Banner */}
        <div className="rounded-xl bg-emerald-50/90 p-4 space-y-1">
          <div className="text-xs font-medium text-emerald-900">
            {formatNumber(numericValue, 4)} {safeFromUnit.shortLabel} equals
          </div>
          <div className="text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-emerald-950 tracking-tight break-words">
            {formatNumber(directOutput, 4)} {safeToUnit.shortLabel}
          </div>
        </div>

        <WhatsAppShareButton fullWidth />

        <p className="text-xs text-slate-500">{stateProfile.referenceNote}</p>
      </section>

      {/* Right Column: Complete Conversion Matrix */}
      <section
        aria-labelledby="all-units-heading"
        className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3
            id="all-units-heading"
            className="text-lg font-semibold text-slate-900 tracking-tight"
          >
            All Equivalent Units ({stateProfile.name})
          </h3>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            Base: {formatNumber(numericValue, 4)} {safeFromUnit.shortLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {units.map((unit) => {
            const converted = totalSqFt / unit.sqFtFactor;
            const isSource = unit.id === safeFromUnit.id;
            const isTarget = unit.id === safeToUnit.id;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => setToUnitId(unit.id)}
                className={`text-left p-3.5 rounded-xl transition-colors min-h-[68px] flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  isTarget
                    ? 'bg-emerald-50 text-emerald-950'
                    : isSource
                    ? 'bg-slate-100 text-slate-900'
                    : 'bg-slate-50 hover:bg-slate-100/80 text-slate-900'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-800 truncate">
                    {unit.label}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {isSource ? 'Selected input' : isTarget ? 'Selected target' : 'Tap to compare'}
                  </div>
                </div>
                <div className="text-base sm:text-lg font-mono font-semibold tabular-nums text-slate-900 shrink-0">
                  {formatNumber(converted, unit.id === 'hectare' ? 4 : 3)}
                </div>
              </button>
            );
          })}
        </div>
      </section>
      </div>

      {/* 5 Hinglish Blog Pages for Area Converter */}
      <section
        aria-labelledby="converter-blogs-heading"
        className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="converter-blogs-heading"
            className="text-lg font-semibold text-slate-900 tracking-tight"
          >
            Area Converter Hinglish Guides (5 Blogs)
          </h2>
          <p className="text-sm text-slate-600">
            Bigha, Biswa, Katha, Gaj, Acre, Kanal aur Marla ko samajhne ke liye 5 asaan guides.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {converterBlogs.map((post, idx) => (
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

      <LandFaqSection category="converter" />

      <WhatsAppShareButton variant="banner" />
    </div>
  );
}
