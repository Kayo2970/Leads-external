"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import EventModal from "@/components/EventModal";
import CatalystSeriesModal from "@/components/CatalystSeriesModal";
import AnimatedContent from "@/components/AnimatedContent";
import ScrollToTop from "@/components/ScrollToTop";
import { generateNumberedPlaceholderSvg } from "@/lib/placeholders";
import { EVENTS_DATA, LEADSEvent } from "@/lib/events-data";
import {
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  Sparkles,
  Camera,
  Layers,
  Award,
  Zap,
  CheckCircle,
} from "lucide-react";

interface CategoryGroup {
  name: string;
  badge: string;
  description: string;
}

const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    name: "Institutional Ceremonies",
    badge: "Official Convocations & Inductions",
    description:
      "Milestone ceremonies, official Centre inaugurations, badging convocations, and executive council leadership inductions.",
  },
  {
    name: "Outreach",
    badge: "Delegations & Symposia",
    description:
      "Institutional partnerships, state seminars, industry roundtables & national delegation visits connecting LEADS with government, chambers of commerce, and apex bodies.",
  },
  {
    name: "Catalyst Leadership Talk Series",
    badge: "Executive Masterclasses (3.0 – 9.0)",
    description:
      "Our signature executive masterclass and leadership talk series (restarting from 3.0 through 9.0) designed to build core non-technical business acumen, ethical governance, and strategic adaptability.",
  },
  {
    name: "Expert Talks",
    badge: "Technical Workshops",
    description:
      "Specialized technical masterclasses and analytical workshops focusing on data science with Python, machine learning workflows, and data-driven decision making.",
  },
  {
    name: "Fireside Talks",
    badge: "Interactive Dialogues",
    description:
      "Unfiltered interactive dialogues bridging global thought leaders with local youth innovators to explore social impact, venture creation, and grassroots change.",
  },
  {
    name: "Boardroom Battles",
    badge: "Crisis Simulations",
    description:
      "High-stakes crisis management and boardroom strategy simulations empowering student leaders to master corporate governance, negotiation, and risk mitigation.",
  },
  {
    name: "Sustainability",
    badge: "Community Outreach",
    description:
      "Community impact and social responsibility initiatives executed by the LEADS Student Council, engaging in social care, environmental stewardship, and green leadership.",
  },
];

