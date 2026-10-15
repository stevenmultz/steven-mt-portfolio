export const COLORS = {
  /** ASCII renderer foreground — both modes use primary blue */
  ASCII_DARK: 'var(--color-primary)',
} as const;

export const HEX = {
  WHITE: 0xFFFFFF,
  BLACK: 0x0A0A0A,
  BLUE: 0x0047FF,
  SILVER: 0xB4B8C5,
} as const;

export const RGB = {
  WHITE: '255, 255, 255',
  BLACK: '10, 10, 10',
  BLUE: '0, 71, 255',
  SILVER: '180, 184, 197',
} as const;

/**
 * CSS filter string to convert any PNG/WebP logo to white.
 * Used by ClientsSection, WorksSection (card logo), and custom cursor.
 * Single source of truth — update here to change all logo tints at once.
 */
export const FILTER_IVORY =
  'brightness(0) invert(96%) sepia(4%) saturate(400%) hue-rotate(350deg)';

/**
 * Cursor ghost filter variants — used by WorksSection floating logo cursor.
 * Extends FILTER_IVORY with a drop-shadow for depth.
 */
export const FILTER_IVORY_CURSOR =
  `${FILTER_IVORY} drop-shadow(0px 5px 10px rgba(0,0,0,0.5))`;

/**
 * Filter for logos that use invertLogo=true (dark logos on dark bg).
 * Inverts to near-white then adds a glow shadow.
 */
export const FILTER_INVERT_CURSOR =
  `brightness(0) invert(1) drop-shadow(0px 5px 10px rgba(${RGB.WHITE},0.5))`;
