export type StateCode =
  | 'UP'
  | 'RJ'
  | 'BR'
  | 'MP'
  | 'HR'
  | 'PB'
  | 'UK'
  | 'GJ'
  | 'WB'
  | 'AS'
  | 'MH';

export interface StateLandProfile {
  code: StateCode;
  name: string;
  puccaBighaSqFt: number;
  kacchaBighaSqFt: number | null;
  subUnitLabel: string;
  subUnitShort: string;
  subUnitSqFt: number;
  referenceNote: string;
}

export const SQ_FT_PER_SQ_METER = 1 / 0.09290304; // 10.763910416709722
export const SQ_FT_PER_HECTARE = 10000 * SQ_FT_PER_SQ_METER; // 107639.10416709722
export const SQ_FT_PER_ACRE = 43560;
export const SQ_FT_PER_SQ_YARD = 9;
export const SQ_FT_PER_GUNTHA = 1089;
export const SQ_FT_PER_KANAL = 5445; // 20 Marla = 1/8 Acre
export const SQ_FT_PER_MARLA = 272.25; // 30.25 Sq Yd
export const SQ_FT_PER_CENT = 435.6; // 1/100 Acre

export const INDIAN_STATES: StateLandProfile[] = [
  {
    code: 'UP',
    name: 'Uttar Pradesh (UP)',
    puccaBighaSqFt: 27225,
    kacchaBighaSqFt: 9075,
    subUnitLabel: 'Biswa',
    subUnitShort: 'Biswa',
    subUnitSqFt: 1361.25,
    referenceNote: '1 Pucca Bigha = 20 Biswa (27,225 Sq Ft) · 1 Kaccha Bigha = 9,075 Sq Ft',
  },
  {
    code: 'RJ',
    name: 'Rajasthan',
    puccaBighaSqFt: 27225,
    kacchaBighaSqFt: 17424,
    subUnitLabel: 'Biswa',
    subUnitShort: 'Biswa',
    subUnitSqFt: 1361.25,
    referenceNote: '1 Pucca Bigha = 20 Biswa (27,225 Sq Ft) · 1 Kaccha Bigha = 17,424 Sq Ft',
  },
  {
    code: 'BR',
    name: 'Bihar & Jharkhand',
    puccaBighaSqFt: 27220,
    kacchaBighaSqFt: null,
    subUnitLabel: 'Katha',
    subUnitShort: 'Katha',
    subUnitSqFt: 1361,
    referenceNote: '1 Bigha = 20 Katha (27,220 Sq Ft) · Standard revenue measure',
  },
  {
    code: 'MP',
    name: 'Madhya Pradesh (MP)',
    puccaBighaSqFt: 12000,
    kacchaBighaSqFt: null,
    subUnitLabel: 'Biswa',
    subUnitShort: 'Biswa',
    subUnitSqFt: 600,
    referenceNote: '1 Bigha = 20 Biswa (12,000 Sq Ft) · 1 Biswa = 600 Sq Ft',
  },
  {
    code: 'HR',
    name: 'Haryana',
    puccaBighaSqFt: 27225,
    kacchaBighaSqFt: 9075,
    subUnitLabel: 'Biswa',
    subUnitShort: 'Biswa',
    subUnitSqFt: 1361.25,
    referenceNote: '1 Pucca Bigha = 20 Biswa (27,225 Sq Ft) · 1 Kaccha Bigha = 9,075 Sq Ft',
  },
  {
    code: 'PB',
    name: 'Punjab',
    puccaBighaSqFt: 27225,
    kacchaBighaSqFt: 9075,
    subUnitLabel: 'Biswa',
    subUnitShort: 'Biswa',
    subUnitSqFt: 1361.25,
    referenceNote: '1 Pucca Bigha = 20 Biswa (27,225 Sq Ft) · 1 Kaccha Bigha = 9,075 Sq Ft',
  },
  {
    code: 'UK',
    name: 'Uttarakhand',
    puccaBighaSqFt: 27225,
    kacchaBighaSqFt: 6806.25,
    subUnitLabel: 'Biswa',
    subUnitShort: 'Biswa',
    subUnitSqFt: 1361.25,
    referenceNote: '1 Pucca Bigha = 20 Biswa (27,225 Sq Ft) · 1 Kaccha Bigha = 6,806.25 Sq Ft',
  },
  {
    code: 'GJ',
    name: 'Gujarat',
    puccaBighaSqFt: 17424,
    kacchaBighaSqFt: null,
    subUnitLabel: 'Guntha',
    subUnitShort: 'Guntha',
    subUnitSqFt: 1089,
    referenceNote: '1 Vigha / Bigha = 16 Guntha (17,424 Sq Ft) · 1 Guntha = 1,089 Sq Ft',
  },
  {
    code: 'WB',
    name: 'West Bengal',
    puccaBighaSqFt: 14400,
    kacchaBighaSqFt: null,
    subUnitLabel: 'Katha',
    subUnitShort: 'Katha',
    subUnitSqFt: 720,
    referenceNote: '1 Bigha = 20 Katha (14,400 Sq Ft) · 1 Katha = 720 Sq Ft',
  },
  {
    code: 'AS',
    name: 'Assam',
    puccaBighaSqFt: 14400,
    kacchaBighaSqFt: null,
    subUnitLabel: 'Katha',
    subUnitShort: 'Katha',
    subUnitSqFt: 2880,
    referenceNote: '1 Bigha = 5 Katha (14,400 Sq Ft) · 1 Katha = 2,880 Sq Ft',
  },
  {
    code: 'MH',
    name: 'Maharashtra',
    puccaBighaSqFt: 27225,
    kacchaBighaSqFt: null,
    subUnitLabel: 'Guntha',
    subUnitShort: 'Guntha',
    subUnitSqFt: 1089,
    referenceNote: '1 Acre = 40 Guntha (43,560 Sq Ft) · 1 Guntha = 1,089 Sq Ft',
  },
];

