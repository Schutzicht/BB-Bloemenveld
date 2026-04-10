export const languages = {
  nl: 'NL',
  en: 'EN',
  de: 'DE',
};

export const defaultLang = 'nl';

export const routes = {
  de: {
    'de-bb': 'das-bb',
    'omgeving': 'umgebung',
    'over-ons': 'ueber-uns',
    'contact': 'kontakt',
    'reserveren': 'reservieren',
  },
  en: {
    'de-bb': 'the-bb',
    'omgeving': 'surroundings',
    'over-ons': 'about-us',
    'contact': 'contact',
    'reserveren': 'reservation',
  }
} as const;

export const ui = {
  nl: {
    'nav.home': 'Home',
    'nav.bb': 'De B&B',
    'nav.omgeving': 'Omgeving',
    'nav.over-ons': 'Over ons',
    'nav.contact': 'Contact',
    'nav.reserveren': 'Reserveren',
  },
  en: {
    'nav.home': 'Home',
    'nav.bb': 'The B&B',
    'nav.omgeving': 'Surroundings',
    'nav.over-ons': 'About us',
    'nav.contact': 'Contact',
    'nav.reserveren': 'Reservation',
  },
  de: {
    'nav.home': 'Home',
    'nav.bb': 'Das B&B',
    'nav.omgeving': 'Umgebung',
    'nav.over-ons': 'Über uns',
    'nav.contact': 'Kontakt',
    'nav.reserveren': 'Reservieren',
  },
} as const;

