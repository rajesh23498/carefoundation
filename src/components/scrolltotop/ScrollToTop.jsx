import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [shouldScroll, setShouldScroll] = useState(true);

  useEffect(() => {
    if (shouldScroll) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      setShouldScroll(false);
    }
  }, [pathname, shouldScroll]);

  return null;
};

export default ScrollToTop;
