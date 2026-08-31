import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cardMatchesFilter, initHeroVideo, initialFilter, initMenuFilter, setupMenu } from '../src/js/menu.js';

function renderMenu() {
  document.body.innerHTML = `
    <a href="#cardapio" data-filter-link="combos">Combos externos</a>
    <section id="cardapio" data-menu>
      <button data-filter="destaque" aria-pressed="true">Destaques</button>
      <button data-filter="combos" aria-pressed="false">Combos</button>
      <article data-cat="destaque">A</article>
      <article data-cat="combos destaque">B</article>
      <p data-menu-empty hidden>Vazio</p>
      <p data-menu-status></p>
    </section>
  `;

  return document.querySelector('[data-menu]');
}

describe('filtro do cardápio', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/franguinn/');
  });

  it('reconhece categorias tokenizadas', () => {
    expect(cardMatchesFilter('combos destaque', 'combos')).toBe(true);
    expect(cardMatchesFilter('combos destaque', 'frango')).toBe(false);
    expect(cardMatchesFilter('combos', 'todos')).toBe(true);
  });

  it('prioriza filtro válido da URL', () => {
    const root = renderMenu();
    const chips = [...root.querySelectorAll('[data-filter]')];
    expect(initialFilter(chips, '?cat=combos')).toBe('combos');
    expect(initialFilter(chips, '?cat=inexistente')).toBe('destaque');
  });

  it('aplica o estado inicial sem alterar a URL e anuncia os resultados', () => {
    const root = renderMenu();
    window.history.replaceState(null, '', '/franguinn/?cat=combos');

    setupMenu(root);

    const [first, second] = root.querySelectorAll('[data-cat]');
    expect(first.hidden).toBe(true);
    expect(second.hidden).toBe(false);
    expect(root.querySelector('[data-filter="combos"]').getAttribute('aria-pressed')).toBe('true');
    expect(root.querySelector('[data-menu-status]').textContent).toBe('1 item no cardápio.');
    expect(window.location.search).toBe('?cat=combos');
  });

  it('troca o filtro por clique e mantém a URL compartilhável', () => {
    const root = renderMenu();
    setupMenu(root);

    root.querySelector('[data-filter="combos"]').click();

    expect(window.location.search).toBe('?cat=combos');
    expect(root.querySelector('[data-menu-status]').textContent).toBe('1 item no cardápio.');
  });

  it('inicializa todos os cardápios encontrados no documento', () => {
    const root = renderMenu();
    initMenuFilter();
    expect(root.querySelector('[data-menu-status]').textContent).toBe('2 itens no cardápio.');
  });

  it('anima a saída quando a Web Animations API está disponível', async () => {
    const root = renderMenu();
    const first = root.querySelector('[data-cat="destaque"]');
    const animation = { cancel: vi.fn(), finished: Promise.resolve() };
    first.animate = vi.fn(() => animation);
    window.matchMedia = vi.fn(() => ({ matches: false }));
    setupMenu(root);

    root.querySelector('[data-filter="combos"]').click();
    await animation.finished;
    await Promise.resolve();

    expect(first.animate).toHaveBeenCalledOnce();
    expect(first.hidden).toBe(true);
  });
});

describe('vídeo do hero', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('inicia mudo, oferece controle de som e pausa fora da tela', async () => {
    document.body.innerHTML = `
      <video id="hero" muted></video>
      <button hidden data-video-sound="hero" aria-pressed="false"></button>
    `;
    const video = document.querySelector('video');
    const button = document.querySelector('button');
    video.muted = true;
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    Object.defineProperty(video, 'paused', { get: () => false });
    window.matchMedia = vi.fn(() => ({ matches: false }));

    let intersectionCallback;
    window.IntersectionObserver = class {
      constructor(callback) {
        intersectionCallback = callback;
      }

      observe() {}
    };

    initHeroVideo();
    expect(button.hidden).toBe(false);
    expect(play).toHaveBeenCalledOnce();

    button.click();
    expect(video.muted).toBe(false);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.getAttribute('aria-label')).toBe('Desativar som do vídeo');

    intersectionCallback([{ isIntersecting: false }]);
    expect(pause).toHaveBeenCalledOnce();
    intersectionCallback([{ isIntersecting: true }]);
    expect(play).toHaveBeenCalledTimes(3);
  });

  it('mantém o pôster estático quando movimento reduzido está ativo', () => {
    document.body.innerHTML = `
      <video id="hero" muted></video>
      <button hidden data-video-sound="hero"></button>
    `;
    const video = document.querySelector('video');
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    window.matchMedia = vi.fn(() => ({ matches: true }));

    initHeroVideo();

    expect(video.autoplay).toBe(false);
    expect(pause).toHaveBeenCalledOnce();
    expect(play).not.toHaveBeenCalled();
    expect(document.querySelector('button').hidden).toBe(true);
  });
});
