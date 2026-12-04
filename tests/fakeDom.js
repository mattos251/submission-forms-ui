// Elemento DOM mínimo para testar componentes de UI sem navegador.
export function fakeElement() {
  const classes = new Set();
  const listeners = {};
  return {
    classList: {
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      contains: (name) => classes.has(name),
    },
    addEventListener(type, handler) {
      (listeners[type] ??= []).push(handler);
    },
    dispatch(type, event = {}) {
      (listeners[type] ?? []).forEach((handler) => handler(event));
    },
    textContent: '',
    replaceChildren(...children) {
      this.children = children;
    },
  };
}

// Document falso apenas para document.createElement, usado pelo resultPanel.
export function withFakeDocument(run) {
  const previous = globalThis.document;
  globalThis.document = { createElement: () => fakeElement() };
  try {
    return run();
  } finally {
    globalThis.document = previous;
  }
}
