import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatFileSize } from '../src/js/utils/format.js';

test('formatFileSize shows kilobytes below one megabyte', () => {
  assert.equal(formatFileSize(0), '0.00 KB');
  assert.equal(formatFileSize(1024), '1.00 KB');
  assert.equal(formatFileSize(1536), '1.50 KB');
});

test('formatFileSize shows megabytes from one megabyte upward', () => {
  assert.equal(formatFileSize(1024 * 1024), '1.00 MB');
  assert.equal(formatFileSize(10 * 1024 * 1024), '10.00 MB');
  assert.equal(formatFileSize(1.5 * 1024 * 1024), '1.50 MB');
});
