/**
 * Utility functions for color calculations and contrast detection
 */

export function isValidHex(hex) {
  if (!hex || typeof hex !== 'string') return false;
  return /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(hex.trim());
}

export function hexToRgba(hex, opacity = 100) {
  // Support both 0~1 float scale (e.g. 0.25) and 0~100 percentage scale (e.g. 25)
  const a =
    typeof opacity === 'number' && opacity > 0 && opacity <= 1
      ? Number(opacity.toFixed(3))
      : Math.min(1, Math.max(0, (Number(opacity) || 0) / 100));

  if (!hex || typeof hex !== 'string') {
    return `rgba(27, 38, 33, ${a})`;
  }

  let clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }

  if (clean.length !== 6) {
    return `rgba(27, 38, 33, ${a})`;
  }

  const r = parseInt(clean.substring(0, 2), 16) || 0;
  const g = parseInt(clean.substring(2, 4), 16) || 0;
  const b = parseInt(clean.substring(4, 6), 16) || 0;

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

  if (hex.length >= 6) {
    const r = parseInt(hex.substring(0, 2), 16) || 0;
    const g = parseInt(hex.substring(2, 4), 16) || 0;
    const b = parseInt(hex.substring(4, 6), 16) || 0;
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance < 145;
  }

  return true;
}
