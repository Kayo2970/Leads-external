"use client";

import React, { useState } from "react";
import BorderGlow from "@/components/BorderGlow";
import ChromaGrid, { ChromaItem } from "./ChromaGrid";
import OrganogramChart from "@/components/OrganogramChart";
import AnimatedContent from "@/components/AnimatedContent";
import ScrollToTop from "@/components/ScrollToTop";
import {
  LEADERSHIP_MESSAGES,
  BOARD_MEMBERS_DATA,
  BoardMember,
} from "@/lib/board-data";
import {
  Shield,
  Target,
  BookOpen,
  Building2,
  Compass,
  Sparkles,
} from "lucide-react";

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const tabOptions = [
    { label: "All Members", value: "All" },
    { label: "Centers Leadership", value: "Centers Leadership" },
    { label: "Governing & Advisory", value: "Governing & Advisory" },
    { label: "Student Advisory Council", value: "Student Advisory Council" },
    { label: "Core Committee", value: "Core Committee" },
    { label: "Trainee Associates", value: "Student Trainee Associates" },
    { label: "Alumni Student Council", value: "Alumni Student Council" },
  ];

  // Partition member categories
  const centersLeadershipMembers = BOARD_MEMBERS_DATA.filter((m) => m.roleGroup === "Centers Leadership");
  const governingAdvisoryMembers = BOARD_MEMBERS_DATA.filter((m) => m.roleGroup === "Governing & Advisory");
  const alumniCouncilMembers = BOARD_MEMBERS_DATA.filter(
    (m) => m.roleGroup === "Alumni Student Council" || m.roleGroup === "Student Core Council"
  );
  const studentAdvisoryMembers = BOARD_MEMBERS_DATA.filter((m) => m.roleGroup === "Student Advisory Council");
  const coreCommitteeMembers = BOARD_MEMBERS_DATA.filter((m) => m.roleGroup === "Core Committee");
  const traineeAssociateMembers = BOARD_MEMBERS_DATA.filter((m) => m.roleGroup === "Student Trainee Associates");

  // Partition member categories
  const partitions = [
    {
      id: "centers-leadership",
      group: "Centers Leadership" as const,
      title: "Centers Leadership",
      badge: "Centers Leadership",
      count: `${centersLeadershipMembers.length} Leaders`,
      description:
        "High-level institutional patronage, executive deanship, centre leadership, and faculty leads guiding daily operations, incubation programs, and fiscal governance.",
      members: centersLeadershipMembers,
      columns: 5,
    },
    {
      id: "governing-advisory",
      group: "Governing & Advisory" as const,
      title: "Governing & Corporate Advisory Board",
      badge: "Governing & Advisory",
      count: `${governingAdvisoryMembers.length} Distinguished Advisors`,
      description:
        "Eminent policy makers, government leaders (AIM, NSDC, MeitY, INDIAai), and global corporate executives providing nationwide strategic direction.",
      members: governingAdvisoryMembers,
      columns: 5,
    },
    {
      id: "student-advisory-council",
      group: "Student Advisory Council" as const,
      title: "Student Advisory Council",
      badge: "Student Advisory Council",
      count: `${studentAdvisoryMembers.length} Advisors`,
      description:
        "Experienced student leaders providing strategic counsel, institutional continuity, and mentorship across committees.",
      members: studentAdvisoryMembers,
      columns: 5,
    },
    {
      id: "core-committee",
      group: "Core Committee" as const,
      title: "Core Committee",
      badge: "Core Committee",
      count: `${coreCommitteeMembers.length} Members`,
      description:
        "The operational leadership team managing ground logistics, digital media, creative design, communications, finance, and summit workflows.",
      members: coreCommitteeMembers,
      columns: 5,
    },
    {
      id: "trainee-associates",
      group: "Student Trainee Associates" as const,
      title: "Trainee Associates",
      badge: "Trainee Associates",
      count: `${traineeAssociateMembers.length} Associates`,
      description:
        "Junior associate student trainees developing core non-technical leadership, operational, and project execution capabilities.",
      members: traineeAssociateMembers,
      columns: 5,
    },
    {
      id: "alumni-student-council",
      group: "Alumni Student Council" as const,
      title: "Alumni Student Council",
      badge: "Alumni Student Council",
      count: `${alumniCouncilMembers.length} Officers`,
      description:
        "Alumni student executive leadership spearheading legacy summits, mentorship, public relations, operations, and strategic advisory.",
      members: alumniCouncilMembers,
      columns: 5,
    },
  ];

  const mapToChromaItems = (members: BoardMember[]): ChromaItem[] =>
    members.map((m, idx) => ({
      placeholderId: m.placeholderId,
      image: m.image || "/images/leadership/subhadeep-mukherjee.webp",
      title: m.name,
      subtitle: m.designation,
      handle: m.role,
      campus: m.campus,
      location: m.affiliation,
      borderColor: idx % 3 === 0 ? "#DE3F11" : idx % 3 === 1 ? "#9C1256" : "#E2D9F3",
      gradient:
        idx % 2 === 0
          ? "linear-gradient(165deg, #361C6A, #180A30)"
          : "linear-gradient(165deg, #2A1454, #120726)",
      url: m.linkedin,
    }));

  const visiblePartitions =
    activeTab === "All"
      ? partitions
      : partitions.filter((p) => p.group === activeTab).length > 0
      ? partitions.filter((p) => p.group === activeTab)
      : partitions;

  return (
    <div className="min-h-screen">
      {/* SECTION 1 [PURPLE]: HERO HEADER & ANIMATED LOGO BANNERS */}
      <section className="pt-36 sm:pt-44 pb-20 3xl:pt-52 3xl:pb-32 bg-[#361C6A] text-white relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-gradient-to-r from-[#9C1256]/20 to-[#DE3F11]/20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl 2xl:max-w-[1700px] 3xl:max-w-[2200px] 4xl:max-w-[2800px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-12 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 3xl:space-x-3 px-4 py-1.5 3xl:px-6 3xl:py-3 rounded-full bg-white/10 text-white border border-white/20 text-xs 3xl:text-lg font-semibold mb-6 3xl:mb-10 shadow-sm">
            <Shield className="w-3.5 h-3.5 3xl:w-5 3xl:h-5 text-[#DE3F11]" />
            <span>About the Centre & Governance</span>
          </div>
          <h1 className="text-4xl sm:text-6xl 2xl:text-7xl 3xl:text-8xl 4xl:text-9xl font-extrabold text-white tracking-tight max-w-5xl 2xl:max-w-6xl 3xl:max-w-[1800px] mx-auto leading-tight">
            Centre for Leadership Empowering Attitude Development for Sustainability
          </h1>
          <p className="mt-5 3xl:mt-8 text-base sm:text-xl 2xl:text-2xl 3xl:text-3xl text-[#E2D9F3] max-w-3xl 2xl:max-w-5xl 3xl:max-w-6xl mx-auto leading-relaxed font-normal">
            The Next-Gen Centre is a premier centre for excellence that develops leadership and executive empowering programs dedicated to fostering multidisciplinary, non-technical leadership skill development towards strategic governance and future-ready capabilities across India.
          </p>

          {/* Official Centre & FMC Animated Logo Banners */}
          <div className="mt-10 3xl:mt-14 flex flex-col items-center justify-center space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-6 3xl:gap-10 pt-2">
              <BorderGlow
                edgeSensitivity={30}
                glowColor="330 85 50"
                backgroundColor="#FFFFFF"
                borderRadius={28}
                glowRadius={40}
                glowIntensity={1.2}
                colors={["#9C1256", "#DE3F11", "#361C6A"]}
                animated={true}
                className="shadow-xl hover:scale-105 transition-transform duration-300"
              >
                <div className="p-4 sm:p-5 3xl:p-8 flex items-center justify-center">
                  <img
                    src="/leads-header-logo.webp"
                    alt="LEADS Next Gen Centre - Ramaiah University of Applied Sciences"
                    className="h-12 sm:h-16 3xl:h-20 w-auto object-contain"
                  />
                </div>
              </BorderGlow>

              <div className="text-white/80 font-bold text-xs sm:text-sm 3xl:text-base uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 border border-white/20">
                In Collaboration With
              </div>

              <BorderGlow
                edgeSensitivity={30}
                glowColor="330 85 50"
                backgroundColor="#FFFFFF"
                borderRadius={28}
                glowRadius={40}
                glowIntensity={1.2}
                colors={["#9C1256", "#DE3F11", "#361C6A"]}
                animated={true}
                className="shadow-xl hover:scale-105 transition-transform duration-300"
              >
                <a
                  href="https://www.msruas.ac.in/school/faculty-of-management-and-commerce"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 sm:p-5 3xl:p-8 flex items-center justify-center cursor-pointer"
                >
                  <img
                    src="/fmc-logo-white.webp"
                    alt="Faculty of Management and Commerce - RUAS"
                    className="h-12 sm:h-16 3xl:h-20 w-auto object-contain"
                  />
                </a>
              </BorderGlow>
            </div>

            <p className="text-xs sm:text-sm 3xl:text-lg text-[#E2D9F3]/90 max-w-2xl mx-auto pt-2 font-medium">
              LEADS Next-Gen Centre operates in strategic academic collaboration with the Faculty of Management and Commerce (FMC) at M. S. Ramaiah University of Applied Sciences (RUAS).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 [WHITE/LIGHT]: VISION & MISSION BENTO */}
      <section className="py-24 3xl:py-36 bg-[#FDFBFF] text-[#1E0C3D] border-y border-purple-100">
        <div className="max-w-7xl 2xl:max-w-[1700px] 3xl:max-w-[2200px] 4xl:max-w-[2800px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-12">
          <div className="text-center max-w-2xl 3xl:max-w-4xl mx-auto mb-16 3xl:mb-24">
            <div className="text-xs 3xl:text-base font-bold uppercase tracking-wider text-[#9C1256] mb-2">
              Foundational Philosophy
            </div>
            <h2 className="text-3xl sm:text-4xl 2xl:text-5xl 3xl:text-6xl font-extrabold text-[#1E0C3D]">
              Our Strategic Imperative
            </h2>
            <p className="text-sm sm:text-base 2xl:text-xl 3xl:text-2xl text-slate-600 mt-2">
              Bridging the leadership gap through non-technical mastery and sustainable vision.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 3xl:gap-12">
            {/* Vision Card */}
            <BorderGlow
              edgeSensitivity={30}
              glowColor="330 85 50"
              backgroundColor="#FFFFFF"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={1.0}
              colors={["#9C1256", "#DE3F11", "#361C6A"]}
              animated={true}
              className="h-full shadow-md hover:shadow-xl transition-all"
            >
              <div className="p-8 3xl:p-12 space-y-4 3xl:space-y-6">
                <div className="w-12 h-12 3xl:w-16 3xl:h-16 rounded-2xl bg-gradient-to-br from-[#9C1256] to-[#DE3F11] text-white flex items-center justify-center shadow-md">
                  <Sparkles className="w-6 h-6 3xl:w-8 3xl:h-8 text-white" />
                </div>
                <h3 className="text-2xl 3xl:text-3xl font-bold text-[#1E0C3D]">Our Vision</h3>
                <p className="text-xs sm:text-sm 2xl:text-base 3xl:text-lg text-slate-600 leading-relaxed">
                  To empower future leaders to be purpose-driven, ethical changemakers who champion sustainable innovation, non-technical capability excellence, and shape an equitable, resilient future for Bharat and the world.
                </p>
              </div>
            </BorderGlow>

            {/* Mission Card */}
            <BorderGlow
              edgeSensitivity={30}
              glowColor="330 85 50"
              backgroundColor="#FFFFFF"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={1.0}
              colors={["#9C1256", "#DE3F11", "#361C6A"]}
              animated={true}
              className="h-full shadow-md hover:shadow-xl transition-all"
            >
              <div className="p-8 3xl:p-12 space-y-4 3xl:space-y-6">
                <div className="w-12 h-12 3xl:w-16 3xl:h-16 rounded-2xl bg-gradient-to-br from-[#9C1256] to-[#DE3F11] text-white flex items-center justify-center shadow-md">
                  <Target className="w-6 h-6 3xl:w-8 3xl:h-8 text-white" />
                </div>
                <h3 className="text-2xl 3xl:text-3xl font-bold text-[#1E0C3D]">Our Mission</h3>
                <p className="text-xs sm:text-sm 2xl:text-base 3xl:text-lg text-slate-600 leading-relaxed">
                  To build an active ecosystem where experiential learning, high-stakes leadership simulations, and executive mentorship elevate individuals, enterprises, and communities — turning raw knowledge into purposeful, sustainable leadership action.
                </p>
              </div>
            </BorderGlow>
          </div>
        </div>
      </section>

      {/* SECTION 3 [PURPLE]: ORGANOGRAM / STRUCTURE CHART */}
      <section className="py-10 sm:py-24 3xl:py-36 bg-[#241147] text-white">
        <AnimatedContent
          distance={130}
          direction="vertical"
          duration={1.2}
          ease="power3.out"
          initialOpacity={0.2}
          animateOpacity
          scale={1.05}
          threshold={0.2}
        >
          <div className="max-w-7xl 2xl:max-w-[1700px] 3xl:max-w-[2200px] 4xl:max-w-[2800px] mx-auto px-2 sm:px-6 lg:px-8 3xl:px-12">
            <div className="text-center max-w-3xl 3xl:max-w-5xl mx-auto mb-6 sm:mb-16 3xl:mb-24">
              <div className="text-xs 3xl:text-base font-bold uppercase tracking-wider text-[#DE3F11] mb-1 sm:mb-2">
                Organizational Hierarchy
              </div>
              <h2 className="text-2xl sm:text-4xl 2xl:text-5xl 3xl:text-6xl font-extrabold text-white">
                Institutional Governance Structure
              </h2>
              <p className="text-xs sm:text-base 3xl:text-xl text-[#E2D9F3] mt-1.5 sm:mt-2">
                Comprehensive structural organogram representing the executive leadership, faculty leads, and student council governance at LEADS Next-Gen Centre.
              </p>
            </div>

            {/* Interactive Governance Hierarchy & Organogram */}
            <OrganogramChart
              activeRoleGroup={activeTab}
              onSelectRoleGroup={(group) => {
                setActiveTab(group);
                const el = document.getElementById("members-directory-section");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
            />
          </div>
        </AnimatedContent>
      </section>

      {/* SECTION 4 [WHITE/LIGHT]: PARTITIONS OF ALL MEMBERS DIRECTORY */}
      <section
        id="members-directory-section"
        className="py-24 3xl:py-36 bg-[#F7F4FC] text-[#1E0C3D] border-y border-purple-100 scroll-mt-20"
      >
        <div className="max-w-7xl 2xl:max-w-[1700px] 3xl:max-w-[2200px] 4xl:max-w-[2800px] mx-auto px-2.5 sm:px-6 lg:px-8 3xl:px-12">
          <div className="text-center max-w-3xl 3xl:max-w-5xl mx-auto mb-10 3xl:mb-16">
            <div className="text-xs 3xl:text-base font-bold uppercase tracking-wider text-[#9C1256] mb-2">
              Members Directory
            </div>
            <h2 className="text-3xl sm:text-4xl 2xl:text-5xl 3xl:text-6xl font-extrabold text-[#1E0C3D]">
              Leadership, Committees & Advisory Board
            </h2>
            <p className="text-sm sm:text-base 2xl:text-xl 3xl:text-2xl text-slate-600 mt-2">
              Explore the partitioned councils, faculty committees, and student executive teams driving LEADS initiatives.
            </p>
          </div>

          {/* Partition Filter Tabs matching the official Organogram */}
          <div className="flex flex-wrap items-center justify-center gap-2 3xl:gap-4 mb-16 3xl:mb-24">
            {tabOptions.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-4 py-2.5 3xl:px-7 3xl:py-4 rounded-xl 3xl:rounded-2xl text-xs 3xl:text-lg font-bold transition-all duration-300 ${
                  activeTab === tab.value
                    ? "bg-gradient-to-r from-[#9C1256] to-[#DE3F11] text-white shadow-md scale-105"
                    : "bg-white text-[#361C6A] border border-purple-200 shadow-sm hover:border-[#DE3F11]/50 hover:bg-purple-50/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* PARTITIONS CONTAINER */}
          <div className="space-y-12 sm:space-y-20 3xl:space-y-28">
            {visiblePartitions.map((partition) => {
              const chromaItems = mapToChromaItems(partition.members);
              return (
                <div
                  key={partition.id}
                  id={partition.id}
                  className="p-3.5 sm:p-10 3xl:p-16 rounded-2xl sm:rounded-3xl 3xl:rounded-[40px] bg-white border border-purple-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Partition Header */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-purple-100 pb-6 3xl:pb-10 mb-8 3xl:mb-12 gap-4">
                    <div>
                      <div className="flex items-center gap-2.5 3xl:gap-4 mb-2 3xl:mb-4">
                        <span className="px-3 py-1 3xl:px-5 3xl:py-2 rounded-full text-[11px] 3xl:text-base font-bold uppercase tracking-wider bg-[#361C6A] text-white">
                          {partition.badge}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl 2xl:text-4xl 3xl:text-5xl font-extrabold text-[#1E0C3D]">
                        {partition.title}
                      </h3>
                      <p className="text-xs sm:text-sm 2xl:text-base 3xl:text-xl text-slate-600 mt-1 max-w-3xl 3xl:max-w-5xl">
                        {partition.description}
                      </p>
                    </div>
                  </div>

                  {/* Partition Content */}
                  {partition.id === "governing-advisory" ? (
                    <div className="space-y-14">
                      {[
                        {
                          subTitle: "Board of Governing Council",
                          subBadge: "Governing Council",
                          subMembers: partition.members.filter(
                            (m) => m.advisorySubGroup === "Board of Governing Council"
                          ),
                          columns: 3,
                        },
                        {
                          subTitle: "Corporate Advisory Council",
                          subBadge: "Corporate Advisory",
                          subMembers: partition.members.filter(
                            (m) => m.advisorySubGroup === "Corporate Advisory Council"
                          ),
                          columns: 5,
                        },
                        {
                          subTitle: "Academic Advisory Council",
                          subBadge: "Academic Advisory",
                          subMembers: partition.members.filter(
                            (m) => m.advisorySubGroup === "Academic Advisory Council"
                          ),
                          columns: 5,
                        },
                      ].map((subGroup, subIdx) => {
                        if (subGroup.subMembers.length === 0) return null;
                        const subChromaItems = mapToChromaItems(subGroup.subMembers);
                        return (
                          <div key={subIdx} className="space-y-6 pt-6 border-t border-purple-100 first:border-t-0 first:pt-0">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
                              <div className="flex items-center space-x-3">
                                <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-gradient-to-r from-[#9C1256] to-[#DE3F11] text-white shadow-xs">
                                  {subGroup.subBadge}
                                </span>
                                <h4 className="text-xl sm:text-2xl font-black text-[#1E0C3D]">
                                  {subGroup.subTitle}
                                </h4>
                              </div>
                            </div>

                            <div style={{ position: "relative" }}>
                              <ChromaGrid
                                items={subChromaItems}
                                radius={325}
                                columns={subGroup.columns}
                                damping={0.45}
                                fadeOut={0.6}
                                ease="power3.out"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{ position: "relative" }}>
                      <ChromaGrid
                        items={chromaItems}
                        radius={325}
                        columns={partition.columns}
                        cardScale={partition.id === "student-advisory-council" ? 1.3 : 1}
                        damping={0.45}
                        fadeOut={0.6}
                        ease="power3.out"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 [PURPLE]: INSTITUTIONAL AFFILIATION SHOWCASE */}
      <section className="py-20 3xl:py-32 bg-[#241147] text-white">
        <div className="max-w-7xl 2xl:max-w-[1700px] 3xl:max-w-[2200px] 4xl:max-w-[2800px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-12">
          <BorderGlow
            edgeSensitivity={30}
            glowColor="330 85 50"
            backgroundColor="#2A1454"
            borderRadius={28}
            glowRadius={45}
            glowIntensity={1.1}
            colors={["#9C1256", "#DE3F11", "#FFFFFF"]}
            animated={true}
            className="shadow-2xl"
          >
            <div className="p-8 sm:p-12 3xl:p-20 text-center relative overflow-hidden">
              <div className="w-16 h-16 3xl:w-20 3xl:h-20 rounded-2xl bg-[#361C6A] border border-[#DE3F11]/40 text-[#DE3F11] flex items-center justify-center mx-auto mb-6 3xl:mb-8 shadow-md">
                <Building2 className="w-8 h-8 3xl:w-10 3xl:h-10" />
              </div>
              <h2 className="text-2xl sm:text-3xl 2xl:text-4xl 3xl:text-5xl font-extrabold text-white mb-3 3xl:mb-6">
                Academic & Leadership Rigor
              </h2>
              <p className="text-sm sm:text-base 2xl:text-xl 3xl:text-2xl text-[#E2D9F3] max-w-2xl 3xl:max-w-4xl mx-auto leading-relaxed">
                LEADS Next Gen Centre combines empirical academic rigor with practical national leadership execution to empower future founders and institutional changemakers.
              </p>
            </div>
          </BorderGlow>
        </div>
      </section>

      <ScrollToTop
        targetId="members-directory-section"
        label="Back to Leadership, Committees & Advisory Board"
      />
    </div>
  );
}
