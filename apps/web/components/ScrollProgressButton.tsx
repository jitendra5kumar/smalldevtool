"use client";

import { useEffect, useState } from "react";

export default function ScrollProgressButton() {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  const radius = 22;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    let rafId: number | null = null;

    function update() {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || window.scrollY || 0;
      const height = Math.max(1, doc.scrollHeight - window.innerHeight);

      const p = Math.round((scrollTop / height) * 100);

      setPercent(p);
      setVisible(scrollTop > 40);

      rafId = null;
    }

    function onScroll() {
      if (rafId == null) rafId = requestAnimationFrame(update);
    }

    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId != null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function goTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const offset = circumference - (percent / 100) * circumference;

  return (
    <button
      onClick={goTop}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <svg className="absolute h-14 w-14 rotate-[-90deg]">
        <circle
          cx="28"
          cy="28"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="4"
          fill="transparent"
        />

        <circle
          cx="28"
          cy="28"
          r={radius}
          stroke="#6366f1"
          strokeWidth="4"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.15s ease" }}
        />
      </svg>

      <span className="text-lg font-bold text-gray-700">↑</span>
    </button>
  );
}