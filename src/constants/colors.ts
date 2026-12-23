export const HEX = {
  WHITE: 0xFFFFFF,
  BLACK: 0x000000,
  CHARCOAL: 0x1A1A1A,
  PEARL_EYE: 0xFFFFFF,
  BLUE: 0x0047FF,
  SILVER: 0xA3A3A3,
} as const;

/**
 * CSS filter string to convert any PNG/WebP logo to white.
 * Used by ClientsSection, WorksSection (card logo), and custom cursor.
 * Single source of truth — update here to change all logo tints at once.
 */
export const FILTER_IVORY =
  'brightness(0) invert(100%)';

/**
 * Cursor ghost filter variants — used by WorksSection floating logo cursor.
 * Extends FILTER_IVORY with a drop-shadow for depth.
 */
export const FILTER_IVORY_CURSOR =
  `${FILTER_IVORY} drop-shadow(0px 5px 10px rgba(0,0,0,0.5))`;
