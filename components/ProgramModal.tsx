"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ProgramItem } from "@/app/programs/page";
import {
  X,
  ArrowUp,
  GraduationCap,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  Award,
  Crown,
} from "lucide-react";

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export default function ProgramModal({ program, onClose }: ProgramModalProps) {
  const [showTop, setShowTop] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState<string>("");

  useEffect(() => {
    if (program?.photo) {
      setActiveImage(program.photo);
    }
  }, [program]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    if (program) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      setShowTop(false);
      scrollRef.current?.scrollTo({ top: 0 });
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-2 sm:p-6 md:p-8 bg-black/80 backdrop-blur-xl"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl max-h-[94dvh] sm:max-h-[92dvh] flex flex-col bg-[#180A30] text-white rounded-2xl sm:rounded-3xl border border-white/20 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-3 right-3 sm:top-5 sm:right-5 z-30 p-2.5 rounded-full bg-black/50 hover:bg-[#DE3F11] text-white transition-all duration-200 border border-white/20 cursor-pointer shadow-lg"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          onScroll={(e) => setShowTop(e.currentTarget.scrollTop > 300)}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain p-4 sm:p-8 lg:p-10 space-y-8 custom-scrollbar"
        >

        {/* HEADER HERO BANNER & 9:16 VISUAL */}
        <div className="pt-8 sm:pt-2 border-b border-white/15 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Metadata & Overview */}
            <div className={`${program.photo ? "lg:col-span-7" : "lg:col-span-12"} space-y-4 min-w-0 sm:pr-12 lg:pr-0`}>
              <div className="flex flex-wrap items-center gap-2.5">
                {program.id !== "vanguard-program" &&
                  program.id !== "energy-refresher-program" && (
                    <span className="text-xs font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#9C1256]/40 text-white border border-[#DE3F11]/50 shadow-sm">
                      {program.category}
                    </span>
                  )}
                <span className="text-xs font-bold text-amber-300 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
                  {program.badge}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl 3xl:text-5xl font-black text-white leading-tight break-words">
                {program.title}
              </h1>

              <p className="text-base sm:text-lg font-semibold text-[#DE3F11]">
                {program.subtitle}
              </p>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed font-normal">
                {program.description}
              </p>

              {/* Quick Stats Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                  <Users className="w-5 h-5 text-[#DE3F11] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase font-bold text-white/50">Target Audience</div>
                    <div className="text-xs font-bold text-white break-words">{program.audience}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                  <Clock className="w-5 h-5 text-[#9C1256] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase font-bold text-white/50">Program Duration</div>
                    <div className="text-xs font-bold text-white break-words">{program.duration}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 16:9 Program Image Holder */}
            {program.photo && (
              <div className="lg:col-span-5 flex justify-center items-center">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl group w-full aspect-[16/9] bg-[#180A30]">
                  <img
                    src={activeImage || program.photo}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#180A30] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] sm:text-xs font-bold text-white bg-gradient-to-r from-[#9C1256] to-[#DE3F11] px-3 py-1.5 rounded-lg shadow-md backdrop-blur-xs flex items-center gap-1.5 border border-white/20">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Curriculum & Executive Syllabus</span>
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CORE HIGHLIGHTS & DELIVERABLES */}
        <div className="space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#DE3F11]">
            Core Pillars, Modules & Key Deliverables
          </div>

          <div className="grid grid-cols-1 gap-3">
            {program.highlights.map((hl, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#DE3F11]/40 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#DE3F11] shrink-0 mt-0.5" />
                <span className="text-sm text-white/95 leading-relaxed font-medium">{hl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SPEAKERS / RESOURCE PERSONS SECTION */}
        {program.speakers && program.speakers.length > 0 && (
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#DE3F11]">
              Distinguished Resource Persons & Experts
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {program.speakers.map((spk, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#DE3F11]/40 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#9C1256] to-[#DE3F11] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    {idx + 1}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-white/95">
                    {spk}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PHOTO GALLERY SECTION */}
        {program.gallery && program.gallery.length > 1 && (
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#DE3F11] flex items-center justify-between">
              <span>Event Photo Documentation Gallery</span>
              <span className="text-[10px] text-white/60 lowercase">
                ({program.gallery.length} event photos — click to preview)
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {program.gallery.map((imgUrl, imgIdx) => (
                <button
                  key={imgIdx}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`relative rounded-xl overflow-hidden aspect-[16/9] border-2 transition-all cursor-pointer group/thumb ${
                    (activeImage || program.photo) === imgUrl
                      ? "border-[#DE3F11] ring-2 ring-[#DE3F11]/50 scale-105 shadow-lg"
                      : "border-white/20 hover:border-white/50 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`Photo ${imgIdx + 1}`}
                    className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ACTION CTA BAR */}
        <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-white/70">
            For institution-wide customization, corporate sponsorship, or enrollment details:
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              type="button"
              className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all text-center"
            >
              Close Details
            </button>

            {program.id === "bls-summit" ? (
              <a
                href="https://www.bharatleadsummit.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-[#9C1256] to-[#DE3F11] text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center space-x-2"
              >
                <span>Visit Official Summit Portal</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            ) : (
              <Link
                href="/contact"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-[#9C1256] to-[#DE3F11] text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center space-x-2"
              >
                <span>Enquire & Register Interest</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
        </div>

        <button
          type="button"
          onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Go to top"
          title="Go to top"
          className={`absolute bottom-4 right-4 z-30 p-3 rounded-full bg-gradient-to-br from-[#9C1256] to-[#DE3F11] text-white shadow-xl border border-white/20 transition-all duration-300 cursor-pointer ${
            showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
