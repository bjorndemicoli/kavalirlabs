import { createRequire } from 'node:module';
import { openSync, type Font } from 'fontkit';
import sharp from 'sharp';
import { socialCardSize } from '../data/blog';

const require = createRequire(import.meta.url);
const { width, height } = socialCardSize;
const palette = {
  navy: '#0b1626',
  navyDeep: '#070f1c',
  navyPanel: '#12213a',
  slate: '#9db1d1',
  teal: '#2dd4bf',
  tealLight: '#5eead4',
  white: '#f5f3ee',
};

function loadFont(family: string, subset: string) {
  const path = `@fontsource-variable/${family}/files/${family}-${subset}-wght-normal.woff2`;
  const font = openSync(require.resolve(path));
  if (!('layout' in font)) throw new Error(`Expected a single font in ${path}`);
  return font;
}

const sans = ['latin', 'latin-ext', 'vietnamese', 'cyrillic', 'cyrillic-ext', 'greek', 'greek-ext']
  .map((subset) => loadFont('inter', subset));
const display = [...['latin', 'latin-ext', 'vietnamese'].map((subset) => loadFont('space-grotesk', subset)), ...sans];

function layoutText(text: string, fonts: readonly Font[]) {
  const segments: { font: Font; text: string }[] = [];
  for (const character of text.normalize('NFC')) {
    const font = fonts.find((face) => face.hasGlyphForCodePoint(character.codePointAt(0)!));
    if (!font) throw new Error(`The social image fonts do not contain the character ${character}`);
    const previous = segments.at(-1);
    if (previous?.font === font) previous.text += character;
    else segments.push({ font, text: character });
  }
  return segments.map(({ font, text: segment }) => ({ unitsPerEm: font.unitsPerEm, run: font.layout(segment) }));
}

function measure(text: string, fonts: readonly Font[], size: number) {
  return layoutText(text, fonts).reduce((total, { unitsPerEm, run }) => total + run.advanceWidth * size / unitsPerEm, 0);
}

function fit(text: string, fonts: readonly Font[], maxSize: number, minSize: number, maxLines: number) {
  const words = text.split(/\s+/);
  const maxWidth = 848;
  for (let size = maxSize; size >= minSize; size -= 2) {
    const lines: string[] = [];
    let line = '';
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && measure(candidate, fonts, size) > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    lines.push(line);
    if (lines.length <= maxLines && lines.every((value) => measure(value, fonts, size) <= maxWidth)) {
      return { size, lines };
    }
  }
  throw new Error(`Shorten this social image text to keep it legible: ${text}`);
}

function drawText(text: string, fonts: readonly Font[], size: number, x: number, y: number, color: string, outline = 0) {
  let penX = x;
  return layoutText(text, fonts).map(({ unitsPerEm, run }) => {
    const scale = size / unitsPerEm;
    const paths = run.glyphs.map((glyph, index) => {
      const { xAdvance, xOffset, yOffset } = run.positions[index];
      const transform = `translate(${penX + xOffset * scale} ${y - yOffset * scale}) scale(${scale} ${-scale})`;
      penX += xAdvance * scale;
      return `<path transform="${transform}" d="${glyph.path.toSVG()}"/>`;
    });
    return `<g fill="${color}" stroke="${color}" stroke-width="${outline / scale}" stroke-linejoin="round">${paths.join('')}</g>`;
  }).join('');
}

interface SocialCard {
  title: string;
  subtitle?: string;
  label: string;
  domain: string;
}

export function renderSocialCard({ title, subtitle, label, domain }: SocialCard) {
  const eyebrow = fit(label, sans, 28, 22, 1);
  const heading = fit(title, display, 86, 56, 2);
  const supporting = subtitle && fit(subtitle, display, 38, 28, 1);
  const headlineFirstBaseline = 241 + heading.size * 0.77;
  const lineHeight = heading.size * 1.05;
  const lastBaseline = headlineFirstBaseline + (heading.lines.length - 1) * lineHeight;
  const left = 82;
  const labsX = left + measure('Kavalir', display, 38) + 10;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="base" x2="1" y2="1">
        <stop stop-color="${palette.navy}"/>
        <stop offset="1" stop-color="${palette.navyDeep}"/>
      </linearGradient>
      <radialGradient id="glow" cx="94%" cy="42%" r="58%">
        <stop stop-color="${palette.teal}" stop-opacity=".17"/>
        <stop offset="1" stop-color="${palette.teal}" stop-opacity="0"/>
      </radialGradient>
      <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse">
        <path d="M42 0H0V42" fill="none" stroke="${palette.tealLight}" stroke-opacity=".12"/>
      </pattern>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#base)"/>
    <rect width="${width}" height="${height}" fill="url(#glow)"/>
    <rect x="927" y="60" width="234" height="507" fill="url(#grid)"/>
    <rect x="38" y="38" width="1124" height="554" rx="25" fill="none" stroke="${palette.slate}" stroke-opacity=".23"/>
    <path d="M82 153h48" stroke="${palette.teal}" stroke-width="4" stroke-linecap="round"/>
    <path d="M82 530h1036" stroke="${palette.slate}" stroke-opacity=".26"/>
    <g fill="none" stroke="${palette.teal}" stroke-width="2" stroke-opacity=".65">
      <path d="M1027 217v40a18 18 0 0 0 18 18h25a18 18 0 0 1 18 18v12M1088 353v16a18 18 0 0 1-18 18h-67a18 18 0 0 0-18 18v16"/>
      <rect x="1005" y="173" width="44" height="44" rx="11" fill="${palette.navyPanel}"/>
      <rect x="1064" y="305" width="48" height="48" rx="12" fill="${palette.navyPanel}"/>
      <rect x="963" y="421" width="44" height="44" rx="11" fill="${palette.navyPanel}"/>
      <path d="M1019 195h16M1027 187v16M1080 329h16M979 443h12"/>
    </g>
    ${drawText('Kavalir', display, 38, left, 106, palette.white, 1.1)}
    ${drawText('Labs', display, 38, labsX, 106, palette.teal, 1.1)}
    ${drawText(eyebrow.lines[0], sans, eyebrow.size, left, 207, palette.tealLight, .45)}
    ${heading.lines.map((line, index) => drawText(line, display, heading.size, left,
      headlineFirstBaseline + index * lineHeight, index ? palette.tealLight : palette.white, 2.6)).join('')}
    ${supporting ? drawText(supporting.lines[0], display, supporting.size, left, lastBaseline + 61, palette.slate, .65) : ''}
    ${drawText(domain, sans, 27, left, 571, palette.white)}
  </svg>`;
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