export function getStateProfile(code: StateCode): StateLandProfile {
  return INDIAN_STATES.find((s) => s.code === code) ?? INDIAN_STATES[0];
}

export interface KhatauniConversionResult {
  hectare: number;
  sqMeter: number;
  sqFt: number;
  sqYard: number;
  acre: number;
  bighaPucca: number;
  bighaKaccha: number | null;
  subUnit: number;
  subUnitLabel: string;
}

export function convertHectareForState(
  hectares: number,
  profile: StateLandProfile
): KhatauniConversionResult {
  const safeHa = Number.isFinite(hectares) && hectares >= 0 ? hectares : 0;
  const sqFt = safeHa * SQ_FT_PER_HECTARE;
  const sqMeter = safeHa * 10000;
  const sqYard = sqFt / SQ_FT_PER_SQ_YARD;
  const acre = sqFt / SQ_FT_PER_ACRE;
  const bighaPucca = sqFt / profile.puccaBighaSqFt;
  const bighaKaccha =
    profile.kacchaBighaSqFt !== null ? sqFt / profile.kacchaBighaSqFt : null;
  const subUnit = sqFt / profile.subUnitSqFt;

  return {
    hectare: safeHa,
    sqMeter,
    sqFt,
    sqYard,
    acre,
    bighaPucca,
    bighaKaccha,
    subUnit,
    subUnitLabel: profile.subUnitLabel,
  };
}

export type SharePresetKey = '1/1' | '1/2' | '1/3' | '1/4' | '1/5' | 'custom';

export interface SharePresetOption {
  key: SharePresetKey;
  label: string;
  shortLabel: string;
  numerator: number;
  denominator: number;
}

export const SHARE_PRESETS: SharePresetOption[] = [
  { key: '1/1', label: 'Full (1/1)', shortLabel: '1/1', numerator: 1, denominator: 1 },
  { key: '1/2', label: 'Half (1/2)', shortLabel: '1/2', numerator: 1, denominator: 2 },
  { key: '1/3', label: 'One-Third (1/3)', shortLabel: '1/3', numerator: 1, denominator: 3 },
  { key: '1/4', label: 'One-Fourth (1/4)', shortLabel: '1/4', numerator: 1, denominator: 4 },
  { key: '1/5', label: 'One-Fifth (1/5)', shortLabel: '1/5', numerator: 1, denominator: 5 },
  { key: 'custom', label: 'Custom', shortLabel: 'Custom', numerator: 2, denominator: 5 },
];

