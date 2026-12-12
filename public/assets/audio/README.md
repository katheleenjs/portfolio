# Áudio local e streams do KJ Player

O mini player inicia pausado, com volume-alvo inicial de 35% e fade-in suave ao tocar. A playlist tem três faixas:

- **LO-FI / FOCUS:** áudio local `zephiramusic-lo-fi-581502.mp3`, fornecido pela usuária. A origem e a licença ainda precisam ser confirmadas antes da publicação.
- **Luz da janela · loop original:** áudio local `window-light.mp3`.
- **Mesa tranquila · loop original:** áudio local `late-desk.mp3`.

## Onde encontrar música

- **Pixabay Music:** https://pixabay.com/music/ — consulte a licença vigente de cada conteúdo e guarde a página da faixa e uma cópia dos termos aplicáveis. O resumo da licença informa que o conteúdo pode ser usado gratuitamente e sem atribuição obrigatória, mas também lista usos proibidos, incluindo redistribuição do conteúdo isoladamente.
- **Free Music Archive:** https://freemusicarchive.org/ — a licença é específica por faixa. Para um portfólio público/profissional, confira se a licença permite uso comercial; CC BY e CC BY-SA permitem uso comercial com atribuição, enquanto CC BY-NC é restrita a usos não comerciais. CC BY-ND não permite publicar versões modificadas.

**Atenção:** “gratuito”, “royalty-free” e “sem copyright” não significam a mesma coisa. Antes de publicar, leia a licença da faixa individual, verifique se ela permite incorporação em um site/portfólio e cumpra os créditos exigidos. Não use links de streaming de terceiros sem permissão para incorporação/hotlink; hospedar localmente só muda a forma de entrega, não os direitos de uso.

O player permite navegar pelas três faixas disponíveis. Não inicia áudio automaticamente.

## Como adicionar as faixas

1. Confirme a origem e a licença do áudio Focus antes de publicar.
2. Em `src/data/playlist.js`, registre somente créditos e licenças confirmados caso a playlist seja alterada. Para uma URL remota, use somente um link HTTPS direto autorizado.
4. Rode `npm run validate` para verificar caminhos locais, URLs, traduções e assets.

O player aceita arquivos locais compatíveis e URLs HTTPS diretas para arquivos MP3, OGG ou AAC. Não use páginas de player nem links que não permitam acesso direto. O servidor remoto também precisa permitir acesso público ao arquivo.

