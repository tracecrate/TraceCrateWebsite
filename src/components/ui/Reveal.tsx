"use client";
import { useEffect, useRef, useState } from "react";
export default function Reveal({
  children,
  className = "",
  from = "translate-y-8",
}: {
  children: React.ReactNode;
  className?: string;
  from?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`tc-reveal transition duration-700 ease-out ${seen ? "opacity-100" : `opacity-0 ${from}`} ${className}`}
    >
      {children}
    </div>
  );
}
