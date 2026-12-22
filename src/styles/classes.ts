// Groups of Tailwind classes that more than one component uses. Change a group here and every
// place that uses it follows.
//
// Write every class out in full. Tailwind finds classes by reading this file as plain text, so a
// class put together from pieces (`'text-' + size`) would get no styling.

const focusWidth = 'focus-visible:outline-2';

/** The line drawn around a link or button when it is reached with the keyboard. Pair with a `focusColor`. */
export const focusRing = {
  /** Touching the element. */
  flush: focusWidth,
  /** A small gap: buttons, menu items and links inside a sentence. */
  near: `${focusWidth} focus-visible:outline-offset-2`,
  /** A wider gap: links standing on their own, and videos. */
  far: `${focusWidth} focus-visible:outline-offset-4`,
};

/** Colours for `focusRing`. `dark` is for the off-white sections, where the other two are too faint. */
export const focusColor = {
  light: 'focus-visible:outline-teal-300',
  base: 'focus-visible:outline-teal-400',
  dark: 'focus-visible:outline-teal-700',
};

/** Small capital-letter label above a heading. Add a text colour. */
export const eyebrow = 'text-sm font-semibold uppercase tracking-[0.2em]';

/** Main heading of a page or of a home page section. */
export const sectionHeading =
  'font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl';

/** Smaller heading inside a section, such as the title of a card. Add a text size. */
export const subheading = 'font-display font-semibold leading-snug tracking-tight';

/** Solid teal button. Add the side padding: `px-8`, except on the booking button in the contact section. */
export const primaryButton = `rounded-full bg-teal-400 py-4 text-base font-semibold text-navy-950 transition hover:bg-teal-300 ${focusRing.near} ${focusColor.light}`;

/** Width and spacing of a full home page section. */
export const sectionContainer = 'mx-auto max-w-6xl px-6 py-24 sm:py-32';
