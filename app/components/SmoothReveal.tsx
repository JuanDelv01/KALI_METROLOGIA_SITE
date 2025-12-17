"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

interface SmoothRevealProps {
  children: React.ReactNode;
  delay?: number; 
  threshold?: number;
}

export function SmoothReveal({
  children,
  delay = 100,
  threshold = 0.04,
}: SmoothRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setVisible(true), delay);
            observer.unobserve(entry.target); 
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, threshold]);

  return (
    <div
      ref={ref}
      className={clsx(
        "transition-all duration-[900ms] ease-[cubic-bezier(.25,.1,.25,1)] will-change-transform",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      {children}
    </div>
  );
}
