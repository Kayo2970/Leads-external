"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

interface ScrollToTopProps {
  targetId?: string;
  label?: string;
}

export default function ScrollToTop({ targetId, label = "Go to top" }: ScrollToTopProps = {}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (targetId) {
        const el = document.getElementById(targetId);
        setVisible(el ? el.getBoundingClientRect().top < -250 : window.scrollY > 400);
        return;
      }
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [targetId]);

  const handleClick = () => {
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-[45] p-3 sm:p-3.5 rounded-full bg-gradient-to-br from-[#9C1256] to-[#DE3F11] text-white shadow-xl border border-white/20 transition-all duration-300 cursor-pointer hover:scale-110 active:scale-95 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
