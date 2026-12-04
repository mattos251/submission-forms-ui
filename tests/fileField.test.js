import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFileField } from '../src/js/ui/fileField.js';
import { MESSAGES } from '../src/js/config.js';
import { fakeElement } from './fakeDom.js';

const xmlFile = { name: 'input-forms.xml', size: 2048 };

function setup() {
  const dropZone = fakeElement();
  const input = fakeElement();
  input.files = [];
  const nameOutput = fakeElement();
  const fileField = createFileField({ dropZone, input, nameOutput });
  return { dropZone, input, nameOutput, fileField };
}

test('getSelectedFile returns null when no file is selected', () => {
  const { fileField } = setup();

  assert.equal(fileField.getSelectedFile(), null);
});

test('selecting a file with the input shows its name and size', () => {
  const { input, nameOutput, fileField } = setup();

  input.files = [xmlFile];
  input.dispatch('change');

  assert.equal(fileField.getSelectedFile(), xmlFile);
  assert.equal(nameOutput.textContent, '✓ input-forms.xml (2.00 KB)');
});

test('dropping a file assigns it to the input and shows its name', () => {
  const { dropZone, input, nameOutput, fileField } = setup();

  dropZone.dispatch('drop', { preventDefault() {}, dataTransfer: { files: [xmlFile] } });

  assert.equal(input.files[0], xmlFile);
  assert.equal(fileField.getSelectedFile(), xmlFile);
  assert.equal(nameOutput.textContent, '✓ input-forms.xml (2.00 KB)');
});

test('dropping a non-XML file rejects it and shows an error', () => {
  const { dropZone, input, nameOutput, fileField } = setup();
  const pdfFile = { name: 'relatorio.pdf', size: 1024 };

  dropZone.dispatch('drop', { preventDefault() {}, dataTransfer: { files: [pdfFile] } });

  assert.equal(input.files.length, 0);
  assert.equal(fileField.getSelectedFile(), null);
  assert.equal(nameOutput.textContent, MESSAGES.invalidFileType);
});

test('dropping an XML file ignores the letter case of its extension', () => {
  const { dropZone, fileField } = setup();
  const upperCaseFile = { name: 'INPUT-FORMS.XML', size: 2048 };

  dropZone.dispatch('drop', { preventDefault() {}, dataTransfer: { files: [upperCaseFile] } });

  assert.equal(fileField.getSelectedFile(), upperCaseFile);
});

test('dropping without files keeps the current selection', () => {
  const { dropZone, input, fileField } = setup();

  dropZone.dispatch('drop', { preventDefault() {}, dataTransfer: { files: [] } });

  assert.equal(input.files.length, 0);
  assert.equal(fileField.getSelectedFile(), null);
});

test('moving the drag over child elements does not flicker the highlight', () => {
  const { dropZone } = setup();

  dropZone.dispatch('dragenter');
  dropZone.dispatch('dragenter');
  dropZone.dispatch('dragleave');
  assert.equal(dropZone.classList.contains('is-dragging'), true);

  dropZone.dispatch('dragleave');
  assert.equal(dropZone.classList.contains('is-dragging'), false);
});

test('dragging over the zone highlights it until the drag leaves or drops', () => {
  const { dropZone } = setup();

  dropZone.dispatch('dragover', { preventDefault() {} });
  assert.equal(dropZone.classList.contains('is-dragging'), true);

  dropZone.dispatch('dragleave');
  assert.equal(dropZone.classList.contains('is-dragging'), false);

  dropZone.dispatch('dragover', { preventDefault() {} });
  dropZone.dispatch('drop', { preventDefault() {}, dataTransfer: { files: [] } });
  assert.equal(dropZone.classList.contains('is-dragging'), false);
});
