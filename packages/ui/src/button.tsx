import type { ComponentProps } from "react";

// The focus ring sits inside because the stepped corners clip anything outside.
const base =
  "stepped inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 px-6 py-2 font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-6";

const variants = {
  primary: `${base} bg-ink text-white hover:bg-[#453a34] focus-visible:outline-white`,
  accent: `${base} bg-saffron text-ink hover:bg-[#ffbe45] focus-visible:outline-ink`,
};

/** Use on a link that should look like a button. */
export function buttonStyles(variant: keyof typeof variants = "primary") {
  return variants[variant];
}

export function Button({ className = "", ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`${buttonStyles()} ${className}`}
      {...props}
    />
  );
}
