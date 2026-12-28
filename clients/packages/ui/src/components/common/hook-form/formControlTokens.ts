/**
 * Every form control — text input, select, multi select, date picker — draws the same surface.
 * These are theme tokens rather than fixed hex values, so the controls follow the light and the
 * dark theme instead of staying dark on a light page.
 *
 * Keep them here rather than in one of the components: the date picker used to import its
 * background from `LeSelect`, which made a select the accidental owner of the shared look.
 */

/** Surface of the control itself and of the panel it opens. Matches a plain tamagui `Input`. */

export const CONTROL_BACKGROUND = '$background'

/** Placeholder and other "nothing chosen yet" text. */
export const PLACEHOLDER_COLOR = '$placeholderColor'

/** Value text, matching what a plain `Input` renders with. */
export const CONTROL_COLOR = '$color'
