const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Path inside the site, with the GitHub Pages base. */
export const href = (path = '') => `${base}/${path}`;
export const absolute = (path = '') => new URL(href(path), import.meta.env.SITE).href;

export const links = {
  email: 'munther.amer369@gmail.com',
  telegramBot: 'https://t.me/VortiqAppBot',
  releases: 'https://github.com/Munther007/vortiq/releases',
  /** Set this once the app is live on Google Play: the store button turns into a real link. */
  googlePlay: null as string | null,
};
