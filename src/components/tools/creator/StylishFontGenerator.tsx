import React, { useState, useMemo } from 'react';
import { Copy, Check, Trash2, Sparkles, Gamepad2, Type, Instagram, Heart } from 'lucide-react';
import { PageRoute } from '../../../App';
import { CREATOR_TOOLS_SEO_DATA } from '../../../data/creatorToolsSeoData';
import CreatorPromoBanner from './CreatorPromoBanner';
import CreatorFaqSection from './CreatorFaqSection';
import WhatsAppShareButton from '../../common/WhatsAppShareButton';

interface NameFrame {
  id: string;
  label: string;
  prefix: string;
  suffix: string;
  group: 'instagram' | 'girls' | 'bgmi';
}

const INSTAGRAM_STYLE_FRAMES: NameFrame[] = [
  { id: 'ig-sparkle', label: '✨ Name ✨', prefix: '✨ ', suffix: ' ✨', group: 'instagram' },
  { id: 'ig-heart', label: '♡ Name ♡', prefix: '♡ ', suffix: ' ♡', group: 'instagram' },
  { id: 'ig-aesthetic-wings', label: '˗ˏˋ Name ˎˊ˗', prefix: '˗ˏˋ ', suffix: ' ˎˊ˗', group: 'instagram' },
  { id: 'ig-starry', label: '⋆｡°✩ Name ✩°｡⋆', prefix: '⋆｡°✩ ', suffix: ' ✩°｡⋆', group: 'instagram' },
  { id: 'ig-star-wave', label: '★彡 Name 彡★', prefix: '★彡 ', suffix: ' 彡★', group: 'instagram' },
  { id: 'ig-brackets', label: '『 Name 』', prefix: '『 ', suffix: ' 』', group: 'instagram' },
  { id: 'ig-butterfly', label: '🦋 Name 🦋', prefix: '🦋 ', suffix: ' 🦋', group: 'instagram' },
  { id: 'ig-crown', label: '👑 Name 👑', prefix: '👑 ', suffix: ' 👑', group: 'instagram' },
  { id: 'ig-waves', label: '︵‿︵ Name ︵‿︵', prefix: '︵‿︵ ', suffix: ' ︵‿︵', group: 'instagram' },
  { id: 'ig-divider', label: '·˚ ༘ Name ⋆｡˚', prefix: '·˚ ༘ ', suffix: ' ⋆｡˚', group: 'instagram' },
];

const GIRLS_STYLE_FRAMES: NameFrame[] = [
  { id: 'girl-blossom', label: '🌸 Name 🌸', prefix: '🌸 ', suffix: ' 🌸', group: 'girls' },
  { id: 'girl-ribbon', label: '🎀 Name 🎀', prefix: '🎀 ', suffix: ' 🎀', group: 'girls' },
  { id: 'girl-floral-wings', label: '꧁✿Name✿꧂', prefix: '꧁✿', suffix: '✿꧂', group: 'girls' },
  { id: 'girl-angel-heart', label: '𓆩♡𓆪 Name 𓆩♡𓆪', prefix: '𓆩♡𓆪 ', suffix: ' 𓆩♡𓆪', group: 'girls' },
  { id: 'girl-fairy-heart', label: '˚ʚ♡ɞ˚ Name ˚ʚ♡ɞ˚', prefix: '˚ʚ♡ɞ˚ ', suffix: ' ˚ʚ♡ɞ˚', group: 'girls' },
  { id: 'girl-tulip', label: '🌷˚₊· Name ·₊˚🌷', prefix: '🌷˚₊· ', suffix: ' ·₊˚🌷', group: 'girls' },
  { id: 'girl-royal-flower', label: '༺❀Name❀༻', prefix: '༺❀', suffix: '❀༻', group: 'girls' },
];

