import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'marquee');
fs.mkdirSync(outDir, { recursive: true });

const tiles = [
  { motif: 'orb', title: 'NEBULA', bg: ['#10051A', '#32105A'], a: '#FF4FD8', b: '#8B5CF6', c: '#FFB86B' },
  { motif: 'waves', title: 'TIDAL', bg: ['#03111C', '#0A3A54'], a: '#38BDF8', b: '#22D3EE', c: '#A5F3FC' },
  { motif: 'arch', title: 'SOLSTICE', bg: ['#1B0906', '#4A1808'], a: '#FB923C', b: '#F43F5E', c: '#FDE68A' },
  { motif: 'portal', title: 'BLOOM', bg: ['#06120C', '#103625'], a: '#34D399', b: '#A3E635', c: '#D9F99D' },
  { motif: 'orb', title: 'HALO', bg: ['#0A0D13', '#252B3A'], a: '#E2E8F0', b: '#94A3B8', c: '#C7D2FE' },
  { motif: 'waves', title: 'RIPPLE', bg: ['#190818', '#471239'], a: '#FB7185', b: '#F472B6', c: '#FDBA74' },
  { motif: 'arch', title: 'ARCADE', bg: ['#060B26', '#12276F'], a: '#60A5FA', b: '#818CF8', c: '#BAE6FD' },
  { motif: 'portal', title: 'PHOENIX', bg: ['#140909', '#3E1010'], a: '#EF4444', b: '#FB923C', c: '#FDE68A' },
  { motif: 'orb', title: 'ORBIT', bg: ['#090620', '#27125F'], a: '#A78BFA', b: '#22D3EE', c: '#F0ABFC' },
  { motif: 'waves', title: 'CURRENT', bg: ['#0E1304', '#31400C'], a: '#BEF264', b: '#FDE047', c: '#FB923C' },
  { motif: 'arch', title: 'ECLIPSE', bg: ['#10091C', '#2C1948'], a: '#C084FC', b: '#F472B6', c: '#FDBA74' },
  { motif: 'portal', title: 'AURORA', bg: ['#06131A', '#123240'], a: '#67E8F9', b: '#818CF8', c: '#F0ABFC' },
];

const W = 840;
const H = 540;

function commonDefs(t, i) {
  return `
  <defs>
    <linearGradient id="bg${i}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.bg[0]}"/>
      <stop offset="100%" stop-color="${t.bg[1]}"/>
    </linearGradient>
    <radialGradient id="glow${i}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.a}" stop-opacity="0.75"/>
      <stop offset="55%" stop-color="${t.b}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${t.b}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent${i}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.a}"/>
      <stop offset="55%" stop-color="${t.b}"/>
      <stop offset="100%" stop-color="${t.c}"/>
    </linearGradient>
    <linearGradient id="accentV${i}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.c}"/>
      <stop offset="50%" stop-color="${t.a}"/>
      <stop offset="100%" stop-color="${t.b}"/>
    </linearGradient>
    <linearGradient id="fade${i}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.55"/>
    </linearGradient>
    <filter id="blur${i}" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="55"/>
    </filter>
    <filter id="blurS${i}" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
    <filter id="grain${i}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
    </filter>
  </defs>`;
}

