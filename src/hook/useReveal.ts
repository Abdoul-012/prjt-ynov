import { useEffect, useState } from "react";

export function useReveal<T extends Element>(options?: IntersectionObserverInit) {
  const [el, setEl] = useState<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.18, ...options }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [el, options]);

  return { setEl, visible };
}