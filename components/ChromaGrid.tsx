"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { gsap } from "gsap";
import "./ChromaGrid.css";

export interface ChromaItem {
  image: string;
  title: string;
  subtitle: string;
  handle?: string;
  campus?: "GG" | "RTC";
  location?: string;
  borderColor?: string;
  gradient?: string;
  url?: string | null;
  placeholderId?: number;
}

export interface ChromaGridProps {
  items?: ChromaItem[];
  className?: string;
  columns?: number;
  cardScale?: number;
  rows?: number;
  radius?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
}

interface ChromaCardImageProps {
  src: string;
  alt: string;
}

const ChromaCardImage: React.FC<ChromaCardImageProps> = ({ src, alt }) => {
  const [loaded, setLoaded] = useState(false);
  const [retryState, setRetryState] = useState<{ src: string; count: number }>({
    src,
    count: 0,
  });
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const retryCount = retryState.src === src ? retryState.count : 0;

  const clearRetryTimer = useCallback(() => {
    if (retryTimerRef.current !== null) {
      clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    clearRetryTimer();

    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }

    return () => {
      clearRetryTimer();
    };
  }, [src, clearRetryTimer]);

  const displaySrc = useMemo(() => {
    if (!src || retryCount === 0) return src;
    const separator = src.includes("?") ? "&" : "?";
    return `${src}${separator}retry=${retryCount}`;
  }, [src, retryCount]);

  const handleLoad = () => {
    clearRetryTimer();
    setLoaded(true);
  };

  const handleError = () => {
    setLoaded(false);
    clearRetryTimer();
    if (!src) return;

    const delay = retryCount === 0 ? 500 : retryCount === 1 ? 1000 : 3000;
    retryTimerRef.current = setTimeout(() => {
      retryTimerRef.current = null;
      setRetryState((prev) => ({
        src,
        count: (prev.src === src ? prev.count : 0) + 1,
      }));
    }, delay);
  };

  return (
    <div className="chroma-img-wrapper">
      <div className="relative w-full h-full">
        {!loaded && (
          <div
            aria-hidden="true"
            className="chroma-img-skeleton bg-gradient-to-r from-[#241147] via-[#3d2173] to-[#241147] bg-[length:200%_100%] animate-shimmer"
          />
        )}
        <img
          ref={imgRef}
          src={displaySrc}
          alt={alt}
          loading="lazy"
          onLoad={handleLoad}
          onError={handleError}
          className={`transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
};

export const ChromaGrid: React.FC<ChromaGridProps> = ({
  items,
  className = "",
  cardScale = 1,
  rows = 2,
  radius = 325,
  damping = 0.45,
  fadeOut = 0.6,
  ease = "power3.out",
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);
  const setX = useRef<any>(null);
  const setY = useRef<any>(null);
  const pos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const demo: ChromaItem[] = [
    {
      image: "https://i.pravatar.cc/300?img=8",
      title: "Alex Rivera",
      subtitle: "Full Stack Developer",
      handle: "@alexrivera",
      borderColor: "#4F46E5",
      gradient: "linear-gradient(145deg, #4F46E5, #000)",
      url: "https://github.com/",
    },
    {
      image: "https://i.pravatar.cc/300?img=11",
      title: "Jordan Chen",
      subtitle: "DevOps Engineer",
      handle: "@jordanchen",
      borderColor: "#10B981",
      gradient: "linear-gradient(210deg, #10B981, #000)",
      url: "https://linkedin.com/in/",
    },
  ];

  const data = items?.length ? items : demo;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, "--x", "px");
    setY.current = gsap.quickSetter(el, "--y", "px");
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x: number, y: number) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true,
    });
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!rootRef.current) return;
    const r = rootRef.current.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    if (fadeRef.current) {
      gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
    }
  };

  const handleLeave = () => {
    if (fadeRef.current) {
      gsap.to(fadeRef.current, {
        opacity: 1,
        duration: fadeOut,
        overwrite: true,
      });
    }
  };

  const handleCardClick = (url?: string | null) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid ${className}`}
      style={
        {
          "--r": `${radius}px`,
          "--rows": rows,
          "--card-scale": cardScale,
        } as React.CSSProperties
      }
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {data.map((c, i) => {
        const handleText = c.handle
          ? c.campus
            ? `${c.handle} (${c.campus})`
            : c.handle
          : undefined;

        return (
        <article
          key={i}
          className="chroma-card"
          onMouseMove={handleCardMove}
          onClick={() => handleCardClick(c.url)}
          style={
            {
              "--card-border": c.borderColor || "#DE3F11",
              "--card-gradient":
                c.gradient ||
                (i % 2 === 0
                  ? "linear-gradient(165deg, #361C6A, #180A30)"
                  : "linear-gradient(165deg, #2A1454, #120726)"),
              cursor: c.url ? "pointer" : "default",
            } as React.CSSProperties
          }
        >
          <ChromaCardImage src={c.image} alt={c.title} />
          <footer className="chroma-info">
            <h3 className="name" title={c.title}>
              {c.title || "\u00A0"}
            </h3>
            <span className="handle" title={handleText}>
              {handleText || "\u00A0"}
            </span>
            <p
              className="role"
              title={
                c.subtitle && c.subtitle !== c.handle ? c.subtitle : undefined
              }
            >
              {c.subtitle && c.subtitle !== c.handle ? c.subtitle : "\u00A0"}
            </p>
          </footer>
        </article>
        );
      })}
      <div className="chroma-overlay" />
      <div ref={fadeRef} className="chroma-fade" />
    </div>
  );
};

export default ChromaGrid;
