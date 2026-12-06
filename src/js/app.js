import { convertInputForms } from './api/conversionClient.js';
import { MESSAGES, readApiUrl } from './config.js';
import { createFileField } from './ui/fileField.js';
import { createResultPanel } from './ui/resultPanel.js';

const apiUrl = readApiUrl(import.meta.env);
const form = document.getElementById('upload-form');
const submitButton = document.getElementById('submit-button');
const idleButtonLabel = submitButton.textContent;

const fileField = createFileField({
  dropZone: document.getElementById('drop-zone'),
  input: document.getElementById('file-input'),
  nameOutput: document.getElementById('file-name'),
});

const resultPanel = createResultPanel({
  panel: document.getElementById('result'),
  title: document.getElementById('result-title'),
  message: document.getElementById('result-message'),
  downloadLink: document.getElementById('download-link'),
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const file = fileField.getSelectedFile();

  submitButton.disabled = true;
  submitButton.textContent = MESSAGES.convertingButton;
  resultPanel.showLoading(MESSAGES.processing);

  try {
    const blob = await convertInputForms(file, { apiUrl });
    resultPanel.showSuccess(blob);
  } catch (error) {
    resultPanel.showError(error.message);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = idleButtonLabel;
  }
});
