/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard", "stylelint-config-css-modules"],
  rules: {
    "color-no-hex": [
      true,
      { message: "Use a token. Hex colors belong in token files only." },
    ],
    "color-named": "never",
    "function-disallowed-list": [
      ["rgb", "rgba", "hsl", "hsla"],
      { severity: "error" },
    ],
    "selector-class-pattern": [
      "^[a-z][a-zA-Z0-9]*$",
      { message: "Use camelCase class names in CSS Modules." },
    ],
  },
  overrides: [
    {
      // Token files define raw values. Messy files are the deliberately broken Plank styles.
      files: [
        "**/tokens/*.css",
        "**/plank-tokens.css",
        "**/*.messy.module.css",
      ],
      rules: {
        "color-no-hex": null,
        "color-hex-length": null,
        "color-named": null,
        "function-disallowed-list": null,
      },
    },
  ],
};
