import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { themeNames, brandNames } from 'foxtone';
import {
  brands,
  buttonContrast,
  core,
  themes,
  exportTheme,
  contrast,
  customColors,
  findTokens,
  catalog,
  ink,
} from '../src/system';

const variables = (css: string) =>
  Object.fromEntries(
    [...css.matchAll(/--fox-([\w-]+):\s*([^;]+);/g)].map(([, key, value]) => [key, value]),
  );
const compiled = (file: string) =>
  variables(readFileSync('node_modules/foxtone/dist/css/' + file + '.css', 'utf8'));

describe('published token reference', () => {
  it('includes every brand with its illustration', () => {
    expect([...brands].sort()).toEqual([...brandNames].sort());
    for (const brand of brands)
      expect(readFileSync('public/art/' + brand + '.webp').toString('ascii', 8, 12)).toBe('WEBP');
  });
  it('matches all the CSS variables in core.css', () => expect(core).toEqual(compiled('core')));
  it.each(themeNames)('%s – reference, CSS and JSON exports agree with compiled styles', (name) => {
    const colors = themes[name];
    const expected = { ...core, ...compiled('themes/' + name) };
    expect(Object.fromEntries(catalog(name).flatMap((g) => g.items))).toEqual(expected);
    expect(variables(exportTheme(name, colors, 'css'))).toEqual(expected);
    expect(JSON.parse(exportTheme(name, colors, 'json')).values).toEqual(expected);
  });
  it('looks up CSS references, translated categories and literal values', () => {
    for (const query of ['var(--fox-color-brand-bg)', '品牌色', '#F97316']) {
      expect(findTokens('foxtone-light', query).flatMap((g) => g.items)).toContainEqual([
        'color-brand-bg',
        '#f97316',
      ]);
    }
    expect(findTokens('arctic-dark', 'color-brand-bg')[0].items[0][1]).toBe('#06b6d4');
  });
});
describe('theme studio', () => {
  it('reports the same under-contrast states in the guide and studio', () => {
    const base = themes['foxtone-light'];
    const failed = buttonContrast(base).filter((state) => !state.pass);
    expect(failed.map(({ key, display }) => [key, display])).toEqual([
      ['bg', '2.80:1'],
      ['hover', '3.55:1'],
    ]);
    const optimized = customColors(base, base['color-brand-bg']);
    expect(buttonContrast(optimized).every((state) => state.pass)).toBe(true);
  });
  it('uses sRGB contrast, without rounding for the AA threshold', () => {
    expect(contrast('#ffffff', '#000000')).toBe(21);
    expect(contrast('#ffffff', '#777777')).toBeLessThan(4.5);
    expect(contrast('#ffffff', '#767676')).toBeGreaterThan(4.5);
    expect(ink('#f97316')).toBe('#000000');
  });
  it('keeps the entered color, leaves the theme untouched and produces readable states', () => {
    const source = themes['foxtone-light'];
    for (const hex of [
      ...Object.values(themes).map((t) => t['color-brand-bg']),
      '#000000',
      '#ffffff',
      '#FF00Aa',
      '#123456',
      '#777777',
      '#ffff00',
      '#00ff00',
      '#0000ff',
    ]) {
      const colors = customColors(source, hex);
      expect(colors['color-brand-bg']).toBe(hex);
      const states = [
        colors['color-brand-bg'],
        colors['color-brand-hover'],
        colors['color-brand-active'],
      ];
      expect(new Set(states).size).toBe(3);
      for (const bg of states)
        expect(contrast(bg, colors['color-brand-fg'])).toBeGreaterThanOrEqual(4.5);
      expect(colors['color-bg-canvas']).toBe(source['color-bg-canvas']);
    }
    expect(source['color-brand-bg']).toBe('#f97316');
  });
  it('rejects invalid colors before CSS generation', () => {
    for (const bad of ['#ff', 'invalid', '#123456; color:red', 'red', ''])
      expect(() => customColors(themes['arctic-dark'], bad)).toThrow();
  });
});