const BGMI_PRO_FRAMES: NameFrame[] = [
  { id: 'bgmi-me-brackets', label: '么『Name』么', prefix: '么『', suffix: '』么', group: 'bgmi' },
  { id: 'bgmi-royal-wings', label: '꧁༒☬Name☬༒꧂', prefix: '꧁༒☬', suffix: '☬༒꧂', group: 'bgmi' },
  { id: 'bgmi-clan-xiang', label: '乡Name乡', prefix: '乡', suffix: '乡', group: 'bgmi' },
  { id: 'bgmi-smile-crown', label: 'ツName亗', prefix: 'ツ', suffix: '亗', group: 'bgmi' },
  { id: 'bgmi-bolt-blades', label: '⚡乂Name乂⚡', prefix: '⚡乂', suffix: '乂⚡', group: 'bgmi' },
  { id: 'bgmi-double-crown', label: '亗Name亗', prefix: '亗', suffix: '亗', group: 'bgmi' },
  { id: 'bgmi-cross', label: '〆Name〆', prefix: '〆', suffix: '〆', group: 'bgmi' },
  { id: 'bgmi-ind-pro', label: '༄ᶦᶰᵈ᭄Name࿐', prefix: '༄ᶦᶰᵈ᭄', suffix: '࿐', group: 'bgmi' },
];

const ALL_FRAMES: NameFrame[] = [
  ...INSTAGRAM_STYLE_FRAMES,
  ...GIRLS_STYLE_FRAMES,
  ...BGMI_PRO_FRAMES,
];

const SMALL_CAPS_MAP: Record<string, string> = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
  j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
  s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
};

const AESTHETIC_FANCY_MAP: Record<string, string> = {
  a: 'α', b: 'в', c: '¢', d: '∂', e: 'є', f: 'ƒ', g: 'g', h: 'н', i: 'ι',
  j: 'נ', k: 'к', l: 'ℓ', m: 'm', n: 'η', o: 'σ', p: 'ρ', q: 'q', r: 'я',
  s: 'ѕ', t: 'т', u: 'υ', v: 'ν', w: 'ω', x: 'χ', y: 'у', z: 'z',
  A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F', G: 'G', H: 'H', I: 'I',
  J: 'J', K: 'K', L: 'L', M: 'M', N: 'N', O: 'O', P: 'P', Q: 'Q', R: 'R',
  S: 'S', T: 'T', U: 'U', V: 'V', W: 'W', X: 'X', Y: 'Y', Z: 'Z',
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
  j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: 'ᑫ', r: 'ʳ',
  s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
  A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ',
  J: 'ᴶ', K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'ᵠ', R: 'ᴿ',
  S: 'ˢ', T: 'ᵀ', U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
};

const GREEK_STYLE_MAP: Record<string, string> = {
  a: 'α', b: 'в', c: '¢', d: '∂', e: 'є', f: 'ƒ', g: 'g', h: 'н', i: 'ι',
  j: 'נ', k: 'к', l: 'ℓ', m: 'м', n: 'η', o: 'σ', p: 'ρ', q: 'q', r: 'я',
  s: 'ѕ', t: 'т', u: 'υ', v: 'ν', w: 'ω', x: 'χ', y: 'у', z: 'z',
  A: 'Λ', B: 'Ɓ', C: 'Ƈ', D: 'Ɗ', E: 'Є', F: 'Ƒ', G: 'Ɠ', H: 'Ħ', I: 'ɪ',
  J: 'Ĵ', K: 'Ƙ', L: 'Լ', M: 'M', N: 'И', O: 'Ø', P: 'Ƥ', Q: 'Ǫ', R: 'Я',
  S: 'Ƨ', T: 'Ƭ', U: 'Ʋ', V: 'Ѵ', W: 'Ɯ', X: 'Ҳ', Y: 'Ƴ', Z: 'Ȥ',
};

const CUTE_AESTHETIC_MAP: Record<string, string> = {
  a: 'α', b: 'Ⴆ', c: 'ƈ', d: 'ԃ', e: 'ҽ', f: 'ϝ', g: 'ɠ', h: 'ԋ', i: 'ι',
  j: 'ʝ', k: 'ƙ', l: 'ʅ', m: 'ɱ', n: 'ɳ', o: 'σ', p: 'ρ', q: 'ϙ', r: 'ɾ',
  s: 'ʂ', t: 'ƚ', u: 'υ', v: 'ʋ', w: 'ɯ', x: 'x', y: 'ყ', z: 'ȥ',
};

const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ı',
  j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
  s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I',
  J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ',
  S: 'S', T: '┴', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0',
};

const DOUBLE_STRUCK_UPPER_EXCEPTIONS: Record<string, string> = {
  C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ',
};

const ITALIC_LOWER_EXCEPTIONS: Record<string, string> = {
  h: 'ℎ',
};

