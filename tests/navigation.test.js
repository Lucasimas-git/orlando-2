import { afterEach, describe, expect, it, vi } from 'vitest';
import { LINKS } from '../src/js/config.js';
import { initNavigation, initWhatsappLinks } from '../src/js/navigation.js';

const originalFranguinn = LINKS.franguinn.whatsapp;

afterEach(() => {
  LINKS.franguinn.whatsapp = originalFranguinn;
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('navegação', () => {
  it('desativa WhatsApp quando o número oficial não existe', () => {
    LINKS.franguinn.whatsapp = null;
    document.body.innerHTML = `
      <a href="#" data-wa="franguinn">Pedir agora</a>
      <p data-whatsapp-notice>Configuração pendente</p>
    `;

    initWhatsappLinks(document);

    const link = document.querySelector('[data-wa]');
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.classList.contains('is-disabled')).toBe(true);
    expect(document.querySelector('[data-whatsapp-notice]').hidden).toBe(false);
    expect(link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))).toBe(false);
  });

  it('habilita WhatsApp com isolamento da nova aba', () => {
    LINKS.franguinn.whatsapp = '5511999999999';
    document.body.innerHTML = `
      <a href="#" data-wa="franguinn">Pedir agora</a>
      <p data-whatsapp-notice>Configuração pendente</p>
    `;

    initWhatsappLinks(document);

    const link = document.querySelector('[data-wa]');
    expect(link.href).toContain('https://wa.me/5511999999999');
    expect(link.target).toBe('_blank');
    expect(link.rel).toBe('noopener noreferrer');
    expect(link.hasAttribute('aria-disabled')).toBe(false);
    expect(document.querySelector('[data-whatsapp-notice]').hidden).toBe(true);
  });

  it('rola para âncoras internas respeitando o cabeçalho', () => {
    document.body.innerHTML = `
      <header class="page-nav"><a href="#destino">Ir</a></header>
      <main id="destino"></main>
    `;
    const nav = document.querySelector('.page-nav');
    const destination = document.querySelector('#destino');
    Object.defineProperty(nav, 'offsetHeight', { value: 80 });
    vi.spyOn(destination, 'getBoundingClientRect').mockReturnValue({ top: 300 });
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });

    initNavigation(document);
    document.querySelector('a').click();

    expect(scrollTo).toHaveBeenCalledWith({ top: 208, behavior: 'auto' });
    expect(window.location.hash).toBe('#destino');
  });
});
