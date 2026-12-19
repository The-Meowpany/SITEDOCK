import { MARK_SVG, WORDMARK_SVG } from "./logos";

/** The Meowpany cat, the square mark. */
export function MeowpanyMark({ size = 32, label }: { size?: number; label?: string }) {
  return (
    <span
      className="mp-logo"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ height: size }}
      dangerouslySetInnerHTML={{ __html: MARK_SVG }}
    />
  );
}

/** The Meowpany wordmark: the cat sits inside the first "o". */
export function MeowpanyWordmark({ height = 24, label = "The Meowpany" }: { height?: number; label?: string }) {
  return <span className="mp-logo" role="img" aria-label={label} style={{ height }} dangerouslySetInnerHTML={{ __html: WORDMARK_SVG }} />;
}
