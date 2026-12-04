import { MESSAGES } from '../config.js';
import { formatFileSize } from '../utils/format.js';

const DRAGGING_CLASS = 'is-dragging';

function isXmlFile(file) {
  return file.name.toLowerCase().endsWith('.xml');
}

export function createFileField({ dropZone, input, nameOutput }) {
  let dragDepth = 0;

  dropZone.addEventListener('dragenter', () => {
    dragDepth += 1;
    dropZone.classList.add(DRAGGING_CLASS);
  });

  dropZone.addEventListener('dragover', (event) => {
    event.preventDefault();
    dropZone.classList.add(DRAGGING_CLASS);
  });

  dropZone.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      dropZone.classList.remove(DRAGGING_CLASS);
    }
  });

  dropZone.addEventListener('drop', (event) => {
    event.preventDefault();
    dragDepth = 0;
    dropZone.classList.remove(DRAGGING_CLASS);

    const file = event.dataTransfer.files[0];
    if (!file) {
      return;
    }

    if (!isXmlFile(file)) {
      input.value = '';
      nameOutput.textContent = MESSAGES.invalidFileType;
      return;
    }

    input.files = event.dataTransfer.files;
    renderFileName();
  });

  input.addEventListener('change', renderFileName);

  function getSelectedFile() {
    return input.files[0] ?? null;
  }

  function renderFileName() {
    const file = getSelectedFile();
    nameOutput.textContent = file ? `✓ ${file.name} (${formatFileSize(file.size)})` : '';
  }

  return { getSelectedFile };
}
