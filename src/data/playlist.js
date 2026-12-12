// Playlist do mini player.
// `src` aceita caminhos locais em public/assets/audio/ ou URLs HTTPS diretas para arquivos de áudio.
// Para streams, prefira links diretos e estáveis de MP3, OGG ou AAC (não páginas de player/embed).
// Registre a licença e os créditos da faixa na propriedade `credit` antes de publicar.
export const playlist = [
  {
    title: {
      pt: 'LO-FI / FOCUS',
      en: 'LO-FI / FOCUS',
      es: 'LO-FI / FOCUS',
    },
    src: './assets/audio/zephiramusic-lo-fi-581502.mp3',
    type: 'local',
    credit: 'Arquivo fornecido pela usuária; origem e licença pendentes de confirmação.',
  },
  {
    title: {
      pt: 'Luz da janela · loop original',
      en: 'Window light · original loop',
      es: 'Luz de ventana · loop original',
    },
    src: './assets/audio/window-light.mp3',
    type: 'local',
    credit: 'Composição original do protótipo KJ.',
  },
  {
    title: {
      pt: 'Mesa tranquila · loop original',
      en: 'Quiet desk · original loop',
      es: 'Escritorio tranquilo · loop original',
    },
    src: './assets/audio/late-desk.mp3',
    type: 'local',
    credit: 'Composição original do protótipo KJ.',
  },
  // Exemplo de faixa remota direta (adicione seus próprios metadados e licença):
  // {
  //   title: { pt: 'Faixa ambiente', en: 'Ambient track', es: 'Pista ambiental' },
  //   src: 'https://servidor.example/audio/ambient.mp3',
  //   type: 'stream',
  //   credit: 'Artista · título · origem · licença',
  // },
];