export function formatNumber(value: number, maxDecimals = 4): string {
  if (!Number.isFinite(value)) return '0';
  if (value === 0) return '0';
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

export function formatHectare(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0.0000';
  return value.toFixed(4);
}

export interface BhulekhPortal {
  state: string;
  title: string;
  domain: string;
  url: string;
}

export const OFFICIAL_BHULEKH_PORTALS: BhulekhPortal[] = [
  {
    state: 'Uttar Pradesh',
    title: 'UP Bhulekh',
    domain: 'upbhulekh.gov.in',
    url: 'https://upbhulekh.gov.in',
  },
  {
    state: 'Bihar',
    title: 'Bihar Bhumi',
    domain: 'biharbhumi.bihar.gov.in',
    url: 'https://biharbhumi.bihar.gov.in',
  },
  {
    state: 'Rajasthan',
    title: 'Rajasthan Apna Khata',
    domain: 'apnakhata.raj.nic.in',
    url: 'https://apnakhata.raj.nic.in',
  },
  {
    state: 'Madhya Pradesh',
    title: 'MP Bhulekh',
    domain: 'mpbhulekh.gov.in',
    url: 'https://mpbhulekh.gov.in',
  },
  {
    state: 'Haryana',
    title: 'Haryana Jamabandi',
    domain: 'jamabandi.nic.in',
    url: 'https://jamabandi.nic.in',
  },
];

export type AreaUnitId =
  | 'hectare'
  | 'acre'
  | 'bigha_pucca'
  | 'bigha_kaccha'
  | 'sub_unit'
  | 'guntha'
  | 'kanal'
  | 'marla'
  | 'cent'
  | 'sq_yard'
  | 'sq_feet'
  | 'sq_meter';

export interface AreaUnitItem {
  id: AreaUnitId;
  label: string;
  shortLabel: string;
  sqFtFactor: number;
}

export function getAreaUnitsForState(profile: StateLandProfile): AreaUnitItem[] {
  const units: AreaUnitItem[] = [
    { id: 'hectare', label: 'Hectare (Ha)', shortLabel: 'Hectare', sqFtFactor: SQ_FT_PER_HECTARE },
    { id: 'acre', label: 'Acre', shortLabel: 'Acre', sqFtFactor: SQ_FT_PER_ACRE },
    { id: 'bigha_pucca', label: 'Bigha (Pucca)', shortLabel: 'Bigha (P)', sqFtFactor: profile.puccaBighaSqFt },
  ];

  if (profile.kacchaBighaSqFt !== null) {
    units.push({
      id: 'bigha_kaccha',
      label: 'Bigha (Kaccha)',
      shortLabel: 'Bigha (K)',
      sqFtFactor: profile.kacchaBighaSqFt,
    });
  }

  units.push({
    id: 'sub_unit',
    label: profile.subUnitLabel,
    shortLabel: profile.subUnitShort,
    sqFtFactor: profile.subUnitSqFt,
  });

  if (profile.subUnitLabel !== 'Guntha') {
    units.push({ id: 'guntha', label: 'Guntha', shortLabel: 'Guntha', sqFtFactor: SQ_FT_PER_GUNTHA });
  }

  units.push(
    { id: 'kanal', label: 'Kanal', shortLabel: 'Kanal', sqFtFactor: SQ_FT_PER_KANAL },
    { id: 'marla', label: 'Marla', shortLabel: 'Marla', sqFtFactor: SQ_FT_PER_MARLA },
    { id: 'cent', label: 'Cent', shortLabel: 'Cent', sqFtFactor: SQ_FT_PER_CENT },
    { id: 'sq_yard', label: 'Square Yard (Gaj)', shortLabel: 'Gaj / Sq Yd', sqFtFactor: SQ_FT_PER_SQ_YARD },
    { id: 'sq_feet', label: 'Square Feet (Sq Ft)', shortLabel: 'Sq Ft', sqFtFactor: 1 },
    { id: 'sq_meter', label: 'Square Meter (Sq m)', shortLabel: 'Sq m', sqFtFactor: SQ_FT_PER_SQ_METER }
  );

  return units;
}

export function buildWhatsAppShareUrl(params: {
  stateName: string;
  totalHectare: number;
  shareLabel: string;
  shareResult: KhatauniConversionResult;
}): string {
  const { stateName, totalHectare, shareLabel, shareResult } = params;
  const lines = [
    `*Khatauni Hissa Calculation (${stateName})*`,
    `Total Raqba: ${formatHectare(totalHectare)} Hectare`,
    `Selected Share: ${shareLabel}`,
    ``,
    `*Owner's Share:*`,
    `• Hectare: ${formatHectare(shareResult.hectare)} Ha`,
    `• Bigha (Pucca): ${formatNumber(shareResult.bighaPucca, 4)}`,
    `• ${shareResult.subUnitLabel}: ${formatNumber(shareResult.subUnit, 3)}`,
    `• Gaj (Sq Yd): ${formatNumber(shareResult.sqYard, 2)}`,
    `• Sq Ft: ${formatNumber(shareResult.sqFt, 2)}`,
    ``,
    `Calculate yours: https://viralclipai.in/khatauni-calculator`,
  ];

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildPlainShareSummary(params: {
  stateName: string;
  totalHectare: number;
  shareLabel: string;
  shareResult: KhatauniConversionResult;
}): string {
  const { stateName, totalHectare, shareLabel, shareResult } = params;
  return [
    `Khatauni Hissa Calculation (${stateName})`,
    `Total Raqba: ${formatHectare(totalHectare)} Hectare`,
    `Selected Share: ${shareLabel}`,
    `Owner's Share: ${formatHectare(shareResult.hectare)} Ha | ${formatNumber(shareResult.bighaPucca, 4)} Bigha (Pucca) | ${formatNumber(shareResult.subUnit, 3)} ${shareResult.subUnitLabel} | ${formatNumber(shareResult.sqYard, 2)} Gaj | ${formatNumber(shareResult.sqFt, 2)} Sq Ft`,
    `Tool: viralclipai.in/khatauni-calculator`,
  ].join('\n');
}
