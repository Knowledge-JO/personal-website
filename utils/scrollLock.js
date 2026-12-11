/**
 * Reference-counted body scroll lock.
 *
 * Callers take a lock and call the returned release; the body is only
 * unlocked when the last one lets go, so two overlays (the mobile menu and
 * anything added later) cannot unlock scrolling for each other.
 */
let locks = 0;

export function lockScroll() {
  locks += 1;
  if (locks === 1) document.body.style.overflow = "hidden";

  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks === 0) document.body.style.overflow = "";
  };
}
