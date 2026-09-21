export const COLORS = {
  /** ASCII renderer foreground — both modes use primary blue */
  ASCII_DARK: 'var(--color-primary)',
} as const;

/**
 * CSS filter string to convert any PNG/WebP logo to ivory (#F7F5F0).
 * Used by ClientsSection, WorksSection (card logo), and custom cursor.
 * Single source of truth — update here to change all logo tints at once.
 */
export const FILTER_IVORY =
  'brightness(0) invert(96%) sepia(4%) saturate(400%) hue-rotate(350deg)';

