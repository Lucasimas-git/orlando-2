import { describe, expect, it } from 'vitest';
import { initMediaLoading, isMediaReady, setMediaState } from '../src/js/media.js';

describe('estado de carregamento de mídia', () => {
  it('expõe skeleton enquanto uma imagem carrega e o remove no load', () => {
    document.body.innerHTML = '<img src="/produto.webp" alt="Produto" />';
    const image = document.querySelector('img');

    initMediaLoading(document);
    expect(image.dataset.mediaState).toBe('loading');
    expect(image.getAttribute('aria-busy')).toBe('true');

    image.dispatchEvent(new Event('load'));
    expect(image.dataset.mediaState).toBe('loaded');
    expect(image.hasAttribute('aria-busy')).toBe(false);
  });

  it('marca erro sem manter aria-busy', () => {
    const image = document.createElement('img');
    setMediaState(image, 'error');
    expect(image.dataset.mediaState).toBe('error');
    expect(image.hasAttribute('aria-busy')).toBe(false);
  });

  it('trata elementos que não são imagem ou vídeo como prontos', () => {
    expect(isMediaReady(document.createElement('div'))).toBe(true);
  });

  it('reconhece vídeo que já possui frame disponível', () => {
    const video = document.createElement('video');
    Object.defineProperty(video, 'readyState', { value: HTMLMediaElement.HAVE_CURRENT_DATA });
    expect(isMediaReady(video)).toBe(true);
  });
});
