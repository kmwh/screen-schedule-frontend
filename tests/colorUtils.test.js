import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidHex,
  hexToRgba,
  blendHexToRgba,
  isDarkColor,
} from '../src/shared/utils/colorUtils.js';

test('isValidHex validates 3-digit and 6-digit hex strings', () => {
  assert.equal(isValidHex('#fff'), true);
  assert.equal(isValidHex('#1b2621'), true);
  assert.equal(isValidHex('#12345'), false);
  assert.equal(isValidHex('1b2621'), false);
  assert.equal(isValidHex(null), false);
});

test('hexToRgba handles percentage (0-100) and float (0-1) opacities', () => {
  assert.equal(hexToRgba('#ffffff', 50), 'rgba(255, 255, 255, 0.5)');
  assert.equal(hexToRgba('#000', 0.25), 'rgba(0, 0, 0, 0.25)');
  assert.equal(hexToRgba('#5ea881', 100), 'rgba(94, 168, 129, 1)');
  assert.equal(hexToRgba('invalid', 50), 'rgba(27, 38, 33, 0.5)');
});

test('blendHexToRgba blends base and tint colors and applies output opacity accurately', () => {
  assert.equal(blendHexToRgba('#000000', '#ffffff', 0.5, 100), 'rgba(128, 128, 128, 1)');
  assert.equal(blendHexToRgba('#000000', '#ffffff', 0.5, 40), 'rgba(128, 128, 128, 0.4)');
  assert.equal(blendHexToRgba('#16211c', '#5ea881', 0, 100), 'rgba(22, 33, 28, 1)');
  assert.equal(blendHexToRgba('#16211c', '#5ea881', 1, 80), 'rgba(94, 168, 129, 0.8)');
});

test('isDarkColor classifies dark and light colors accurately', () => {
  assert.equal(isDarkColor('#1b2621'), true);
  assert.equal(isDarkColor('#f4efe6'), false);
  assert.equal(isDarkColor('rgb(20, 25, 30)'), true);
  assert.equal(isDarkColor('rgba(245, 240, 230, 0.9)'), false);
  assert.equal(isDarkColor('#zzzzzz'), true);
});
