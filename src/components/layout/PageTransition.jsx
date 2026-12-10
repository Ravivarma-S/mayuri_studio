import { useEffect, useState, useRef } from "react";

export default function PageTransition({ currentKey, children }) {
  const [displayKey, setDisplayKey] = useState(currentKey);
  const [phase, setPhase] = useState("idle"); // idle | exiting | entering
  const displayedChildren = useRef(children);

  useEffect(() => {
    if (currentKey === displayKey) return;

    // start exit
    setPhase("exiting");

    const exitTimer = setTimeout(() => {
      // scroll to top while hidden
      try {
        window.scrollTo({ top: 0, behavior: "auto" });
      } catch (e) {}

      // swap content
      displayedChildren.current = children;
      setDisplayKey(currentKey);

      // double RAF to ensure DOM updated
      requestAnimationFrame(() => requestAnimationFrame(() => {
        setPhase("entering");
      }));
    }, 220); // fade-out duration

    return () => clearTimeout(exitTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentKey]);

  useEffect(() => {
    if (phase !== "entering") return;
    const enterTimer = setTimeout(() => setPhase("idle"), 320);
    return () => clearTimeout(enterTimer);
  }, [phase]);

  const containerStyle = {
    transition: "opacity 220ms ease, transform 320ms ease",
    opacity: phase === "exiting" ? 0 : 1,
    transform: phase === "exiting" ? "translateY(8px)" : phase === "entering" ? "translateY(0)" : "translateY(0)",
  };

  return (
    <div style={{ position: "relative" }}>
      <div style={containerStyle} key={displayKey}>
        {displayedChildren.current}
      </div>
    </div>
  );
}
