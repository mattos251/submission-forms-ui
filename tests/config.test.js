import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readApiUrl } from '../src/js/config.js';

test('readApiUrl returns the VITE_API_URL value', () => {
  assert.equal(
    readApiUrl({ VITE_API_URL: 'https://api.example.com/v1/conversions' }),
    'https://api.example.com/v1/conversions',
  );
});

test('readApiUrl fails with a clear message when VITE_API_URL is missing or empty', () => {
  assert.throws(() => readApiUrl({}), /VITE_API_URL não definida/);
  assert.throws(() => readApiUrl({ VITE_API_URL: '' }), /VITE_API_URL não definida/);
  assert.throws(() => readApiUrl(undefined), /VITE_API_URL não definida/);
});
