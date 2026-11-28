import { extendTailwindMerge } from "tailwind-merge";

/**
 * twMerge configured with the project's custom font sizes (--text-* in @theme).
 * Without this, tailwind-merge may treat classes like `text-label-large`
 * as text colors and remove them when merged with `text-white`.
 *
 * Custom colors (--color-*) need no configuration.
 * When you add a new --text-* size in the CSS, add its name here too.
 */
export const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        // Display
        "display-medium",

        // Heading
        "h1",
        "h2",
        "h3",
        "h3-2",

        // Body
        "body-large",
        "body-medium",
        "body-medium-2",
        "body-medium-3",
        "body-small",
        "body-small-2",

        // Label
        "label-large",
        "label-medium",
        "label-medium-2",

        // Caption
        "caption",
        "caption-2",

        // Micro
        "micro",
        "micro-2",
        "micro-3",
        "micro-4",
        "micro-5",
      ],
    },
  },
});
