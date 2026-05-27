import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],

  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1440px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        background: "var(--color-background)",
        "on-background": "var(--color-on-background)",

        surface: {
          DEFAULT: "var(--color-surface)",
          dim: "var(--color-surface-dim)",
          bright: "var(--color-surface-bright)",
          variant: "var(--color-surface-variant)",
          on: "var(--color-on-surface)",
          "on-variant": "var(--color-on-surface-variant)",
        },

        "surface-container": {
          lowest: "var(--color-surface-container-lowest)",
          low: "var(--color-surface-container-low)",
          DEFAULT: "var(--color-surface-container)",
          high: "var(--color-surface-container-high)",
          highest: "var(--color-surface-container-highest)",
        },

        "inverse-surface": {
          DEFAULT: "var(--color-inverse-surface)",
          on: "var(--color-inverse-on-surface)",
        },

        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          active: "var(--color-primary-active)",
          pressed: "var(--color-primary-pressed)",
          disabled: "var(--color-primary-disabled)",
          container: "var(--color-primary-container)",
          on: "var(--color-on-primary)",
          "on-container": "var(--color-on-primary-container)",
          inverse: "var(--color-inverse-primary)",
        },

        secondary: {
          DEFAULT: "var(--color-secondary)",
          hover: "var(--color-secondary-hover)",
          active: "var(--color-secondary-active)",
          pressed: "var(--color-secondary-pressed)",
          disabled: "var(--color-secondary-disabled)",
          container: "var(--color-secondary-container)",
          on: "var(--color-on-secondary)",
          "on-container": "var(--color-on-secondary-container)",
        },

        tertiary: {
          DEFAULT: "var(--color-tertiary)",
          hover: "var(--color-tertiary-hover)",
          active: "var(--color-tertiary-active)",
          pressed: "var(--color-tertiary-pressed)",
          disabled: "var(--color-tertiary-disabled)",
          container: "var(--color-tertiary-container)",
          on: "var(--color-on-tertiary)",
          "on-container": "var(--color-on-tertiary-container)",
        },

        outline: {
          DEFAULT: "var(--color-outline)",
          variant: "var(--color-outline-variant)",
        },

        error: {
          DEFAULT: "var(--color-error)",
          on: "var(--color-on-error)",
          container: "var(--color-error-container)",
          "on-container": "var(--color-on-error-container)",
        },

        text: {
          primary: "var(--color-on-surface)",
          secondary: "var(--color-on-surface-variant)",
          muted: "var(--color-on-surface-variant)",
        },

        success: {
          DEFAULT: "var(--color-success)",
          on: "var(--color-on-success)",
          container: "var(--color-success-container)",
          "on-container": "var(--color-on-success-container)",
        },

        warning: {
          DEFAULT: "var(--color-warning)",
          on: "var(--color-on-warning)",
          container: "var(--color-warning-container)",
          "on-container": "var(--color-on-warning-container)",
        },

        info: {
          DEFAULT: "var(--color-info)",
          on: "var(--color-on-info)",
          container: "var(--color-info-container)",
          "on-container": "var(--color-on-info-container)",
        },

        tint: "var(--color-surface-tint)",
      },

      fontFamily: {
        base: "var(--font-family-base)",
        mono: "var(--font-family-mono)",
      },

      fontWeight: {
        regular: "var(--font-weight-regular)",
        medium: "var(--font-weight-medium)",
        semibold: "var(--font-weight-semibold)",
        bold: "var(--font-weight-bold)",
        "extra-bold": "var(--font-weight-extra-bold)",
        heavy: "var(--font-weight-heavy)",
      },

      fontSize: {
        "display-xl": ["var(--font-size-display-xl)", { lineHeight: "var(--leading-display-xl)", letterSpacing: "var(--tracking-display-xl)" }],
        "display-md": ["var(--font-size-display-md)", { lineHeight: "var(--leading-display-md)", letterSpacing: "var(--tracking-display-md)" }],
        "heading-xl": ["var(--font-size-heading-xl)", { lineHeight: "var(--leading-heading-lg)", letterSpacing: "var(--tracking-heading-lg)" }],
        "heading-lg": ["var(--font-size-heading-lg)", { lineHeight: "var(--leading-heading-lg)", letterSpacing: "var(--tracking-heading-lg)" }],
        "heading-sm": ["var(--font-size-heading-sm)", { lineHeight: "var(--leading-heading-sm)", letterSpacing: "var(--tracking-heading-sm)" }],
        "body-lead": ["var(--font-size-body-lead)", { lineHeight: "var(--leading-body-lead)", letterSpacing: "var(--tracking-body-lead)" }],
        "body-md": ["var(--font-size-body-md)", { lineHeight: "var(--leading-body-md)", letterSpacing: "var(--tracking-body-md)" }],
        "label-md": ["var(--font-size-label-md)", { lineHeight: "var(--leading-label-md)", letterSpacing: "var(--tracking-label-md)" }],
        "micro-data": ["var(--font-size-micro-data)", { lineHeight: "var(--leading-micro-data)", letterSpacing: "var(--tracking-micro-data)" }],
      },

      letterSpacing: {
        "display-xl": "var(--tracking-display-xl)",
        "display-md": "var(--tracking-display-md)",
        "heading-lg": "var(--tracking-heading-lg)",
        "heading-sm": "var(--tracking-heading-sm)",
        "body-lead": "var(--tracking-body-lead)",
        "body-md": "var(--tracking-body-md)",
        "label-md": "var(--tracking-label-md)",
        "micro-data": "var(--tracking-micro-data)",
      },

      lineHeight: {
        "display-xl": "var(--leading-display-xl)",
        "display-md": "var(--leading-display-md)",
        "heading-lg": "var(--leading-heading-lg)",
        "heading-sm": "var(--leading-heading-sm)",
        "body-lead": "var(--leading-body-lead)",
        "body-md": "var(--leading-body-md)",
        "label-md": "var(--leading-label-md)",
        "micro-data": "var(--leading-micro-data)",
      },

      borderRadius: {
        xs: "var(--radius-xs)",
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        full: "var(--radius-full)",
      },

      borderWidth: {
        DEFAULT: "1px",
        thin: "var(--border-thin)",
        thick: "var(--border-thick)",
      },

      opacity: {
        disabled: "var(--opacity-disabled)",
      },

      zIndex: {
        hide: "var(--z-hide)",
        base: "var(--z-base)",
        flat: "var(--z-flat)",
        elevated: "var(--z-elevated)",
        sticky: "var(--z-sticky)",
        overlay: "var(--z-overlay)",
        modal: "var(--z-modal)",
        popover: "var(--z-popover)",
        toast: "var(--z-toast)",
      },

      spacing: {
        1: "var(--space-1)",
        2: "var(--space-2)",
        3: "var(--space-3)",
        4: "var(--space-4)",
        5: "var(--space-5)",
        6: "var(--space-6)",
        8: "var(--space-8)",
        10: "var(--space-10)",
        12: "var(--space-12)",
        16: "var(--space-16)",
        "rhythm-lg": "var(--type-gap-large)",
        "rhythm-md": "var(--type-gap-medium)",
        "rhythm-sm": "var(--type-gap-small)",
      },

      maxWidth: {
        container: "var(--max-width-container)",
        results: "var(--max-width-results)",
      },

      boxShadow: {
        l0: "var(--shadow-l0)",
        l1: "var(--shadow-l1)",
        l2: "var(--shadow-l2)",
        l3: "var(--shadow-l3)",
        l4: "var(--shadow-l4)",
      },

      transitionTimingFunction: {
        utility: "var(--ease-utility)",
        premium: "var(--ease-out-expo)",
        "in-out": "var(--ease-in-out)",
      },

      transitionDuration: {
        fast: "var(--duration-fast)",
        base: "var(--duration-base)",
        slow: "var(--duration-slow)",
      },
    },
  },

  plugins: [],
};

export default config;
