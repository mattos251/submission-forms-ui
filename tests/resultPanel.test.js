import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { createResultPanel } from '../src/js/ui/resultPanel.js';
import { MESSAGES, DOWNLOAD_FILE_NAME } from '../src/js/config.js';
import { fakeElement, withFakeDocument } from './fakeDom.js';

function setup() {
  const panel = fakeElement();
  const title = fakeElement();
  const message = fakeElement();
  const downloadLink = fakeElement();
  const resultPanel = createResultPanel({ panel, title, message, downloadLink });
  return { panel, title, message, downloadLink, resultPanel };
}

test('showLoading shows the loading state and hides the download link', () => {
  withFakeDocument(() => {
    const { panel, message, downloadLink, resultPanel } = setup();

    resultPanel.showLoading(MESSAGES.processing);

    assert.equal(panel.classList.contains('loading'), true);
    assert.equal(panel.classList.contains('show'), true);
    assert.equal(message.textContent, MESSAGES.processing);
    assert.equal(downloadLink.hidden, true);
  });
});

test('showSuccess enables the download link for the blob', () => {
  withFakeDocument(() => {
    mock.method(URL, 'createObjectURL', () => 'blob:converted');
    const { panel, downloadLink, resultPanel } = setup();

    resultPanel.showSuccess(new Blob(['zip']));

    assert.equal(panel.classList.contains('success'), true);
    assert.equal(downloadLink.href, 'blob:converted');
    assert.equal(downloadLink.download, DOWNLOAD_FILE_NAME);
    assert.equal(downloadLink.hidden, false);
    mock.restoreAll();
  });
});

test('showError shows the message and hides the download link', () => {
  withFakeDocument(() => {
    const { panel, message, downloadLink, resultPanel } = setup();

    resultPanel.showError('XML inválido');

    assert.equal(panel.classList.contains('error'), true);
    assert.equal(message.textContent, 'XML inválido');
    assert.equal(downloadLink.hidden, true);
  });
});

test('leaving a successful result revokes its object URL', () => {
  withFakeDocument(() => {
    mock.method(URL, 'createObjectURL', () => 'blob:converted');
    const revoke = mock.method(URL, 'revokeObjectURL', () => {});
    const { resultPanel } = setup();

    resultPanel.showSuccess(new Blob(['zip']));
    resultPanel.showError('falhou');

    assert.equal(revoke.mock.callCount(), 1);
    assert.equal(revoke.mock.calls[0].arguments[0], 'blob:converted');
    mock.restoreAll();
  });
});
