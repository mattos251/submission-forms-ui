// Recebe o objeto de ambiente (import.meta.env no build) para manter o módulo testável no Node.
export function readApiUrl(env) {
  const apiUrl = env?.VITE_API_URL;
  if (!apiUrl) {
    throw new Error('VITE_API_URL não definida. Copie .env.example para .env e preencha a URL da API.');
  }
  return apiUrl;
}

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
