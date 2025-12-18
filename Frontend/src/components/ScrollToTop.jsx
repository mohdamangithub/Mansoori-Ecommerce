import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();
//   const isInitialLoad = useRef(true);
  const hasScrolledOnMount = useRef(false);

  // 👉 Scroll to top when pathname changes or on first load


  useEffect(() => {
    // 👇 On first mount (refresh)
    if (!hasScrolledOnMount.current) {
      hasScrolledOnMount.current = true;
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      return;
    }

    // 👇 On route change (after first mount)
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }, [pathname]);

  // 👉 Detect same route navigation (like clicking logo)
  useEffect(() => {
    const handleClick = (e) => {
      const target = e.target.closest("a, button");

      if (!target) return;

      // Agar user same route par click kare
      const href = target.getAttribute("href");
      if (href === window.location.pathname && href === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
};

export default ScrollToTop;
