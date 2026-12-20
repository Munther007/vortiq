/** Language codes, in menu order. The code is also the address: /vortiq/fr/ (Arabic lives at the root). */
export const locales = ['ar', 'en', 'fr', 'de', 'zh', 'pt', 'fa'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ar';
/** Holds only the code of the language the visitor picked. */
export const languageCookie = 'vortiq_lang';

export const localeNames: Record<Locale, string> = {
  ar: 'العربية',
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  zh: '简体中文',
  pt: 'Português',
  fa: 'فارسی',
};

/** Path of a page in a language, e.g. ('fr', 'terms.html') → "fr/terms.html". */
export const localePath = (locale: Locale, page = '') => (locale === defaultLocale ? page : `${locale}/${page}`);

/** getStaticPaths() for the pages under src/pages/[locale]. */
export const localeRoutes = () => locales.filter((l) => l !== defaultLocale).map((locale) => ({ params: { locale } }));