function orb(t, i) {
  const cx = 565;
  const cy = 252;
  const r = 138;
  return `
  <rect width="${W}" height="${H}" fill="url(#bg${i})"/>
  <circle cx="250" cy="80" r="280" fill="url(#glow${i})"/>
  <circle cx="${cx}" cy="${cy}" r="250" fill="${t.b}" opacity="0.35" filter="url(#blur${i})"/>
  <g opacity="0.5" fill="${t.a}">
    ${Array.from({ length: 5 }, (_, row) => Array.from({ length: 7 }, (_, col) => `<circle cx="${62 + col * 26}" cy="${180 + row * 26}" r="1.6"/>`).join('')).join('')}
  </g>
  <ellipse cx="${cx}" cy="${cy}" rx="274" ry="76" fill="none" stroke="${t.a}" stroke-opacity="0.3" stroke-width="1.5" transform="rotate(-20 ${cx} ${cy})"/>
  <g transform="rotate(-22 ${cx} ${cy})">
    <ellipse cx="${cx}" cy="${cy}" rx="252" ry="70" fill="none" stroke="url(#accent${i})" stroke-width="16" opacity="0.9"/>
    <path d="M ${cx - 248} ${cy} A 248 70 0 0 0 ${cx + 248} ${cy}" fill="none" stroke="${t.c}" stroke-width="3" opacity="0.65"/>
  </g>
  <defs>
    <radialGradient id="sphere${i}" cx="34%" cy="26%" r="82%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98"/>
      <stop offset="16%" stop-color="${t.c}"/>
      <stop offset="46%" stop-color="${t.a}"/>
      <stop offset="80%" stop-color="${t.b}"/>
      <stop offset="100%" stop-color="#08030F"/>
    </radialGradient>
    <radialGradient id="rim${i}" cx="70%" cy="80%" r="60%">
      <stop offset="60%" stop-color="${t.c}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${t.c}" stop-opacity="0.55"/>
    </radialGradient>
  </defs>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#sphere${i})"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#rim${i})"/>
  <ellipse cx="${cx - 42}" cy="${cy - 58}" rx="44" ry="22" fill="#FFFFFF" opacity="0.5" transform="rotate(-28 ${cx - 42} ${cy - 58})" filter="url(#blurS${i})"/>
  <circle cx="194" cy="160" r="13" fill="${t.c}"/>
  <circle cx="194" cy="160" r="27" fill="none" stroke="${t.c}" stroke-opacity="0.35"/>
  <circle cx="724" cy="404" r="7" fill="${t.a}"/>
  <circle cx="96" cy="382" r="4" fill="${t.c}" opacity="0.8"/>
  <ellipse cx="${cx}" cy="458" rx="180" ry="20" fill="#000" opacity="0.45" filter="url(#blurS${i})"/>
  <rect x="0" y="425" width="${W}" height="115" fill="url(#fade${i})"/>`;
}

function waves(t, i) {
  const makeWave = (base, amp, phase, close = true) => {
    const p1 = 190 + phase * 35;
    const p2 = 400 - phase * 20;
    const p3 = 610 + phase * 25;
    const d = `M -40 ${base} C ${p1} ${base - amp} ${p1 + 70} ${base + amp} ${p2} ${base} S ${p3} ${base - amp} 880 ${base + phase * 12}`;
    return close ? `${d} L 880 560 L -40 560 Z` : d;
  };
  return `
  <rect width="${W}" height="${H}" fill="url(#bg${i})"/>
  <circle cx="650" cy="90" r="260" fill="url(#glow${i})"/>
  <circle cx="662" cy="152" r="92" fill="none" stroke="${t.c}" stroke-opacity="0.38" stroke-width="1.5"/>
  <circle cx="662" cy="152" r="56" fill="none" stroke="${t.a}" stroke-opacity="0.55" stroke-width="1.5"/>
  <circle cx="662" cy="152" r="18" fill="${t.c}" opacity="0.9"/>
  <path d="${makeWave(185, 48, 0.2, false)}" fill="none" stroke="${t.c}" stroke-opacity="0.22" stroke-width="1.5"/>
  <path d="${makeWave(250, -62, 0.7)}" fill="url(#accent${i})" opacity="0.14"/>
  <path d="${makeWave(250, -62, 0.7, false)}" fill="none" stroke="${t.c}" stroke-opacity="0.35" stroke-width="1.5"/>
  <path d="${makeWave(315, 66, 1.0)}" fill="url(#accent${i})" opacity="0.28"/>
  <path d="${makeWave(315, 66, 1.0, false)}" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/>
  <path d="${makeWave(382, -56, 1.4)}" fill="url(#accent${i})" opacity="0.55"/>
  <path d="${makeWave(382, -56, 1.4, false)}" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2"/>
  <path d="${makeWave(448, 42, 1.8)}" fill="url(#accent${i})" opacity="0.95"/>
  <path d="${makeWave(448, 42, 1.8, false)}" fill="none" stroke="${t.c}" stroke-opacity="0.8" stroke-width="3"/>
  <g opacity="0.85">
    <circle cx="126" cy="142" r="9" fill="${t.c}"/>
    <circle cx="162" cy="194" r="4" fill="${t.a}"/>
    <circle cx="506" cy="116" r="6" fill="${t.a}"/>
    <circle cx="756" cy="268" r="10" fill="${t.c}" opacity="0.65"/>
  </g>
  <rect x="0" y="380" width="${W}" height="160" fill="url(#fade${i})"/>`;
}