function EventsContent() {
  const searchParams = useSearchParams();
  const targetCategory = searchParams.get("category");

  const [selectedEvent, setSelectedEvent] = useState<LEADSEvent | null>(null);

  // Catalyst Series Popup Modal State
  const [isCatalystModalOpen, setIsCatalystModalOpen] = useState<boolean>(false);
  const [selectedCatalystEditionId, setSelectedCatalystEditionId] = useState<string | null>(null);

  // 2-Second Rolling Gallery for Catalyst Series
  const catalystEvents = EVENTS_DATA.filter(
    (e) => e.subCategory === "Catalyst Leadership Talk Series" || e.category === "Catalyst"
  );
  const [currentCatalystIndex, setCurrentCatalystIndex] = useState<number>(0);

  useEffect(() => {
    if (catalystEvents.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentCatalystIndex((prev) => (prev + 1) % catalystEvents.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [catalystEvents.length]);

  useEffect(() => {
    if (targetCategory && CATEGORY_GROUPS.some((g) => g.name === targetCategory)) {
      const elId = targetCategory.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      setTimeout(() => {
        const el = document.getElementById(elId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
    }
  }, [targetCategory]);

  return (
    <div className="relative min-h-screen bg-[#FDFBFF]">
      {/* General Event Detail Modal */}
      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />

      {/* Dedicated Catalyst Series Explorer Modal */}
      <CatalystSeriesModal
        isOpen={isCatalystModalOpen}
        onClose={() => {
          setIsCatalystModalOpen(false);
          setSelectedCatalystEditionId(null);
        }}
        selectedEditionId={selectedCatalystEditionId}
      />

      {/* SECTION 1 [PURPLE]: HERO HEADER */}
      <section className="pt-36 sm:pt-44 pb-16 sm:pb-24 3xl:pt-52 3xl:pb-36 bg-[#361C6A] text-white overflow-hidden relative border-b border-[#DE3F11]/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#9C1256]/30 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl 2xl:max-w-[1700px] 3xl:max-w-[2200px] 4xl:max-w-[2800px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-12 relative z-10">
          <AnimatedContent distance={40} direction="vertical">
            <div className="text-center max-w-4xl mx-auto space-y-4">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#9C1256]/30 border border-[#DE3F11]/40 backdrop-blur-md">
                <Layers className="w-4 h-4 text-[#DE3F11]" />
                <span className="text-xs font-bold uppercase tracking-wider text-white">
                  Events & Keynote Assembly Archive
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl 3xl:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Our National Summits, Workshops & Conclaves
              </h1>

              <p className="text-sm sm:text-lg 3xl:text-xl text-white/80 leading-relaxed font-normal">
                Explore our recurring leadership series, national policy conclaves, executive roundtables, and specialized student founder sprints designed to transform technical talent into strategic leaders.
              </p>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* CATEGORY QUICK-JUMP HORIZONTAL NAVIGATION (STICKY ON MOBILE & DESKTOP) */}
      <div className="sticky top-16 sm:top-20 z-30 bg-[#FDFBFF]/95 backdrop-blur-md border-b border-purple-100 shadow-xs py-3">
        <div className="max-w-7xl 2xl:max-w-[1700px] 3xl:max-w-[2200px] 4xl:max-w-[2800px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-12">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar scroll-smooth">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 shrink-0 mr-1 hidden sm:inline-block">
              Quick Jump:
            </span>
            {CATEGORY_GROUPS.map((group) => {
              const groupEvents = EVENTS_DATA.filter((e) => e.subCategory === group.name);
              if (groupEvents.length === 0) return null;
              const elId = group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

              return (
                <button
                  key={group.name}
                  type="button"
                  onClick={() => {
                    const el = document.getElementById(elId);
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 bg-white border border-purple-200 text-[#1E0C3D] hover:bg-gradient-to-r hover:from-[#9C1256] hover:to-[#DE3F11] hover:text-white hover:border-transparent hover:shadow-sm cursor-pointer flex items-center gap-1.5 active:scale-95"
                >
                  <span>{group.name}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-purple-100 text-[#9C1256] font-extrabold group-hover:bg-white/20 group-hover:text-white">
                    {group.name === "Catalyst Leadership Talk Series" ? "7" : groupEvents.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION 2 [WHITE]: GROUPED CATEGORIES & EVENT CARDS */}
      <section className="py-8 sm:py-16 lg:py-24 bg-[#FDFBFF] text-[#1E0C3D]">
        <div className="max-w-7xl 2xl:max-w-[1700px] 3xl:max-w-[2200px] 4xl:max-w-[2800px] mx-auto px-3 sm:px-6 lg:px-8 3xl:px-12 space-y-8 sm:space-y-12 lg:space-y-16">
          
          {CATEGORY_GROUPS.map((group) => {
            const groupEvents = EVENTS_DATA.filter((e) => e.subCategory === group.name);
            if (groupEvents.length === 0) return null;

            return (
              <div
                key={group.name}
                id={group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="scroll-mt-28 sm:scroll-mt-36 rounded-2xl sm:rounded-3xl bg-white border border-purple-200/80 shadow-md sm:shadow-xl overflow-hidden transition-all duration-300"
              >
                {/* GROUP MAIN HEADER BAR */}
                <div className="p-4 sm:p-7 lg:p-8 bg-gradient-to-r from-purple-50 via-white to-orange-50/40 border-b border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#9C1256] to-[#DE3F11] text-white shadow-xs">
                        {group.badge}
                      </span>
                      <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-wide">
                        {group.name === "Catalyst Leadership Talk Series"
                          ? `7 Editions Archived (3.0 – 9.0)`
                          : `${groupEvents.length} ${groupEvents.length === 1 ? "Edition" : "Editions"}`}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl 3xl:text-4xl font-black text-[#1E0C3D]">
                      {group.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                </div>

                {/* SUB-ITEMS LIST */}
                <div className="p-3 sm:p-6 lg:p-10 space-y-5 sm:space-y-8 lg:space-y-12 bg-[#FDFBFF]">
                    {group.name === "Catalyst Leadership Talk Series" ? (
                      /* SINGLE SERIES MASTER CARD FOR CATALYST TALK SERIES */
                      <div className="bg-[#180A30] text-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-white/20 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#9C1256]/30 to-[#DE3F11]/20 rounded-full blur-3xl pointer-events-none" />

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch relative z-10">
                          {/* LEFT COLUMN: SERIES INFO & PREVIEW */}
                          <div className="lg:col-span-7 space-y-4 sm:space-y-5 flex flex-col justify-between order-2 lg:order-1">
                            <div className="space-y-3 sm:space-y-4">
                              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                <span className="px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider bg-gradient-to-r from-[#9C1256] to-[#DE3F11] text-white border border-[#DE3F11]/40 shadow-xs flex items-center gap-1.5">
                                  <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                                  <span>Masterclass Series</span>
                                </span>
                                <span className="text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/10 text-white border border-white/20">
                                  7 Editions (3.0 – 9.0) • 1,700+ Delegates
                                </span>
                              </div>

                              <h3 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                                Catalyst Insights Leadership Talk Series
                              </h3>

                              <p className="text-xs sm:text-sm font-semibold text-[#FF8C61]">
                                "Executive Masterclasses in Non-Technical Acumen, Ethical Governance & Attitude Development"
                              </p>

                              <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-3 sm:line-clamp-none">
                                Our signature executive masterclass series designed to build core non-technical business acumen, ethical governance, personal branding, digital adaptability, and attitude development across 7+ active editions.
                              </p>

                              {/* HIGHLIGHTS PREVIEW OF ACTIVE EDITIONS */}
                              <div className="space-y-2 pt-1 sm:pt-2">
                                <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#DE3F11] flex items-center justify-between">
                                  <div className="flex items-center gap-1">
                                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                                    <span>Archive Editions Overview (Tap Any to Explore)</span>
                                  </div>
                                  <span className="text-[10px] text-white/60 font-semibold hidden sm:inline-block">
                                    Rolling preview every 2s
                                  </span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs text-white/90 font-medium">
                                  {[
                                    { id: "catalyst-3", num: "3.0", title: "Structured Thinking", year: "2025", idx: 0 },
                                    { id: "catalyst-4", num: "4.0", title: "Personal Branding", year: "2025", idx: 1 },
                                    { id: "catalyst-5", num: "5.0", title: "Attitude Dev. (Mr. Hemanth)", year: "2025", idx: 2 },
                                    { id: "catalyst-6", num: "6.0", title: "Digital Leadership", year: "2026", idx: 3 },
                                    { id: "catalyst-7", num: "7.0", title: "Tech Management (IEEE)", year: "2026", idx: 4, hideMobile: true },
                                    { id: "catalyst-8", num: "8.0", title: "AI in Healthcare", year: "2026", idx: 5, hideMobile: true },
                                  ].map((item) => {
                                    const isCurrent = currentCatalystIndex === item.idx;
                                    return (
                                      <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => {
                                          setSelectedCatalystEditionId(item.id);
                                          setIsCatalystModalOpen(true);
                                        }}
                                        onMouseEnter={() => setCurrentCatalystIndex(item.idx)}
                                        className={`p-2 sm:p-2.5 rounded-xl border text-left flex items-center justify-between transition-all duration-300 cursor-pointer ${
                                          isCurrent
                                            ? "bg-[#DE3F11]/25 border-[#DE3F11] text-white shadow-md scale-[1.02]"
                                            : "bg-white/5 hover:bg-white/15 border-white/10 text-white/90"
                                        } ${item.hideMobile ? "hidden sm:flex" : "flex"}`}
                                      >
                                        <span className="truncate">
                                          <strong className={isCurrent ? "text-[#FF8C61]" : "text-[#DE3F11]"}>
                                            {item.num}:
                                          </strong>{" "}
                                          {item.title}
                                        </span>
                                        <span className="text-[10px] text-white/50 shrink-0 ml-1">
                                          {item.year}
                                        </span>
                                      </button>
                                    );
                                  })}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedCatalystEditionId("catalyst-9");
                                      setIsCatalystModalOpen(true);
                                    }}
                                    onMouseEnter={() => setCurrentCatalystIndex(6)}
                                    className={`p-2 sm:p-2.5 rounded-xl border flex items-center justify-between col-span-1 sm:col-span-2 text-left transition-all duration-300 cursor-pointer ${
                                      currentCatalystIndex === 6
                                        ? "bg-[#DE3F11]/25 border-[#DE3F11] text-white shadow-md scale-[1.02]"
                                        : "bg-white/5 hover:bg-white/15 border-white/10 text-white/90"
                                    }`}
                                  >
                                    <span className="truncate">
                                      <strong className={currentCatalystIndex === 6 ? "text-[#FF8C61]" : "text-[#DE3F11]"}>
                                        9.0:
                                      </strong>{" "}
                                      Strategic Negotiation & Digital Transformation
                                    </span>
                                    <span className="text-[10px] text-white/50 shrink-0 ml-1">2026</span>
                                  </button>
                                </div>
                                <div className="sm:hidden text-[11px] text-[#FF8C61] font-bold text-center pt-0.5">
                                  + 2 More Editions (7.0 & 8.0) in Modal Explorer
                                </div>
                              </div>
                            </div>

                            {/* CTA BUTTON */}
                            <div className="pt-2 sm:pt-4">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedCatalystEditionId(null);
                                  setIsCatalystModalOpen(true);
                                }}
                                className="w-full sm:w-auto px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl font-extrabold text-xs sm:text-sm bg-gradient-to-r from-[#9C1256] via-[#DE3F11] to-[#FF8C61] text-white shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer border border-white/20"
                              >
                                <span>Explore Catalyst Series Editions (3.0 – 9.0)</span>
                                <ArrowRight className="w-4 h-4 shrink-0" />
                              </button>
                            </div>
                          </div>

                          {/* RIGHT COLUMN: 2-SECOND AUTO-ROLLING PHOTO GALLERY */}
                          <div className="lg:col-span-5 relative flex flex-col justify-center items-center order-1 lg:order-2">
                            <div
                              onClick={() => {
                                const currentEv = catalystEvents[currentCatalystIndex];
                                setSelectedCatalystEditionId(currentEv?.id || null);
                                setIsCatalystModalOpen(true);
                              }}
                              className="cursor-pointer relative rounded-xl sm:rounded-2xl overflow-hidden border border-white/25 shadow-2xl group/img bg-[#180A30] w-full aspect-[16/9]"
                              title="Click to open this Catalyst Edition"
                            >
                              {/* Cross-fade Stacked Images */}
                              {catalystEvents.map((ev, cIdx) => (
                                <img
                                  key={ev.id}
                                  src={ev.photo}
                                  alt={ev.name}
                                  className={`w-full h-full object-cover transition-all duration-700 ease-in-out absolute inset-0 ${
                                    cIdx === currentCatalystIndex
                                      ? "opacity-100 scale-100 z-0"
                                      : "opacity-0 scale-105 pointer-events-none -z-10"
                                  }`}
                                />
                              ))}

                              {/* Dark Gradient Scrim */}
                              <div className="absolute inset-0 bg-gradient-to-t from-[#180A30] via-black/20 to-black/40 z-10 pointer-events-none" />

                              {/* Top Live Edition Tag */}
                              <div className="absolute top-2.5 sm:top-3.5 left-2.5 sm:left-3.5 right-2.5 sm:right-3.5 z-20 flex items-center justify-between gap-2">
                                <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-black text-white shadow-lg">
                                  <span className="w-2 h-2 rounded-full bg-[#DE3F11] animate-ping shrink-0" />
                                  <span className="truncate max-w-[200px] sm:max-w-none">
                                    {catalystEvents[currentCatalystIndex]?.name
                                      .replace("Catalyst Insight: Leadership Talk Series ", "Edition ")
                                      .replace("Catalyst Insights Leadership Talk Series ", "Edition ") || "Catalyst Masterclass"}
                                  </span>
                                </div>
                                <span className="px-2 py-0.5 rounded-md bg-[#9C1256]/80 text-[10px] font-bold text-white border border-white/20 shadow-xs">
                                  {currentCatalystIndex + 1} / {catalystEvents.length}
                                </span>
                              </div>

                              {/* Rolling Indicator Progress Dots */}
                              <div className="absolute bottom-11 sm:bottom-12 left-3 sm:left-4 z-20 flex items-center gap-1.5">
                                {catalystEvents.map((ev, cIdx) => (
                                  <span
                                    key={ev.id}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                      cIdx === currentCatalystIndex
                                        ? "w-6 bg-[#DE3F11] shadow-sm shadow-[#DE3F11]"
                                        : "w-1.5 bg-white/40"
                                    }`}
                                  />
                                ))}
                              </div>

                              {/* Bottom Interactive Action Strip */}
                              <div className="absolute bottom-2.5 sm:bottom-3.5 left-2.5 sm:left-3.5 right-2.5 sm:right-3.5 text-white z-20 flex items-center justify-between">
                                <span className="text-[10px] sm:text-xs font-black px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl bg-gradient-to-r from-[#9C1256] to-[#DE3F11] text-white shadow-lg inline-flex items-center gap-1.5 border border-white/30 group-hover/img:scale-105 transition-transform">
                                  <Zap className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                                  <span>Open Edition Explorer</span>
                                </span>
                                <span className="text-[9px] sm:text-[10px] font-bold text-white/80 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/15">
                                  ⚡ 2s Rolling
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* DEFAULT CARD RENDERING FOR OTHER EVENT CATEGORIES */
                      groupEvents.map((event, idx) => {
                        const isContentLeft = idx % 2 === 0;
                        const mainPhId = event.placeholderId || 44 + idx;
                        const mainFallback = generateNumberedPlaceholderSvg({
                          id: mainPhId,
                          title: event.name,
                          subtitle: event.seriesName,
                          category: event.category,
                        });

                        return (
                          <div
                            key={event.id}
                            id={event.id}
                            className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 border border-purple-200/90 shadow-sm hover:border-[#DE3F11]/40 hover:shadow-xl transition-all duration-300"
                          >
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center">
                              {/* PHOTO COLUMN (TOP ON MOBILE, ALTERNATING ON DESKTOP) */}
                              <div
                                className={`lg:col-span-5 flex flex-col justify-center items-center order-1 ${
                                  isContentLeft ? "lg:order-2" : "lg:order-1"
                                }`}
                              >
                                <div
                                  onClick={() => setSelectedEvent(event)}
                                  className="cursor-pointer relative rounded-xl sm:rounded-2xl overflow-hidden border border-purple-200/80 shadow-xs group/img w-full aspect-[16/9] bg-[#180A30]"
                                >
                                  <img
                                    src={event.photo}
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).src = mainFallback;
                                    }}
                                    alt={event.name}
                                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500 absolute inset-0"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent sm:opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-4">
                                    <div className="flex items-center justify-between w-full">
                                      <span className="text-[10px] sm:text-xs font-bold text-white bg-gradient-to-r from-[#9C1256] to-[#DE3F11] px-2.5 sm:px-3 py-1 rounded-lg shadow-md backdrop-blur-xs flex items-center gap-1.5 border border-white/20">
                                        <Camera className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5" />
                                        <span>View Photos</span>
                                      </span>
                                      <span className="text-[10px] sm:text-xs font-semibold text-white/90 bg-black/60 px-2 py-0.5 rounded-md border border-white/20">
                                        {event.gallery?.length || 1} Photos
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* TEXT COLUMN */}
                              <div
                                className={`lg:col-span-7 space-y-3.5 sm:space-y-5 flex flex-col justify-between order-2 ${
                                  isContentLeft ? "lg:order-1" : "lg:order-2"
                                }`}
                              >
                                <div className="space-y-3 sm:space-y-4">
                                  <div className="space-y-1">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      {event.subCategory !== "Institutional Ceremonies" && (
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-100 text-[#9C1256] border border-purple-200">
                                          {event.subCategory}
                                        </span>
                                      )}
                                      <span className="text-[11px] sm:text-xs font-bold text-slate-500">
                                        {event.seriesName}
                                      </span>
                                    </div>

                                    <h3 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#1E0C3D] leading-tight">
                                      {event.name}
                                    </h3>

                                    <p className="text-xs sm:text-sm font-semibold text-[#DE3F11] line-clamp-1 sm:line-clamp-none">
                                      {event.tagline}
                                    </p>
                                  </div>

                                  {/* Full Description */}
                                  <div>
                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                      {event.description}
                                    </p>
                                  </div>

                                  {/* Prominent Metadata Box */}
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-gradient-to-r from-purple-50/80 via-white to-orange-50/60 border border-purple-200/90 shadow-2xs">
                                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/90 border border-purple-100/90 shadow-2xs">
                                      <div className="w-8 h-8 rounded-lg bg-orange-100 text-[#DE3F11] flex items-center justify-center shrink-0 shadow-xs border border-orange-200/60">
                                        <Calendar className="w-4 h-4" />
                                      </div>
                                      <div className="min-w-0">
                                        <div className="text-[9px] uppercase font-black tracking-wider text-slate-400">Date</div>
                                        <div className="font-extrabold text-[#1E0C3D] text-xs truncate">{event.date}</div>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/90 border border-purple-100/90 shadow-2xs">
                                      <div className="w-8 h-8 rounded-lg bg-purple-100 text-[#9C1256] flex items-center justify-center shrink-0 shadow-xs border border-purple-200/60">
                                        <MapPin className="w-4 h-4" />
                                      </div>
                                      <div className="min-w-0">
                                        <div className="text-[9px] uppercase font-black tracking-wider text-slate-400">Venue</div>
                                        <div className="font-extrabold text-[#1E0C3D] text-xs truncate">{event.location}</div>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-gradient-to-r from-purple-100/70 to-pink-50/90 border border-[#9C1256]/30 shadow-2xs col-span-1">
                                      <div className="w-8 h-8 rounded-lg bg-[#9C1256] text-white flex items-center justify-center shrink-0 shadow-xs">
                                        <Users className="w-4 h-4" />
                                      </div>
                                      <div className="min-w-0">
                                        <div className="text-[9px] uppercase font-black tracking-wider text-[#9C1256]">Reach & Impact</div>
                                        <div className="font-black text-[#9C1256] text-xs truncate">{event.attendees}</div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Highlights Bullet List */}
                                  <div className="space-y-1.5 sm:space-y-2">
                                    <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#9C1256]">
                                      Key Takeaways & Highlights
                                    </div>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                                      {event.seriesHighlights.map((hl, hlIdx) => (
                                        <li key={hlIdx} className="flex items-start space-x-1.5">
                                          <CheckCircle className="w-3.5 h-3.5 text-[#DE3F11] shrink-0 mt-0.5" />
                                          <span>{hl}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
              </div>
            );
          })}
        </div>
      </section>

      <ScrollToTop />
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#361C6A] pt-44 text-center text-white font-bold">
        Loading Events Archive...
      </div>
    }>
      <EventsContent />
    </Suspense>
  );
}
