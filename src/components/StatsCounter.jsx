import React, { useState, useEffect, useRef } from 'react';

export default function StatsCounter({ target, duration = 2000, suffix = '', decimals = 0, label }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const countedRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetNum = parseFloat(target);
    const isFloat = decimals > 0;

    const startCounting = () => {
      if (countedRef.current) return;
      countedRef.current = true;

      if (reduced) {
        setValue(targetNum);
        return;
      }

      const start = performance.now();
      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const currentVal = targetNum * ease;

        setValue(currentVal);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setValue(targetNum);
        }
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            startCounting();
          }
        });
      },
      { threshold: 0.1, rootMargin: '100px' }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [target, duration, decimals]);

  const formattedValue = decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value);

  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-value">
        {formattedValue}
        <span className="accent">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
