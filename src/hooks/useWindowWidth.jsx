import { useState, useEffect } from "react";

export default function useWindowWidth() {
  const isClient = typeof window !== "undefined";
  const getWidth = () => (isClient ? window.innerWidth : 1024);

  const [width, setWidth] = useState(getWidth);

  useEffect(() => {
    if (!isClient) return;
    function onResize() {
      setWidth(window.innerWidth);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isClient]);

  return width;
}
