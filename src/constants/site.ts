export const BASE_URL = 'https://stevenmulya.com';

/** Canonical studio name — single source of truth to avoid scattered 'MULAWORKS' strings */
export const STUDIO_NAME = 'MULAWORKS';

/**
 * Centralized section anchor IDs.
 * Used by Navbar links, in-page jump links, and any scroll-to logic.
 * Change once here — propagates everywhere.
 */
export const SECTION_IDS = {
  HOME: 'home',
  ABOUT: 'about',
  CLIENTS: 'clients',
  OVERVIEW: 'overview',
  SERVICES: 'services',
  PROJECTS: 'projects',
  CONTACT: 'contact',
} as const;
