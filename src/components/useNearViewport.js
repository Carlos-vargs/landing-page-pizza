import { useEffect, useRef, useState } from "react";

// Defers background images until their section is about to scroll into view.
export default function useNearViewport() {
  const ref = useRef(null);
  const [isNear, setIsNear] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window)
  );

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isNear];
}
