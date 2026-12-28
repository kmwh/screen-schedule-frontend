/**
 * Utility functions for color calculations and contrast detection
 */

export function isValidHex(hex) {
  if (!hex || typeof hex !== 'string') return false;
  return /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(hex.trim());
}

function parseHexToRgb(hex, fallback = { r: 27, g: 38, b: 33 }) {
  if (!hex || typeof hex !== 'string') return fallback;

  let clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }

  if (!/^[A-Fa-f0-9]{6}$/.test(clean)) return fallback;

  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16),
  };
}

export function hexToRgba(hex, opacity = 100) {
  // Support both 0~1 float scale (e.g. 0.25) and 0~100 percentage scale (e.g. 25)
  const a =
    typeof opacity === 'number' && opacity > 0 && opacity <= 1
      ? Number(opacity.toFixed(3))
      : Math.min(1, Math.max(0, (Number(opacity) || 0) / 100));

  const { r, g, b } = parseHexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/**
 * Blends a tint hex color onto a base hex color at the given tint ratio (0..1)
 * and returns an rgba string with the requested output opacity (0..100 or 0..1).
 */
export function blendHexToRgba(baseHex, tintHex, tintRatio = 0.22, opacity = 100) {
  const ratio = Math.min(1, Math.max(0, Number(tintRatio) || 0));
  const base = parseHexToRgb(baseHex);
  const tint = parseHexToRgb(tintHex, base);

  const r = Math.round(base.r * (1 - ratio) + tint.r * ratio);
  const g = Math.round(base.g * (1 - ratio) + tint.g * ratio);
  const b = Math.round(base.b * (1 - ratio) + tint.b * ratio);

  const a =
    typeof opacity === 'number' && opacity > 0 && opacity <= 1
      ? Number(opacity.toFixed(3))
      : Math.min(1, Math.max(0, (Number(opacity) || 0) / 100));

  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

export function isDarkColor(color) {
  if (!color || typeof color !== 'string') return true;

  // Handle rgb / rgba
  const rgbMatch = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (rgbMatch) {
    const r = parseInt(rgbMatch[1], 10);
    const g = parseInt(rgbMatch[2], 10);
    const b = parseInt(rgbMatch[3], 10);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance < 145;
  }

  // Handle hex
  let hex = color.replace('#', '').trim();
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((c) => c + c)
      .join('');
  }

  if (/^[A-Fa-f0-9]{6}$/.test(hex)) {
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance < 145;
  }

  return true;
}