const LIGHT_SCRIPT_UPPER_EXCEPTIONS: Record<string, string> = {
  B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ',
};

const LIGHT_SCRIPT_LOWER_EXCEPTIONS: Record<string, string> = {
  e: 'ℯ', g: 'ℊ', o: 'ℴ',
};

const FRAKTUR_UPPER_EXCEPTIONS: Record<string, string> = {
  C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ',
};

function mapMathRange(
  text: string,
  upperBase: number,
  lowerBase: number,
  digitBase?: number,
  upperExceptions?: Record<string, string>,
  lowerExceptions?: Record<string, string>
): string {
  let out = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      if (upperExceptions && upperExceptions[ch]) {
        out += upperExceptions[ch];
      } else {
        out += String.fromCodePoint(upperBase + (code - 65));
      }
    } else if (code >= 97 && code <= 122) {
      if (lowerExceptions && lowerExceptions[ch]) {
        out += lowerExceptions[ch];
      } else {
        out += String.fromCodePoint(lowerBase + (code - 97));
      }
    } else if (digitBase !== undefined && code >= 48 && code <= 57) {
      out += String.fromCodePoint(digitBase + (code - 48));
    } else {
      out += ch;
    }
  }
  return out;
}

function mapByCharTable(text: string, table: Record<string, string>, lowercaseOnly = false): string {
  let out = '';
  for (const ch of text) {
    const key = lowercaseOnly ? ch.toLowerCase() : ch;
    out += table[key] ?? table[ch.toLowerCase()] ?? ch;
  }
  return out;
}

function mapEnclosedUpper(text: string, baseCodePoint: number): string {
  let out = '';
  for (const ch of text) {
    const upper = ch.toUpperCase();
    const code = upper.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      out += String.fromCodePoint(baseCodePoint + (code - 65));
    } else {
      out += ch;
    }
  }
  return out;
}

function toWideAesthetic(text: string): string {
  let out = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= 33 && code <= 126) {
      out += String.fromCodePoint(code + 0xfee0);
    } else {
      out += ch;
    }
  }
  return out;
}

function toBubbleCircled(text: string): string {
  let out = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      out += String.fromCodePoint(0x24b6 + (code - 65));
    } else if (code >= 97 && code <= 122) {
      out += String.fromCodePoint(0x24d0 + (code - 97));
    } else if (code >= 49 && code <= 57) {
      out += String.fromCodePoint(0x2460 + (code - 49));
    } else if (code === 48) {
      out += String.fromCodePoint(0x24ea);
    } else {
      out += ch;
    }
  }
  return out;
}

function toParenthesized(text: string): string {
  let out = '';
  for (const ch of text) {
    const lower = ch.toLowerCase();
    const code = lower.charCodeAt(0);
    if (code >= 97 && code <= 122) {
      out += String.fromCodePoint(0x249c + (code - 97));
    } else {
      out += ch;
    }
  }
  return out;
}

function withCombiningMark(text: string, combiningChar: string): string {
  let out = '';
  for (const ch of text) {
    if (ch === ' ') {
      out += ' ';
    } else {
      out += ch + combiningChar;
    }
  }
  return out;
}

function toSpacedLetters(text: string): string {
  return text
    .split(' ')
    .map((word) => Array.from(word).join(' '))
    .join('   ');
}

function toDottedSmallCaps(text: string): string {
  return text
    .split(' ')
    .map((word) => Array.from(mapByCharTable(word, SMALL_CAPS_MAP, true)).join('·'))
    .join(' ');
}

function toUpsideDown(text: string): string {
  return Array.from(text)
    .reverse()
    .map((ch) => UPSIDE_DOWN_MAP[ch] ?? UPSIDE_DOWN_MAP[ch.toLowerCase()] ?? ch)
    .join('');
}

interface UnicodeFontDef {
  id: string;
  index: string;
  name: string;
  tag?: string;
  transform: (input: string) => string;
}

