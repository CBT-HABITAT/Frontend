"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  target: number;
  suffix: string;
  duration?: number;
};

export function CountUp({ target, suffix, duration = 1400 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(target);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        const startTime = performance.now();
        setValue(0);

        const animate = (time: number) => {
          const progress = Math.min((time - startTime) / duration, 1);
          const easedProgress = 1 - (1 - progress) ** 3;
          setValue(Math.round(target * easedProgress));

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          }
        };

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [duration, target]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {value}
        {suffix}
      </span>
      <span className="sr-only">
        {target}
        {suffix}
      </span>
    </>
  );
}
