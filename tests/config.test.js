import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveApiUrl, API_URL } from '../src/js/config.js';

function fakeDocument(content) {
  return {
    querySelector: (selector) =>
      selector === 'meta[name="api-url"]' && content !== undefined ? { content } : null,
  };
}

test('resolveApiUrl uses the api-url meta tag when it is set', () => {
  assert.equal(
    resolveApiUrl(fakeDocument('https://api.example.com/v1/conversions')),
    'https://api.example.com/v1/conversions',
  );
});

test('resolveApiUrl falls back to the default when the meta tag is missing or empty', () => {
  assert.equal(resolveApiUrl(fakeDocument()), API_URL);
  assert.equal(resolveApiUrl(fakeDocument('')), API_URL);
  assert.equal(resolveApiUrl(undefined), API_URL);
});
