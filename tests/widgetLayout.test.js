import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateWidgetBounds } from '../src/features/wallpaper/utils/widgetLayout.js';
import { GRADIENT_PRESETS } from '../src/features/wallpaper/constants.js';

test('calculateWidgetBounds computes scaled coordinates for FHD and 4K', () => {
  const fhd = calculateWidgetBounds({
    resolutionWidth: 1920,
    resolutionHeight: 1080,
    widgetWidth: 92,
    widgetHeight: 84,
    widgetPosX: 50,
    widgetPosY: 50,
  });

  assert.equal(fhd.baseScale, 1);
  assert.equal(fhd.marginX, 32);
  assert.equal(fhd.marginY, 24);
  assert.equal(fhd.actualWidth, 1708);
  assert.equal(fhd.actualLeft * 2 + fhd.actualWidth, 1920);

  const uhd = calculateWidgetBounds({
    resolutionWidth: 3840,
    resolutionHeight: 2160,
    widgetWidth: 92,
    widgetHeight: 84,
    widgetPosX: 50,
    widgetPosY: 50,
  });

  assert.equal(uhd.baseScale, 2);
  assert.equal(uhd.marginX, 64);
  assert.equal(uhd.availableW, fhd.availableW * 2);
  assert.equal(uhd.actualWidth, 3415);
});

test('calculateWidgetBounds clamps out-of-range inputs and falls back to layoutAlign', () => {
  const leftAligned = calculateWidgetBounds({
    resolutionWidth: 1920,
    resolutionHeight: 1080,
    layoutAlign: 'left',
    widgetWidth: 150,
    widgetHeight: 10,
  });

  assert.equal(leftAligned.widgetWidth, 100);
  assert.equal(leftAligned.widgetHeight, 40);
  assert.equal(leftAligned.widgetPosX, 4);
});

test('GRADIENT_PRESETS provides distinct CSS values for every preset id', () => {
  const ids = new Set(GRADIENT_PRESETS.map((p) => p.id));
  const cssValues = new Set(GRADIENT_PRESETS.map((p) => p.css));
  assert.equal(ids.size, GRADIENT_PRESETS.length);
  assert.equal(cssValues.size, GRADIENT_PRESETS.length);
});
