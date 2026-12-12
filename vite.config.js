import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const page = (file) => fileURLToPath(new URL(file, import.meta.url));

// Caminhos relativos permitem publicar no GitHub Pages em /kj-portfolio/ e também testar em subdiretórios.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: page('./index.html'),
        doacao: page('./doacao-de-alimentos.html'),
        realeza: page('./realeza-indiana.html'),
        fakefraud: page('./projeto-fake-fraud.html'),
        ecoviva: page('./projeto-ecoviva.html'),
        sonois: page('./projeto-so-nois.html'),
      },
    },
  },
});
