/** Which parts of Plank are fixed. Always derived from completed levels, never stored. */
const FIXED_BY_LEVEL = {
  /** Buttons share one shape, color and label rule. */
  buttons: 1,
  /** Header, links, tags and progress bars use the one brand color. */
  brandColor: 2,
  /** Toast, banner and modal are used for the right messages. */
  messages: 3,
  /** The search box is one shared part. */
  search: 4,
  /** One date format, a red Delete and a small button size. */
  audit: 8,
  /** Words and errors are clear and consistent. */
  copy: 9,
  /** Colors work in both themes, and status has an icon and text. */
  color: 10,
  /** Gaps come from the spacing scale, and columns fit the width. */
  spacing: 11,
  /** Four text sizes and one icon style. */
  type: 12,
  /** Selected, focus, loading and disabled states are visible. */
  componentStates: 13,
} as const;

export type LookFlag = keyof typeof FIXED_BY_LEVEL;
export type PlankLook = Readonly<Record<LookFlag, boolean>>;

export const LOOK_FLAGS = Object.keys(FIXED_BY_LEVEL) as LookFlag[];

export function getPlankLook(completedLevels: readonly number[]): PlankLook {
  return Object.fromEntries(
    LOOK_FLAGS.map((flag) => [
      flag,
      completedLevels.includes(FIXED_BY_LEVEL[flag]),
    ]),
  ) as PlankLook;
}
