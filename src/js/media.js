const MEDIA_SELECTOR = 'img, video';

export function initMediaLoading(root = document) {
  root.querySelectorAll(MEDIA_SELECTOR).forEach((media) => {
    if (media.dataset.mediaState) return;

    if (isMediaReady(media)) {
      setMediaState(media, 'loaded');
      return;
    }

    setMediaState(media, 'loading');
    const readyEvent = media instanceof HTMLVideoElement ? 'loadeddata' : 'load';

    media.addEventListener(readyEvent, () => setMediaState(media, 'loaded'), { once: true });
    media.addEventListener('error', () => setMediaState(media, 'error'), { once: true });
  });
}

export function isMediaReady(media) {
  if (media instanceof HTMLImageElement) return media.complete && media.naturalWidth > 0;
  if (media instanceof HTMLVideoElement) return media.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA;
  return true;
}

export function setMediaState(media, state) {
  media.dataset.mediaState = state;

  if (state === 'loading') media.setAttribute('aria-busy', 'true');
  else media.removeAttribute('aria-busy');
}
