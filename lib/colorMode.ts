export type ColorMode = 'light' | 'dark';

const STORAGE_KEY = 'truscares-color-mode';
const MEDIA_QUERY = '(prefers-color-scheme: dark)';

const listeners = new Set<() => void>();

function readMode(): ColorMode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // ignore
  }
  return window.matchMedia(MEDIA_QUERY).matches ? 'dark' : 'light';
}

export function getSnapshot(): ColorMode {
  return readMode();
}

export function getServerSnapshot(): ColorMode {
  return 'light';
}

export function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  const media = window.matchMedia(MEDIA_QUERY);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  media.addEventListener('change', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
    media.removeEventListener('change', callback);
  };
}

function setColorMode(next: ColorMode) {
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore
  }
  listeners.forEach((notify) => notify());
}

export function toggleColorMode() {
  setColorMode(readMode() === 'light' ? 'dark' : 'light');
}
