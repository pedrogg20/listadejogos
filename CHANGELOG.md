# Changelog

Todas as atualizações e modificações do projeto **Lista de Jogos** realizadas nesta sessão (2026-12-19).

## [0.4.0] - Layout em Cards com Botões de Lojas
- Alterado o layout em [styles.css](styles.css) e [app.js](app.js) para grade de cards verticais baseada no rascunho fornecido:
  - Imagem do jogo no topo do card (`16:9` com `object-fit: contain`).
  - Título, plataforma e quantidade de jogadores no meio.
  - Três botões na base do card para **PS**, **Steam** e **Xbox**.

## [0.3.0] - Correção de Proporção das Imagens
- Ajustado `.game-thumb` em [styles.css](styles.css) para proporção quadrada (`1:1`) e `object-fit: contain`, evitando cortes nas capas da PlayStation Store e nos banners da Steam.

## [0.2.0] - Imagens Reais dos Jogos
- Adicionadas as URLs das imagens reais de todos os 11 jogos em [games.json](games.json) (PlayStation Store CDN, Steam CDN e Wikimedia Commons).

## [0.1.0] - Estrutura Inicial do Site e Dados
- Clonado o repositório `https://github.com/pedrogg20/listadejogos.git` para a pasta local.
- Criado [games.json](games.json) com os 11 jogos iniciais (8 pagos e 3 grátis), plataformas, quantidade de jogadores e links para a PlayStation Store (`pt-br`).
- Criados [index.html](index.html), [styles.css](styles.css) e [app.js](app.js) em HTML/CSS/JS puro, com seções **Jogos Pagos** e **Jogos Grátis**, barra de busca e filtro por plataforma (**Todos**, **PS5**, **Console/PC**).
- Verificado o carregamento local via servidor HTTP estático (status `200` para todos os arquivos).
