const DEFAULT_API_URL = 'http://localhost:3000/api/v1/conversions';

// globalThis.document é usado para que o módulo também carregue no Node (testes), onde document não existe.
export function resolveApiUrl(doc) {
  return doc?.querySelector('meta[name="api-url"]')?.content || DEFAULT_API_URL;
}

export const API_URL = resolveApiUrl(globalThis.document);

export const DOWNLOAD_FILE_NAME = 'dspace-conversion.zip';

export const MESSAGES = {
  invalidFileType: 'Arquivo inválido. Selecione um arquivo .xml',
  processing: 'Processando conversão...',
  convertingButton: 'Convertendo...',
  processingTitle: 'Processando...',
  success: 'Seu arquivo foi convertido com sucesso. Clique no botão abaixo para baixar.',
  successTitle: '✅ Sucesso!',
  errorTitle: '❌ Erro',
  unknownError: 'Erro desconhecido na conversão',
  requestError: 'Erro na requisição',
};
