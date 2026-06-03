/**
 * Configurações do Sistema Harpia Antifurto
 */
export const SYSTEM_CONFIG = {
  name: 'Harpia Antifurto',
  fullName: 'Sistema Harpia de Monitoramento Antifurto',
  description: 'Sistema de vigilância e segurança residencial',
  version: '1.0.0-prototype',
  author: 'Equipe Harpia',
  year: new Date().getFullYear()
}

/**
 * Configurações de API (para quando o backend estiver disponível)
 */
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 10000
}

/**
 * Configurações de câmeras para o protótipo
 */
export const CAMERA_CONFIG = {
  maxCameras: 12,
  defaultVideoFormat: 'mp4',
  supportedFormats: ['mp4', 'webm', 'ogg'],
  refreshInterval: 30000 // 30 segundos
}