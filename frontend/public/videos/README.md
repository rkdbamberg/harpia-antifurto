# Vídeos para Protótipo de Monitoramento

Esta pasta contém os vídeos MPEG usados para simular as câmeras no protótipo do sistema Harpia Antifurto.

## Como adicionar vídeos:

1. **Formato**: Use vídeos no formato MP4 (compatível com HTML5)
2. **Nomes dos arquivos**:
   - `camera1.mp4` - Câmera Principal - Entrada
   - `camera2.mp4` - Câmera Lateral - Jardim
   - `camera3.mp4` - Câmera Interna - Sala
   - `camera4.mp4` - Câmera Fundos - Garagem

## Vídeos de exemplo:

Você pode baixar vídeos de exemplo gratuitos de:
- Pexels (https://www.pexels.com/search/videos/security%20camera/)
- Pixabay (https://pixabay.com/videos/search/security%20camera/)
- Unsplash (https://unsplash.com/s/photos/security-camera)

## Notas técnicas:

- **Duração**: Vídeos curtos (10-30 segundos) em loop funcionam melhor
- **Resolução**: 720p ou 1080p para boa qualidade
- **Codec**: H.264 para máxima compatibilidade
- **Tamanho**: Mantenha arquivos pequenos para carregamento rápido

## Desenvolvimento:

Durante o desenvolvimento, se os vídeos não estiverem disponíveis, o sistema mostrará um indicador de carregamento e fallback gracioso.