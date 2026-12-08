/** Shared class strings so buttons look identical everywhere. */
const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60";

export const btn = {
  // Deep brand blue with white text (~8:1 contrast). Citrus is kept for small accents only.
  primary: `${base} bg-brand-dark text-white hover:bg-[#1733A8] px-5 py-3 text-[15px]`,
  // Near-black pill used in the nav.
  dark: `${base} bg-ink text-white hover:bg-[#1E2638] px-5 py-3 text-[15px]`,
  light: `${base} bg-white text-ink hover:bg-cream px-5 py-3 text-[15px]`,
  outline: `${base} border border-ink/15 bg-white text-ink hover:bg-cream px-5 py-3 text-[15px]`,
  outlineLight: `${base} border border-white/60 text-white hover:bg-white hover:text-ink px-5 py-3 text-[15px]`,
  small: "!px-4 !py-2 !text-sm",
  large: "!px-6 !py-4 !text-base",
};

export const card = "rounded-2xl border border-ink/10 bg-white shadow-soft";
