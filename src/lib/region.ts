import type { Locale } from '../i18n/locales.ts';

/**
 * Countries whose visitors get one of the site's languages, main language first. A second language is used
 * when the browser also lists it. Countries left out (Belgium, Canada, Turkey…) follow the browser, then English.
 */
const countries: [codes: string, ...languages: Locale[]][] = [
  ['IQ SA KW QA BH AE OM YE JO SY PS EG SD LY MR EH', 'ar'],
  ['MA DZ TN LB', 'ar', 'fr'],
  ['IR AF', 'fa'],
  ['DE AT LI', 'de'],
  ['CH', 'de', 'fr'],
  ['LU', 'fr', 'de'],
  ['FR MC SN CI ML BF NE TG BJ GN GA CG CD CF CM BI MG HT RE YT GP MQ GF PM BL MF NC PF WF', 'fr'],
  ['TD DJ KM', 'fr', 'ar'],
  ['BR PT AO MZ GW ST CV', 'pt'],
  ['CN HK MO TW', 'zh'],
];

/** Not in TypeScript's types yet; Node 22 has the getter, newer versions the method. */
type WithZones = Intl.Locale & { getTimeZones?: () => string[]; timeZones?: string[] };
const zonesOf = (country: string) => {
  const locale = new Intl.Locale(`und-${country}`) as WithZones;
  const zones = locale.getTimeZones?.() ?? locale.timeZones;
  if (!zones?.length) throw new Error(`No time zones for ${country}`);
  return zones;
};

/** Device time zone → languages of that country, e.g. { "Africa/Tunis": ["ar", "fr"] }. Built by Node, sent with the page. */
export const zoneLanguages: Record<string, Locale[]> = Object.fromEntries(
  countries.flatMap(([codes, ...languages]) => codes.split(' ').flatMap(zonesOf).map((zone) => [zone, languages])),
);
