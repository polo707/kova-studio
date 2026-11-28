let locks = 0;

/** Bloquea el scroll del documento; devuelve la función para liberarlo. Admite varios paneles abiertos a la vez. */
export function lockScroll() {
  if (typeof document === "undefined") return () => {};
  locks += 1;
  document.documentElement.classList.add("scroll-locked");
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.documentElement.classList.remove("scroll-locked");
  };
}