const TOP_30_FONTS: UnicodeFontDef[] = [
  // Top Featured Styles
  {
    id: 'small-caps',
    index: '01',
    name: 'Unicode Small Caps',
    tag: 'Most Popular for Bio',
    transform: (t) => mapByCharTable(t, SMALL_CAPS_MAP, true),
  },
  {
    id: 'aesthetic-fancy-text',
    index: '02',
    name: 'Aesthetic Fancy Text',
    tag: 'Kнαmσѕнι Style',
    transform: (t) => mapByCharTable(t, AESTHETIC_FANCY_MAP),
  },
  {
    id: 'bold-serif',
    index: '03',
    name: 'Bold Serif',
    transform: (t) => mapMathRange(t, 0x1d400, 0x1d41a, 0x1d7ce),
  },
  {
    id: 'bold-sans',
    index: '04',
    name: 'Bold Sans',
    transform: (t) => mapMathRange(t, 0x1d5d4, 0x1d5ee, 0x1d7ec),
  },
  {
    id: 'cursive-script',
    index: '05',
    name: 'Cursive / Script',
    tag: 'Instagram Aesthetic',
    transform: (t) => mapMathRange(t, 0x1d4d0, 0x1d4ea),
  },
  {
    id: 'gothic-fraktur',
    index: '06',
    name: 'Gothic / Fraktur',
    transform: (t) => mapMathRange(t, 0x1d56c, 0x1d586),
  },
  {
    id: 'double-struck',
    index: '07',
    name: 'Double-Struck',
    transform: (t) =>
      mapMathRange(t, 0x1d538, 0x1d552, 0x1d7d8, DOUBLE_STRUCK_UPPER_EXCEPTIONS),
  },
  {
    id: 'monospace-aesthetic',
    index: '08',
    name: 'Monospace / Aesthetic',
    transform: (t) => mapMathRange(t, 0x1d670, 0x1d68a, 0x1d7f6),
  },
  {
    id: 'wide-aesthetic',
    index: '09',
    name: 'Wide Aesthetic',
    transform: toWideAesthetic,
  },
  {
    id: 'bubble-circled',
    index: '10',
    name: 'Bubble / Circled',
    transform: toBubbleCircled,
  },
  {
    id: 'bold-italic',
    index: '11',
    name: 'Bold Italic',
    transform: (t) => mapMathRange(t, 0x1d468, 0x1d482),
  },
  {
    id: 'italic-serif',
    index: '12',
    name: 'Italic Serif',
    transform: (t) => mapMathRange(t, 0x1d434, 0x1d44e, undefined, undefined, ITALIC_LOWER_EXCEPTIONS),
  },
  {
    id: 'sans-italic',
    index: '13',
    name: 'Sans Italic',
    transform: (t) => mapMathRange(t, 0x1d608, 0x1d622),
  },
  {
    id: 'bold-sans-italic',
    index: '14',
    name: 'Bold Sans Italic',
    tag: 'Pro Gaming Look',
    transform: (t) => mapMathRange(t, 0x1d63c, 0x1d656),
  },
  {
    id: 'light-script',
    index: '15',
    name: 'Light Calligraphy',
    tag: 'Instagram Bio Favorite',
    transform: (t) =>
      mapMathRange(
        t,
        0x1d49c,
        0x1d4b6,
        undefined,
        LIGHT_SCRIPT_UPPER_EXCEPTIONS,
        LIGHT_SCRIPT_LOWER_EXCEPTIONS
      ),
  },
  {
    id: 'classic-fraktur',
    index: '16',
    name: 'Classic Old English',
    transform: (t) => mapMathRange(t, 0x1d504, 0x1d51e, undefined, FRAKTUR_UPPER_EXCEPTIONS),
  },
  {
    id: 'clean-sans',
    index: '17',
    name: 'Clean Minimal Sans',
    transform: (t) => mapMathRange(t, 0x1d5a0, 0x1d5ba, 0x1d7e2),
  },
  {
    id: 'dark-bubble',
    index: '18',
    name: 'Dark Bubble',
    transform: (t) => mapEnclosedUpper(t, 0x1f150),
  },
  {
    id: 'square-box',
    index: '19',
    name: 'Square Box',
    transform: (t) => mapEnclosedUpper(t, 0x1f130),
  },
  {
    id: 'dark-square',
    index: '20',
    name: 'Dark Square Tile',
    transform: (t) => mapEnclosedUpper(t, 0x1f170),
  },
  {
    id: 'parenthesized',
    index: '21',
    name: 'Parenthesized',
    transform: toParenthesized,
  },
  {
    id: 'tiny-superscript',
    index: '22',
    name: 'Tiny / Superscript',
    tag: 'Cute Bio Style',
    transform: (t) => mapByCharTable(t, SUPERSCRIPT_MAP),
  },
  {
    id: 'underline-style',
    index: '23',
    name: 'Underlined Text',
    transform: (t) => withCombiningMark(t, '\u0332'),
  },
  {
    id: 'double-underline',
    index: '24',
    name: 'Double Underline',
    transform: (t) => withCombiningMark(t, '\u0333'),
  },
  {
    id: 'strikethrough',
    index: '25',
    name: 'Strikethrough',
    transform: (t) => withCombiningMark(t, '\u0336'),
  },
  {
    id: 'slash-through',
    index: '26',
    name: 'Slash Through',
    transform: (t) => withCombiningMark(t, '\u0338'),
  },
  {
    id: 'spaced-aesthetic',
    index: '27',
    name: 'Spaced Aesthetic',
    transform: toSpacedLetters,
  },
  {
    id: 'dotted-small-caps',
    index: '28',
    name: 'Dotted Small Caps',
    transform: toDottedSmallCaps,
  },
  {
    id: 'greek-pro',
    index: '29',
    name: 'Greek / Pro Style',
    tag: 'BGMI Favorite',
    transform: (t) => mapByCharTable(t, GREEK_STYLE_MAP),
  },
  {
    id: 'cute-kawaii',
    index: '30',
    name: 'Cute / Soft Aesthetic',
    transform: (t) => mapByCharTable(t, CUTE_AESTHETIC_MAP, true),
  },
  {
    id: 'upside-down',
    index: '31',
    name: 'Upside Down Flip',
    transform: toUpsideDown,
  },
];

