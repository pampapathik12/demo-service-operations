import { useEffect, useState } from "react";

const DEFAULT_MOBILE_BREAKPOINT = 768;

function getIsMobile(breakpoint: number): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.innerWidth < breakpoint;
}

export function useMobile(breakpoint = DEFAULT_MOBILE_BREAKPOINT): boolean {
  const [isMobile, setIsMobile] = useState(() => getIsMobile(breakpoint));

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);

    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [breakpoint]);

  return isMobile;
}
