# KJ Portfolio — Desktop Edition

Meu portfólio autoral. A Home funciona como um desktop pessoal: wallpaper ilustrado, projetos em formato de aplicativos, janelas de detalhes e atalhos para Jornada, Diário e Contato.

## Conteúdo

- **Projetos principais:** Fake Fraud, EcoViva, SN e Realeza Indiana. Doação de alimentos aparece em Outros projetos. Pet Lar não faz parte desta versão.
- **Realeza Indiana:** página de apresentação em construção. Detalhes de escopo, contribuição, decisões e resultados serão incluídos após a documentação ser confirmada.
- **Now:** status atual editável em `src/data/now.js` (PT/EN/ES).
- **Mini player:** dois loops instrumentais originais, com Play/Pause, próxima faixa, volume inicial de 35% e fade-in. Começa pausado e nunca usa autoplay; aceita arquivos locais ou URLs diretas HTTPS.
- **Resumo para recrutadores:** Problema/contexto, papel, ferramentas e impacto/aprendizado nas janelas dos aplicativos e nos três estudos de caso.
- **Contato:** copiar e-mail com feedback visual e mensagem traduzida.
- **Leitura:** barra de progresso no topo.
- **Sandbox:** pequenos experimentos de interface e estados interativos.
- **Colophon:** créditos técnicos e paleta no rodapé.
- **Stickers:** cinco SVGs decorativos distribuídos entre Hero e Diário, arrastáveis em desktop com mouse/trackpad, limites da seção e botão para reorganizar; ficam estáticos em mobile e com movimento reduzido.
- **Scroll reveal:** IntersectionObserver com entrada suave, stagger entre irmãos e fallback que mantém o conteúdo visível.

## Identidade visual

- Creme `#F5F0E7`
- Preto `#202020`
- Azul cobalto `#2949CE`
- Rosa `#E9A6B5`
- Areia `#D9CBB5`
- Títulos: Syne; corpo: Plus Jakarta Sans; metadados: JetBrains Mono.

## Idiomas e temas

- Português brasileiro, inglês e espanhol, sem recarregar a página.
- Tema claro e escuro com persistência.
- Conteúdo dos widgets, controles, mensagens de feedback e títulos do player também acompanha o idioma.

## Mini player e playlist

Os loops de demonstração em `public/assets/audio/` foram sintetizados originalmente para este portfólio; não usam samples de músicas comerciais. Para trocar ou acrescentar faixas:

1. Coloque os arquivos autorizados em `public/assets/audio/`.
2. Edite `src/data/playlist.js` com título localizado e caminho relativo.

Exemplo:

```js
{
  title: { pt: 'Minha faixa', en: 'My track', es: 'Mi pista' },
  src: './assets/audio/minha-faixa.mp3'
}
```

O player permanece pausado até a pessoa clicar em Play.

## Executar localmente

```bash
npm install
npm run dev
```

## Validar e gerar build

```bash
npm run validate
npm run build
npm test
```

## Arquivos de configuração

- `src/data/now.js`: texto do status atual.
- `src/data/playlist.js`: faixas locais do mini player.
- `src/i18n/pt.js`, `en.js`, `es.js`: traduções da Home e dos widgets.
- `public/casos/src/i18n.js`: traduções legadas e semânticas dos estudos de caso.
- `src/styles/extras.css`: player, Now, TL;DR, Sandbox, feedback e Colophon.

## Observações

- O texto do widget Now é editável em `src/data/now.js`; ajuste-o quando seu foco atual mudar.
- A playlist aceita streams HTTPS diretos, mas a lista padrão mantém os dois loops originais locais para evitar dependência externa e links de áudio sem licença confirmada.
- As imagens pessoais/gatos e alguns materiais da atividade de doação continuam dependendo dos arquivos reais que você decidir incluir.
- O resumo do Fake Fraud não afirma uma quantidade de fluxos, pois esse número não está confirmado no material disponível.
- O build de produção precisa ser executado em um ambiente com as dependências npm instaladas.