const QUICK_SAMPLES = ['Khamoshi', 'The King', 'Instagram Bio', 'Shadow OP', 'Aarav'];

interface StylishFontGeneratorProps {
  onNavigate?: (page: PageRoute) => void;
}

export default function StylishFontGenerator({ onNavigate }: StylishFontGeneratorProps) {
  const seo = CREATOR_TOOLS_SEO_DATA.stylishFont;

  const [inputText, setInputText] = useState('The King');
  const [selectedFrameId, setSelectedFrameId] = useState<string>('none');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFrame = useMemo(
    () => ALL_FRAMES.find((f) => f.id === selectedFrameId) || null,
    [selectedFrameId]
  );

  const effectiveText = inputText.trim() ? inputText : 'The King';

  const generatedFonts = useMemo(() => {
    return TOP_30_FONTS.map((font) => {
      const styledCore = font.transform(effectiveText);
      const output = activeFrame
        ? `${activeFrame.prefix}${styledCore}${activeFrame.suffix}`
        : styledCore;
      return {
        ...font,
        output,
      };
    });
  }, [effectiveText, activeFrame]);

  const handleToggleFrame = (frameId: string) => {
    if (frameId === selectedFrameId) {
      setSelectedFrameId('none');
    } else {
      setSelectedFrameId(frameId);
    }
  };

  const handleCopy = async (id: string, textToCopy: string) => {
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = textToCopy;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    }
  };

  return (
    <div className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-6 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-bold text-indigo-700">Creator Tools</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{TOP_30_FONTS.length} Unicode Fonts</span>
          <span aria-hidden="true">·</span>
          <span className="text-pink-700 font-semibold">10 Instagram Styles</span>
          <span aria-hidden="true">·</span>
          <span className="text-rose-700 font-semibold">7 Girls Styles</span>
          <span aria-hidden="true">·</span>
          <span className="text-orange-700 font-semibold">8 BGMI Pro Frames</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {seo.h1}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{seo.subtitle}</p>
      </header>

      {/* Input & Frame Controls Card */}
      <section className="rounded-xl bg-white border border-slate-200/90 p-5 shadow-2xs space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="stylish-font-input"
              className="text-xs font-extrabold uppercase tracking-wider text-slate-700 inline-flex items-center gap-1.5"
            >
              <Type className="w-3.5 h-3.5 text-indigo-600" />
              <span>Type Your Instagram Bio, Username, or BGMI Tag</span>
            </label>

            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_SAMPLES.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setInputText(sample)}
                  className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3 h-3 text-indigo-600" />
                  <span>{sample}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setInputText('')}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <input
              id="stylish-font-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your name or Instagram bio here (e.g. The King)..."
              maxLength={80}
              className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-indigo-600 focus:bg-white text-base sm:text-lg font-semibold text-slate-900 placeholder-slate-400 focus:outline-none transition-colors"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-mono tabular-nums text-slate-400">
              {inputText.length}/80
            </span>
          </div>
        </div>

        {/* 1-Tap Instagram Aesthetic Bio & Profile Styles */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 inline-flex items-center gap-1.5">
              <Instagram className="w-3.5 h-3.5 text-pink-600" />
              <span>1-Tap Instagram Bio &amp; Profile Styles</span>
            </span>
            {activeFrame && (
              <button
                type="button"
                onClick={() => setSelectedFrameId('none')}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 cursor-pointer whitespace-nowrap"
              >
                Remove Active Style ✕
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedFrameId('none')}
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap border ${
                selectedFrameId === 'none'
                  ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              No Frame
            </button>
            {INSTAGRAM_STYLE_FRAMES.map((frame) => {
              const isSelected = selectedFrameId === frame.id;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => handleToggleFrame(frame.id)}
                  className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap border ${
                    isSelected
                      ? 'bg-pink-600 text-white border-pink-600 shadow-xs'
                      : 'bg-pink-50/40 hover:bg-pink-50 text-slate-800 border-pink-200/80 hover:border-pink-400'
                  }`}
                >
                  {frame.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1-Tap Girls Aesthetic & Cute Styles */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 inline-flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              <span>1-Tap Girls Name &amp; Bio Styles</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {GIRLS_STYLE_FRAMES.map((frame) => {
              const isSelected = selectedFrameId === frame.id;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => handleToggleFrame(frame.id)}
                  className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap border ${
                    isSelected
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                      : 'bg-rose-50/50 hover:bg-rose-50 text-slate-800 border-rose-200/80 hover:border-rose-400'
                  }`}
                >
                  {frame.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1-Tap BGMI Pro Name Frame Chips */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 inline-flex items-center gap-1.5">
              <Gamepad2 className="w-3.5 h-3.5 text-orange-600" />
              <span>1-Tap BGMI Pro Name Frames</span>
            </span>
            <span className="text-[11px] text-slate-500">
              {activeFrame
                ? `Applied: ${activeFrame.label} · Tap again to clear`
                : `Tap any Instagram or BGMI style to wrap all ${TOP_30_FONTS.length} fonts`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BGMI_PRO_FRAMES.map((frame) => {
              const isSelected = selectedFrameId === frame.id;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => handleToggleFrame(frame.id)}
                  className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap border ${
                    isSelected
                      ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-xs'
                      : 'bg-slate-50 hover:bg-indigo-50 text-slate-800 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {frame.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top 30 Stylish Unicode Font Cards */}
      <section aria-label={`${TOP_30_FONTS.length} Stylish Unicode Fonts for Instagram and BGMI`} className="mt-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span className="font-extrabold uppercase tracking-wider text-slate-900">
            {TOP_30_FONTS.length} Stylish Fonts ({activeFrame ? activeFrame.label : 'Clean Text'})
          </span>
          <span className="font-mono tabular-nums text-slate-500">
            1-Tap Copy · 100% Client-Side
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {generatedFonts.map((font) => {
            const isCopied = copiedId === font.id;
            return (
              <article
                key={font.id}
                className="rounded-xl bg-white border border-slate-200/90 hover:border-indigo-300 p-4 sm:p-5 shadow-2xs transition-colors flex items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono tabular-nums font-bold text-slate-400">
                      {font.index}
                    </span>
                    <span className="font-bold text-slate-700">{font.name}</span>
                    {font.tag && (
                      <>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="font-bold text-orange-600">{font.tag}</span>
                      </>
                    )}
                  </div>

                  <p
                    className="text-lg sm:text-xl text-slate-950 font-medium break-all leading-snug select-all"
                    aria-label={`${font.name} output`}
                  >
                    {font.output}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(font.id, font.output)}
                  className={`px-3.5 py-2.5 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isCopied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>

        <div className="pt-2 flex justify-center">
          <WhatsAppShareButton className="w-full sm:w-auto" />
        </div>
      </section>

      {/* Cross-Promotion CTA Banner */}
      <CreatorPromoBanner />

      {/* FAQ & How-To Section */}
      <CreatorFaqSection toolId="stylishFont" onNavigate={onNavigate} />
    </div>
  );
}
