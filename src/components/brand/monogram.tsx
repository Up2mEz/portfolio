/** Initials mark for the header. Plain text on a gradient tile, so it scales and needs no image. */
export function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-ink via-ink to-accent font-mono text-[0.8rem] font-medium tracking-tight text-paper transition-transform duration-300 group-hover:-rotate-3"
    >
      TS
    </span>
  );
}