function arch(t, i) {
  const archPath = (cx, half, top, base) => `M ${cx - half} ${base} V ${top + half} A ${half} ${half} 0 0 1 ${cx + half} ${top + half} V ${base} Z`;
  const a1 = archPath(430, 214, 88, 468);
  const a2 = archPath(430, 158, 150, 468);
  const a3 = archPath(430, 100, 226, 468);
  return `
  <rect width="${W}" height="${H}" fill="url(#bg${i})"/>
  <ellipse cx="430" cy="250" rx="360" ry="280" fill="url(#glow${i})" opacity="0.9"/>
  <g opacity="0.35" stroke="${t.c}" stroke-width="1">
    ${Array.from({ length: 9 }, (_, k) => `<line x1="${64 + k * 88}" y1="0" x2="${64 + k * 88}" y2="468"/>`).join('')}
  </g>
  <rect x="0" y="0" width="${W}" height="${H}" fill="url(#bg${i})" opacity="0.35"/>
  <circle cx="430" cy="322" r="170" fill="none" stroke="${t.a}" stroke-opacity="0.38" stroke-width="1.5" stroke-dasharray="3 10"/>
  <circle cx="430" cy="322" r="116" fill="url(#glow${i})"/>
  <circle cx="430" cy="322" r="64" fill="url(#accent${i})"/>
  <circle cx="430" cy="322" r="64" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.5"/>
  <path d="${a1}" fill="${t.a}" fill-opacity="0.12"/>
  <path d="${a1}" fill="none" stroke="url(#accent${i})" stroke-width="5"/>
  <path d="${a2}" fill="${t.b}" fill-opacity="0.2"/>
  <path d="${a2}" fill="none" stroke="${t.c}" stroke-opacity="0.7" stroke-width="2"/>
  <path d="${a3}" fill="url(#accentV${i})" fill-opacity="0.92"/>
  <path d="${a3}" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2"/>
  <line x1="70" y1="468" x2="770" y2="468" stroke="${t.c}" stroke-opacity="0.55" stroke-width="1.5"/>
  <rect x="70" y="470" width="700" height="70" fill="url(#fade${i})" opacity="0.85"/>
  <g opacity="0.8" fill="${t.c}">
    <circle cx="118" cy="128" r="3"/><circle cx="160" cy="88" r="2"/><circle cx="730" cy="132" r="4"/>
    <circle cx="690" cy="94" r="2"/><circle cx="756" cy="210" r="2.5"/><circle cx="104" cy="226" r="2"/>
  </g>
  <rect x="76" y="128" width="2" height="70" fill="${t.a}" opacity="0.7"/>
  <rect x="86" y="128" width="2" height="42" fill="${t.c}" opacity="0.5"/>`;
}

