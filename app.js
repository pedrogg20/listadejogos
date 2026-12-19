const state = {
  games: [],
  platform: 'all',
  search: '',
};

const listPagos = document.getElementById('list-pagos');
const listGratis = document.getElementById('list-gratis');
const countPagos = document.getElementById('count-pagos');
const countGratis = document.getElementById('count-gratis');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
}

const savedTheme =
  localStorage.getItem('theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

function getInitials(title) {
  return title
    .split(/\s+/)
    .slice(0, 3)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

function createGameCard(game) {
  const card = document.createElement('article');
  card.className = 'game-card';

  const thumb = document.createElement('div');
  thumb.className = 'game-thumb';

  if (game.imagem) {
    const img = document.createElement('img');
    img.src = game.imagem;
    img.alt = game.titulo;
    img.loading = 'lazy';
    img.onerror = () => {
      thumb.innerHTML = `<span class="thumb-fallback">${getInitials(game.titulo)}</span>`;
    };
    thumb.appendChild(img);
  } else {
    thumb.innerHTML = `<span class="thumb-fallback">${getInitials(game.titulo)}</span>`;
  }

  const info = document.createElement('div');
  info.className = 'game-info';

  const titleLink = document.createElement('a');
  titleLink.className = 'game-title';
  titleLink.href = game.link;
  titleLink.target = '_blank';
  titleLink.rel = 'noopener noreferrer';
  titleLink.textContent = game.titulo;

  const meta = document.createElement('div');
  meta.className = 'game-meta';

  const platformTag = document.createElement('span');
  platformTag.className = 'meta-tag';
  platformTag.textContent = game.plataforma;

  const playersTag = document.createElement('span');
  playersTag.className = 'meta-tag players';
  playersTag.textContent = game.jogadores;

  meta.appendChild(platformTag);
  meta.appendChild(playersTag);

  info.appendChild(titleLink);
  info.appendChild(meta);

  const storeLinks = document.createElement('div');
  storeLinks.className = 'store-links';

  const stores = [{ label: 'PS5', cls: 'ps', url: game.link }];

  if (game.plataforma !== 'PS5') {
    stores.push({
      label: game.pcLink ? 'PC' : 'Steam',
      cls: 'steam',
      url:
        game.pcLink ||
        game.steamLink ||
        `https://store.steampowered.com/search/?term=${encodeURIComponent(game.titulo)}`,
    });

    if (game.epicLink) {
      stores.push({
        label: 'EG',
        cls: 'epic',
        url: game.epicLink,
      });
    }

    if (!game.noXbox) {
      stores.push({
        label: 'Xbox',
        cls: 'xbox',
        url:
          game.xboxLink ||
          `https://www.xbox.com/pt-BR/search?q=${encodeURIComponent(game.titulo)}`,
      });
    }
  }

  stores.forEach((store) => {
    const btn = document.createElement('a');
    btn.className = `store-btn ${store.cls}`;
    btn.href = store.url;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.textContent = store.label;
    storeLinks.appendChild(btn);
  });

  info.appendChild(storeLinks);

  card.appendChild(thumb);
  card.appendChild(info);

  return card;
}

function renderSection(container, countEl, games) {
  container.innerHTML = '';
  countEl.textContent = games.length;

  if (games.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Nenhum jogo encontrado para este filtro.';
    container.appendChild(empty);
    return;
  }

  games.forEach((game) => {
    container.appendChild(createGameCard(game));
  });
}

function render() {
  const query = state.search.trim().toLowerCase();

  const filtered = state.games.filter((game) => {
    const matchesPlatform =
      state.platform === 'all' || game.plataforma === state.platform;
    const matchesSearch =
      !query || game.titulo.toLowerCase().includes(query);
    return matchesPlatform && matchesSearch;
  });

  const pagos = filtered.filter((g) => g.categoria === 'pago');
  const gratis = filtered.filter((g) => g.categoria === 'gratis');

  renderSection(listPagos, countPagos, pagos);
  renderSection(listGratis, countGratis, gratis);
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.platform = btn.dataset.platform;
    render();
  });
});

searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  render();
});

async function init() {
  try {
    const response = await fetch('games.json');
    if (!response.ok) {
      throw new Error(`Erro ao carregar games.json: ${response.status}`);
    }
    state.games = await response.json();
    render();
  } catch (error) {
    console.error(error);
    listPagos.innerHTML =
      '<p class="empty-state">Não foi possível carregar a lista de jogos.</p>';
  }
}

init();
