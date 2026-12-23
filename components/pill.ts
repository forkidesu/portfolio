// The site's round buttons. Filled is for the main one, outline for the rest.
const shape =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-foreground px-4 py-1.5 text-base font-medium outline-none transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60";

export const pill = {
  filled: `${shape} bg-foreground text-background enabled:hover:bg-transparent enabled:hover:text-foreground [a]:hover:bg-transparent [a]:hover:text-foreground`,
  outline: `${shape} text-foreground hover:bg-foreground hover:text-background`,
};