function portal(t, i) {
  const horizon = 372;
  const vx = 420;
  const verticals = [-260, 40, 190, 300, 370, 470, 540, 650, 800, 1100];
  const grid = verticals.map((x) => `<line x1="${vx}" y1="${horizon}" x2="${x}" y2="560" stroke="${t.c}" stroke-opacity="0.32" stroke-width="1.2"/>`).join('');
  const rows = [382, 396, 416, 444, 480, 528].map((y) => `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${t.c}" stroke-opacity="0.26" stroke-width="1.2"/>`).join('');
  return `
  <rect width="${W}" height="${H}" fill="url(#bg${i})"/>
  <circle cx="420" cy="250" r="275" fill="url(#glow${i})"/>
  <g opacity="0.3" stroke="${t.c}" stroke-width="1">
    ${Array.from({ length: 11 }, (_, k) => {
      const x = 40 + k * 76;
      return `<line x1="${x}" y1="0" x2="${vx + (x - vx) * 1.9}" y2="${horizon}"/>`;
    }).join('')}
  </g>
  <defs>
    <linearGradient id="sun${i}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.c}"/>
      <stop offset="45%" stop-color="${t.a}"/>
      <stop offset="100%" stop-color="${t.b}"/>
    </linearGradient>
    <clipPath id="sky${i}"><rect x="0" y="0" width="${W}" height="${horizon}"/></clipPath>
  </defs>
  <g clip-path="url(#sky${i})">
    <circle cx="420" cy="300" r="152" fill="url(#sun${i})"/>
    <circle cx="420" cy="300" r="152" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.5"/>
    ${Array.from({ length: 7 }, (_, k) => `<rect x="260" y="${244 + k * 19}" width="320" height="${3 + k * 1.1}" fill="${t.bg[1]}" opacity="${0.28 + k * 0.08}"/>`).join('')}
    <circle cx="420" cy="300" r="206" fill="none" stroke="${t.c}" stroke-opacity="0.28" stroke-width="1.5" stroke-dasharray="2 9"/>
    <circle cx="420" cy="300" r="252" fill="none" stroke="${t.a}" stroke-opacity="0.18" stroke-width="1.5"/>
  </g>
  <rect x="0" y="${horizon}" width="${W}" height="${H - horizon}" fill="#07030D" opacity="0.72"/>
  ${grid}
  ${rows}
  <rect x="0" y="${horizon - 1}" width="${W}" height="2" fill="${t.c}" opacity="0.7"/>
  <ellipse cx="420" cy="${horizon}" rx="240" ry="12" fill="${t.c}" opacity="0.4" filter="url(#blurS${i})"/>
  <g transform="rotate(-16 178 232)">
    <rect x="106" y="160" width="144" height="144" rx="34" fill="${t.c}" fill-opacity="0.16" stroke="${t.c}" stroke-opacity="0.65" stroke-width="1.5"/>
    <rect x="128" y="182" width="100" height="100" rx="24" fill="none" stroke="${t.a}" stroke-opacity="0.6" stroke-width="1.5"/>
    <circle cx="178" cy="232" r="22" fill="${t.c}" fill-opacity="0.75"/>
  </g>
  <g transform="rotate(18 676 214)">
    <rect x="604" y="142" width="144" height="144" rx="34" fill="${t.a}" fill-opacity="0.14" stroke="${t.a}" stroke-opacity="0.6" stroke-width="1.5"/>
    <rect x="632" y="170" width="88" height="88" rx="22" fill="none" stroke="${t.c}" stroke-opacity="0.65" stroke-width="1.5"/>
    <circle cx="676" cy="214" r="16" fill="${t.c}" fill-opacity="0.8"/>
  </g>
  <g opacity="0.8" fill="${t.c}">
    <circle cx="116" cy="104" r="3"/><circle cx="708" cy="90" r="2.5"/><circle cx="762" cy="140" r="2"/>
    <circle cx="86" cy="312" r="2"/><circle cx="744" cy="330" r="3"/>
  </g>
  <rect x="0" y="410" width="${W}" height="130" fill="url(#fade${i})"/>`;
}

function buildSvg(t, index) {
  const i = String(index + 1).padStart(2, '0');
  let art;
  if (t.motif === 'orb') art = orb(t, i);
  else if (t.motif === 'waves') art = waves(t, i);
  else if (t.motif === 'arch') art = arch(t, i);
  else art = portal(t, i);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t.title} abstract motion tile">
  ${commonDefs(t, i)}
  ${art}
  <rect width="${W}" height="${H}" filter="url(#grain${i})" opacity="0.16" style="mix-blend-mode:overlay"/>
  <rect x="0" y="0" width="${W}" height="86" fill="url(#bg${i})" opacity="0.38"/>
  <text x="40" y="46" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" letter-spacing="4" fill="#FFFFFF" fill-opacity="0.62">MOTION STUDY</text>
  <text x="40" y="508" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="800" letter-spacing="2.5" fill="#FFFFFF" fill-opacity="0.96">${t.title}</text>
  <text x="800" y="508" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="3" fill="#FFFFFF" fill-opacity="0.62">${i} / 12</text>
  <rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1.5"/>
</svg>
`;
}

tiles.forEach((t, index) => {
  const name = `abstract-${String(index + 1).padStart(2, '0')}.svg`;
  fs.writeFileSync(path.join(outDir, name), buildSvg(t, index));
});
console.log('generated', tiles.length, 'SVG tiles in', outDir);
