/** Mirrors the `md` variant in global.css: wide screen with a mouse or trackpad. */
export const DESKTOP_POINTER_QUERY = "(min-width: 48rem) and (pointer: fine)";

export function matchesDesktopPointer(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(DESKTOP_POINTER_QUERY).matches
  );
}
