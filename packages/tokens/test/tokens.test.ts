import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build, render } from '../scripts/generate.ts';
import * as tokens from '../src/generated.ts';

const md = readFileSync(join(import.meta.dirname, '../../../docs/BRAND.md'), 'utf8');

test('every §3.1 colour exists in both themes with the exact brand value', () => {
  const rows = md
    .slice(md.indexOf('### 3.1 Colour'), md.indexOf('### 3.2'))
    .split('\n')
    .filter((l) => l.startsWith('| `'));
  assert.equal(rows.length, 36); // the app's token names, Khatwa values (D82)
  for (const row of rows) {
    const [token, l, d] = row
      .split('|')
      .slice(1, 4)
      .map((c) => c.trim().replace(/`/g, ''));
    const key = token!.replace(/-([a-z0-9])/g, (_, c: string) =>
      c.toUpperCase(),
    ) as keyof typeof tokens.light;
    assert.equal(tokens.light[key], l, `light ${token}`);
    assert.equal(tokens.dark[key], d, `dark ${token}`);
  }
});

test('type scale spot checks', () => {
  assert.deepEqual(tokens.type.largeTitle, {
    fontSize: 34,
    lineHeight: 41,
    fontWeight: '600',
    fontFamily: 'AllRoundGothic-Demi',
  });
  assert.equal(tokens.type.caption1.fontSize, 12);
  assert.equal(tokens.type.caption1.fontFamily, 'AllRoundGothic-Demi');
  assert.equal(tokens.type.body.fontFamily, 'AllRoundGothic-Book');
  assert.equal(tokens.type.brandHero.fontFamily, 'AllRoundGothic-Demi');
  assert.equal('fontFamily' in tokens.type.arBody, false); // Arabic stays on the system font for now
  assert.equal(tokens.type.arBody.lineHeight, 26);
});

test('spacing is space1–6 and space8, matching the design system (D8, D23)', () => {
  assert.deepEqual(tokens.space, {
    space1: 4,
    space2: 8,
    space3: 12,
    space4: 16,
    space5: 20,
    space6: 24,
    space8: 32,
  });
});

test('radius, blur, touch and shadows', () => {
  assert.deepEqual(tokens.radius, { sm: 12, md: 20, lg: 28, pill: 999, device: 55 });
  assert.deepEqual(tokens.blur, { regular: 24, clear: 14 });
  assert.equal(tokens.touch, 44);
  // The brand book applies no effects: every shadow is empty (D82).
  for (const scheme of [tokens.shadow.light, tokens.shadow.dark])
    for (const v of Object.values(scheme)) assert.equal(v, '0px 0px 0px rgba(0,0,0,0)');
});

test('only the three brand colours and their mixes: no other hue (D82)', () => {
  // Every colour's hue is the blue's or the navy's (about 202-213 degrees), or it is white/grey of navy.
  const hue = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [
      number,
      number,
      number,
    ];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max - min < 0.02) return null; // white or near-grey
    const h =
      max === r
        ? ((g - b) / (max - min)) % 6
        : max === g
          ? (b - r) / (max - min) + 2
          : (r - g) / (max - min) + 4;
    return (h * 60 + 360) % 360;
  };
  for (const palette of [tokens.light, tokens.dark])
    for (const [k, v] of Object.entries(palette)) {
      const m = /^#[0-9a-f]{6}$/.exec(v) ? v : null;
      if (!m) continue;
      const h = hue(m);
      assert.ok(h === null || (h >= 195 && h <= 216), `${k} ${v} hue ${h}`);
    }
});

test('generated file is fresh', () => {
  assert.equal(readFileSync(join(import.meta.dirname, '../src/generated.ts'), 'utf8'), render(md));
});

test('generator rejects an unknown §3.2 token', () => {
  assert.throws(
    () => build(md.replace(/\| `touch`( +)\|/, '| `mystery`$1|')),
    /Unknown §3.2 token "mystery"/,
  );
});

test('text on its surfaces meets WCAG AA 4.5:1 in both themes (rebrand K1)', () => {
  const lum = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
  };
  const ratio = (a: string, b: string) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi! + 0.05) / (lo! + 0.05);
  };
  // [text, background]; label-3 is for disabled and placeholder text only, which WCAG exempts.
  const pairs = [
    ['label', 'bg'],
    ['label', 'surface'],
    ['label', 'surface2'],
    ['label2', 'bg'],
    ['label2', 'surface'],
    ['label2', 'surface2'],
    ['brandText', 'bg'],
    ['brandText', 'surface'],
    ['brandText', 'brandTint'],
    ['onBrand', 'brand'],
    ['glassLabel', 'glassFrosted'],
    ['label', 'brandTint'],
    ['goldInk', 'goldTint'],
    ['bandLabel2', 'band'],
  ] as const;
  for (const [name, theme] of [
    ['light', tokens.light],
    ['dark', tokens.dark],
  ] as const)
    for (const [fg, bg] of pairs) {
      const r = ratio(theme[fg], theme[bg]);
      assert.ok(r >= 4.5, `${name} ${fg} on ${bg} is ${r.toFixed(2)}:1`);
    }
  // Control outlines are non-text UI: WCAG 1.4.11 asks 3:1 against what they sit on.
  for (const theme of [tokens.light, tokens.dark])
    for (const bg of ['bg', 'surface', 'surface2'] as const)
      assert.ok(ratio(theme.controlBorder, theme[bg]) >= 3, `controlBorder on ${bg}`);
});
