export interface LEADSEventEdition {
  id: string;
  placeholderId?: number;
  title: string;
  date: string;
  location: string;
  attendees: string;
  photo: string;
  overview: string;
  keyTopics: string[];
  keySpeakers: string[];
  outcomes: string[];
}

export interface LEADSEvent {
  id: string;
  placeholderId?: number;
  name: string;
  seriesName: string;
  category: "Summit" | "Workshop" | "Roundtable" | "Conclave" | "Outreach" | "Catalyst" | "Expert Talk" | "Fireside Talk" | "Boardroom Battle" | "Sustainability" | "Institutional";
  subCategory: "Institutional Ceremonies" | "Outreach" | "Catalyst Leadership Talk Series" | "Expert Talks" | "Fireside Talks" | "Boardroom Battles" | "Sustainability";
  tagline: string;
  date: string;
  location: string;
  attendees: string;
  badgeColor: string;
  logoSvg: string;
  photo: string;
  gallery: string[];
  description: string;
  seriesHighlights: string[];
  outcomes: string[];
  speakers: string[];
  externalLink?: string;
  featured?: boolean;
  editions: LEADSEventEdition[];
}

// Timestamp of the latest date in a label such as "3–5 Nov 2026" or "22–23 Aug 2026 • 12–13 Sep 2026".
export function latestDate(label: string): number {
  const months = "JanFebMarAprMayJunJulAugSepOctNovDec";
  const pattern = /(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{4})/g;
  const times = Array.from(label.matchAll(pattern), (m) => Date.UTC(Number(m[3]), months.indexOf(m[2]) / 3, Number(m[1])));
  return Math.max(0, ...times);
}

const EVENT_RECORDS: LEADSEvent[] = [
  // 1. Institutional Ceremonies
  {
    id: "leads-inaugural-function",
    placeholderId: 58,
    name: "LEADS Next Gen Centre – Inauguration (Official Launch & Plenary Sessions)",
    seriesName: "Official Launch & Plenary Sessions",
    category: "Conclave",
    subCategory: "Institutional Ceremonies",
    tagline: "Formally opened by Dr. C. N. Manjunath & Mr. Ramanan Ramanathan under theme Sankalp Se Siddhi",
    date: "31 Jul 2025",
    location: "Ramaiah University Campus, Bengaluru",
    attendees: "100 Students • 12 Faculty Benefited",
    badgeColor: "bg-purple-100 text-[#9C1256] border-purple-200",
    logoSvg: "graduation-cap",
    photo: "/images/gallery/leads-inaugural-function.webp",
    gallery: ["/images/gallery/leads-inaugural-function.webp", "/images/gallery/g11.webp", "/images/gallery/g1.webp", "/images/gallery/g2.webp"],
    featured: true,
    description:
      "Inaugurated by Dr. C. N. Manjunath and Mr. Ramanan Ramanathan under the theme Sankalp Se Siddhi, the summit opened with a formal badging ceremony inducting the student leadership core committee and defining its operational roadmap. Plenary sessions led by Prof. Dr. K. M. Sharath Kumar, Dr. Subhadeep Mukherjee, and global leaders—including Dr. Kishore Rao (Aequs INFRA), Mr. Shaju Mangalam (FICCI), Mr. Balvir Talwar (BHEL), and Dr. Charles Chow (East-West Group)—focused on deep-tech revolutions, sustainable innovation, financial literacy, and ethical leadership for Viksit Bharat 2047.",
    seriesHighlights: [
      "Keynote addresses by Dr. C. N. Manjunath (Padma Shri) & Mr. Ramanan Ramanathan (Former Mission Director, AIM)",
      "Official badging ceremony inducting the student leadership core committee and establishing its functional roadmap",
      "Strategic addresses by Prof. Dr. K. M. Sharath Kumar and Dr. Subhadeep Mukherjee",
      "Four plenary sessions on deep-tech revolutions, sustainable innovation, and leadership paradigms for Viksit Bharat 2047",
      "Industry interactions with Dr. Kishore Rao (Aequs INFRA), Mr. Shaju Mangalam (FICCI Karnataka), Mr. Balvir Talwar (BHEL), and Dr. Charles Chow (East-West Group, Singapore)"
    ],
    outcomes: [
      "Hands-On Leadership: The badging ceremony empowered the student committee with real-world experience managing an operational roadmap, teamwork, and crisis problem-solving.",
      "Executive Mentorship & Skills: Direct interaction with global leaders bridged academic theory with corporate reality, building crucial skills in structured thinking, financial literacy, and cross-cultural competence.",
      "Official launch and operational charter establishment for LEADS Next Gen Centre"
    ],
    speakers: [
      "Dr. C. N. Manjunath (Padma Shri & Renowned Healthcare Stalwart)",
      "Mr. Ramanan Ramanathan (Former Mission Director, AIM & Chairperson, DST GoI)",
      "Prof. Dr. K. M. Sharath Kumar (Dean, FMC, RUAS & Chief Advisor, LEADS)",
      "Dr. Subhadeep Mukherjee (Centre Head, LEADS)",
      "Dr. Kishore Rao (CEO, Aequs INFRA SEZ)",
      "Mr. Shaju Mangalam (Head & Director, FICCI Karnataka)",
      "Mr. Balvir Talwar (Former ED, BHEL)",
      "Dr. Charles Chow (Managing Director, East-West Group, Singapore)"
    ],
    editions: []
  },
  {
    id: "national-leadership-day-badging",
    placeholderId: 60,
    name: "National Leadership Day – Badging Ceremony & Distinguished Guest Talks",
    seriesName: "Induction & Badging Ceremony",
    category: "Conclave",
    subCategory: "Institutional Ceremonies",
    tagline: "Official Induction of LEADS Advisory & Core Council by Padmashree Awardee Dr. Vijayalakshmi Deshmane",
    date: "20 Feb 2026",
    location: "Ramaiah University Campus, Bengaluru",
    attendees: "200 Students • 10 Faculty Benefited",
    badgeColor: "bg-purple-100 text-[#9C1256] border-purple-200",
    logoSvg: "award",
    photo: "/events/National Leadership Day – Badging Ceremony & Distinguished Guest Talks.webp",
    gallery: ["/events/National Leadership Day – Badging Ceremony & Distinguished Guest Talks.webp", "/images/gallery/g3.webp", "/images/gallery/g4.webp"],
    featured: true,
    description: "Celebrating National Leadership Day, the Centre held a formal Badging Ceremony to induct advisory and core student council members. Led by Chief Guest and 2025 Padmashree Awardee Dr. Vijayalakshmi Deshmane, alongside Mr. Kumar Ravi (Senior VP, BCIC) and Dr. Naganagouda S J (Honorary Secretary, NHRD), leaders pinned badges on the inductees. Keynote sessions highlighted compassionate leadership, corporate governance, and professional networking, setting high standards of institutional accountability.",
    seriesHighlights: [
      "Formal pinned Badging Ceremony inducting LEADS Student Council and Core Committee members",
      "Keynote address by 2025 Padmashree Awardee Dr. Vijayalakshmi Deshmane on values-based, compassionate leadership",
      "Strategic corporate insights by Mr. Kumar Ravi (Senior VP, BCIC) & Dr. Naganagouda S J (Honorary Secretary, NHRD)",
      "Direct reflective interactions establishing elite long-term mentorship and sustained professional networking",
      "Commitment to value-driven initiatives elevating peer collaboration and ethical nation-building"
    ],
    outcomes: [
      "Successfully inducted and badged all advisory and core members by Chief Guest Dr. Vijayalakshmi Deshmane, increasing overall accountability.",
      "Enhanced student motivation and established strong professional networks by facilitating direct interaction with high-profile corporate and medical leaders."
    ],
    speakers: [
      "Dr. Vijayalakshmi Deshmane (2025 Padmashree Awardee & Former Director, Kidwai Memorial Institute of Oncology)",
      "Mr. Kumar Ravi (Senior Vice President, BCIC Karnataka)",
      "Dr. Naganagouda S J (Honorary Secretary, NHRD Bengaluru)",
      "Prof. (Dr.) K. M. Sharath Kumar (Dean, FMC, RUAS & Chief Advisor, LEADS)",
      "Dr. Subhadeep Mukherjee (Centre Head, LEADS)"
    ],
    editions: []
  },
  {
    id: "educational-excellence-awards-2026",
    placeholderId: 90,
    name: "Educational Excellence Awards Ceremony 2026",
    seriesName: "Institutional Ceremonies",
    category: "Institutional",
    subCategory: "Institutional Ceremonies",
    tagline: "Dr. Pallabi Mund and Dr. Subhadeep Mukherjee honoured for industry-academia partnership and start-up incubation",
    date: "30 Sep 2026",
    location: "MDP Room, M. S. Ramaiah University of Applied Sciences, Bengaluru",
    attendees: "Awardees, Guests & Students",
    badgeColor: "bg-purple-100 text-[#9C1256] border-purple-200",
    logoSvg: "award",
    photo: "/events/Educational Excellence Awards Ceremony 2026.webp",
    gallery: ["/events/Educational Excellence Awards Ceremony 2026.webp"],
    featured: false,
    description: "Organised by Abhivandana Foundation and AIMS (Karnataka & Kerala Chapter), hosted by the Faculty of Management and Commerce and co-hosted by LEADS Next Gen Centre, the ceremony recognised contributions to education. Dr. Pallabi Mund, Centre Head, LEADS, received the Industry-Academia Partnership Award, and Dr. Subhadeep Mukherjee, CEO, RTBI, received the Best Incubator for the Start-ups & Innovation Award.",
    seriesHighlights: [
      "Industry-Academia Partnership Award to Dr. Pallabi Mund",
      "Best Incubator for the Start-ups & Innovation Award to Dr. Subhadeep Mukherjee",
      "Awards across 13 categories recognising leaders and institutions in education",
      "Vote of thanks by Dr. Subhadeep Mukherjee on behalf of the host institute"
    ],
    outcomes: [
      "Recognition for MSRUAS: The awards highlighted the university's work in start-up development, innovation and industry-academia collaboration.",
      "Industry-Academia Connect: The ceremony reinforced the value of stronger links between institutions and industry."
    ],
    speakers: [
      "Prof. Kuldeep Kumar Raina (Vice Chancellor, RUAS) – Chief Guest",
      "Ms. Yesashwini Ramaswamy (Founder & CEO, Culturelytics) – Guest of Honour",
      "Dr. P. Narayana Reddy (National Treasurer & RVP, AIMS) – Presiding Officer"
    ],
    editions: []
  },

  // 2. Outreach Events
  {
    id: "9th-state-level-seminar",
    placeholderId: 62,
    name: "9th State Level Seminar – \"Transformation for the Nation\"",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "Youth Leadership, Personal Transformation & Civic Responsibility for National Progress",
    date: "14 Aug 2025",
    location: "Convention Hall, Bengaluru",
    attendees: "40 Students • 5 Faculty Benefited",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/9th State Level Seminar.webp",
    gallery: ["/events/9th State Level Seminar.webp", "/images/gallery/g2.webp", "/images/gallery/g3.webp"],
    featured: false,
    description: "Co-organised by Vishwamanava Yuva Vedike and Queen's Global Management Solutions, the 9th State-Level Seminar examined personal transformation as the cornerstone of national progress. Keynotes by Sri Ullas Kamath and Dr. C. Somasekhara IAS focused on higher education's role in entrepreneurship and continuous self-reinvention. The closing panel, featuring ACP Dr. Priyadarshini Sanikopp and grassroots leaders, reinforced civic duty, innovation, and resilience.",
    seriesHighlights: [
      "Five focused seminar sessions on personal transformation as the core engine of national progress",
      "Keynote by Sri Ullas Kamath on higher education fostering critical thinking and entrepreneurship",
      "Administrative leadership address by Dr. C. Somasekhara, IAS on continuous self-reinvention and societal contribution",
      "Citizen responsibility masterclass by Sri Mahesh Masal on the personal 'I' factor in civic duty",
      "Closing panel with ACP Dr. Priyadarshini Sanikopp, Dr. Varunmurthy, Ms. Gangavva Neelappa Harijana, and Dr. Manjunath"
    ],
    outcomes: [
      "National Thought Leadership Exposure: Students gained direct exposure to national thought leaders, strengthening their understanding of self-leadership and national development.",
      "Social Responsibility and Civic Action: Participants were inspired to apply transformation principles toward social responsibility, grassroots innovation, and nation-building."
    ],
    speakers: [
      "Sri Ullas Kamath (Corporate Leader & Entrepreneurship Advocate)",
      "Dr. C. Somasekhara, IAS (Distinguished Administrator)",
      "Sri Mahesh Masal (Civic Thought Leader)",
      "ACP Dr. Priyadarshini Sanikopp (Assistant Commissioner of Police)",
      "Dr. Varunmurthy (Rebuild India Foundation)",
      "Ms. Gangavva Neelappa Harijana (Grassroots Leader)",
      "Dr. Manjunath (Baby Science)",
      "Dr. Madhurani Gowda (Seminar Moderator)"
    ],
    editions: []
  },
  {
    id: "new-delhi-visit",
    placeholderId: 63,
    name: "Educational & Cultural Visit to New Delhi",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "Experiential Learning Delegation to Rashtrapati Bhavan, iPHEX 2025 & Bharat Mandapam",
    date: "3–6 Sep 2025",
    location: "Rashtrapati Bhavan, IITF & Key Landmarks, New Delhi",
    attendees: "6 Students • 1 Faculty Benefited",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/Educational & Cultural Visit to New Delhi.webp",
    gallery: ["/events/Educational & Cultural Visit to New Delhi.webp", "/images/gallery/g3.webp", "/images/gallery/g4.webp"],
    featured: false,
    description: "Six FMC students completed an educational and cultural visit to New Delhi, integrating governance insight with global industry exposure. The delegation toured Rashtrapati Bhavan (Durbar Hall, Presidential diplomatic chambers, tribal heritage gallery), the Supreme Court, Pharma Med 2025, and iPHEX 2025 at Bharat Mandapam, concluding with the Pradhan Mantri Sangrahalaya and India Gate tribute.",
    seriesHighlights: [
      "Guided tour of Rashtrapati Bhavan including Durbar Hall, Presidential diplomatic rooms, and tribal heritage gallery",
      "Supreme Court of India and ministerial residence educational visit",
      "Industry networking at Pharma Med 2025 Expo and 11th edition of iPHEX 2025 at Bharat Mandapam",
      "Interactive digital visit to Pradhan Mantri Sangrahalaya and India Gate tiranga light tribute"
    ],
    outcomes: [
      "Global Industry Exposure: Students gained global industry exposure across two major expos (Pharma Med and iPHEX 2025), building direct professional connections with international healthcare delegates.",
      "National Heritage & Governance Insight: Participants developed a sharper sense of India's governance and heritage through first-hand access to Rashtrapati Bhavan, the Supreme Court, and the Prime Ministers' Museum."
    ],
    speakers: [
      "Rashtrapati Bhavan Protocol Officers",
      "iPHEX 2025 International Healthcare Delegates",
      "Pharma Med 2025 Industrial Leads",
      "FMC RUAS Faculty Escort"
    ],
    editions: []
  },
  {
    id: "nhrd-bangalore-chapter",
    placeholderId: 64,
    name: "NHRD Bangalore Chapter – Thought Leadership Meet",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "\"Getting Market Benchmarking Right: What Works, What Fails, What Matters\" with Mercer India",
    date: "30 Apr 2026",
    location: "SJIM's Loyola Auditorium, Bangalore",
    attendees: "2 Students • 1 Faculty Benefited",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/NHRD Bangalore Chapter – Thought Leadership Meet.webp",
    gallery: ["/events/NHRD Bangalore Chapter – Thought Leadership Meet.webp", "/images/gallery/g4.webp"],
    featured: false,
    description: "Attending NHRD's Thought Leadership Meet at SJIM, students engaged in a masterclass by Ms. Malathi KS (Director of Rewards Consulting, Mercer India). Analyzing corporate case studies of compensation misallocation, the session introduced a three-dimensional skill-based pay model (availability, criticality, replaceability) and practical compensation evaluation frameworks under the new Labour Code standards.",
    seriesHighlights: [
      "Keynote address by Ms. Malathi KS (Director of Rewards Consulting, Mercer India) on market benchmarking",
      "Real-world forensic analysis of ₹8 crore and ₹22 crore compensation misallocation case studies",
      "Introduction of three-dimension skill-based pay model: availability, criticality, and replaceability",
      "Navigating the new Labour Code's 50% basic-wage requirement and ten-question survey evaluation checklist",
      "Pre-session executive networking hour giving direct access to senior HR practitioners"
    ],
    outcomes: [
      "Compensation & Attrition Dynamics: Students gained practical insights into how compensation decisions influence attrition and business outcomes.",
      "Skill-Based Pay Framework: Participants gained a practical evaluation checklist and a skill-based pay framework applicable beyond the classroom."
    ],
    speakers: [
      "Ms. Malathi KS (Director of Rewards Consulting, Mercer India)",
      "NHRD Bangalore Chapter Executive Committee",
      "Senior HR Leaders across Bosch, Volvo, and Infosys"
    ],
    editions: []
  },
  {
    id: "bma-generative-economies",
    placeholderId: 65,
    name: "BCIC Roundtable Discussion on Generative Economy",
    seriesName: "Outreach Programmes",
    category: "Roundtable",
    subCategory: "Outreach",
    tagline: "\"Ushering the AI-Driven Industrial Era\" Hosted by Dassault Systèmes",
    date: "10 May 2026",
    location: "Dassault Systèmes, Bengaluru",
    attendees: "10 Students • 4 Faculty Benefited",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/BCIC Roundtable Discussion.webp",
    gallery: ["/events/BCIC Roundtable Discussion.webp", "/images/gallery/g5.webp"],
    featured: false,
    description: "BCIC organized an Expert Committee roundtable hosted by Dassault Systèmes on 'Generative Economy – Ushering the AI-Driven Industrial Era.' Tech leaders from Rolls Royce (IAMPL), Bosch, and ANSCER Robotics addressed digital twins, smart value chains, and compressed production cycles, enhancing Industry 4.0 readiness across regional manufacturing ecosystems.",
    seriesHighlights: [
      "Exclusive BCIC Expert Committee roundtable hosted at Dassault Systèmes with 35 industry delegates",
      "Keynote delivered via an innovative AI voice interface by Chairman G. Prakash",
      "High-level panel featuring tech leaders from Rolls Royce (IAMPL), Bosch, and ANSCER Robotics",
      "Strategies for digital twins, smart value chains, rising cost pressures, and compressed delivery cycles",
      "Enhancing Industry 4.0 readiness and intelligent automation among regional MSMEs"
    ],
    outcomes: [
      "Digital Twin Strategy: Delegates and students mapped actionable approaches to manage product complexity and time-to-market constraints using digital twinning.",
      "Ecosystem Collaboration: Strengthened structural networks between corporate tech providers and local MSMEs to accelerate AI integration."
    ],
    speakers: [
      "Chairman G. Prakash (BCIC Expert Committee)",
      "Executive Leaders from Dassault Systèmes",
      "Tech Leaders from Rolls Royce (IAMPL)",
      "Senior Representatives from Bosch & ANSCER Robotics"
    ],
    editions: []
  },
  {
    id: "fkcci-msme-conclave",
    placeholderId: 66,
    name: "FKCCI Global MSME Conclave 2026",
    seriesName: "Outreach Programmes",
    category: "Conclave",
    subCategory: "Outreach",
    tagline: "\"Sankalp to Siddhi – From Local Resolve to Global Realization\" at Palace Grounds",
    date: "29–31 May 2026",
    location: "Tripuravasini, Palace Grounds, Bangalore",
    attendees: "8 Students • 2 Faculty Benefited",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/FKCCI Global MSME Conclave 2026.webp",
    gallery: ["/events/FKCCI Global MSME Conclave 2026.webp", "/images/gallery/g6.webp"],
    featured: false,
    description: "At the FKCCI Global MSME Conclave at Palace Grounds, student delegates explored strategies supporting India's USD 10 trillion economy. Across Industry 4.0 automation tracks, cash-flow masterclasses, succession frameworks, and vendor development sessions, students connected directly with corporate buyers and visited the engineering and robotics innovation expo.",
    seriesHighlights: [
      "Strategic conclave aligning MSMEs with India's vision of a USD 10 trillion economy",
      "Operations & Technology track on automation, robotics, and Industry 4.0 practices",
      "Masterclasses on cash-flow planning, succession frameworks, and IPO readiness for capital-raising",
      "Vendor Development Master Classes enabling direct interaction between MSMEs and corporate buyers",
      "Exhibition floor access and MSME Excellence Awards ceremony"
    ],
    outcomes: [
      "Entrepreneurial & Operational Mastery: LEADS Next Gen Centre members and student delegates gained practical insights into entrepreneurship, MSME business challenges, digital transformation, finance management, export readiness and succession planning.",
      "Supply Chain & IPO Readiness: Exposure to vendor development, IPO readiness and global supply chain integration; strengthened entrepreneurial mindset and industry awareness."
    ],
    speakers: [
      "FKCCI Office Bearers & Trade Committee Chairs",
      "Ministry of Micro, Small & Medium Enterprises (MSME) Representatives",
      "Corporate Supply Chain Directors & Financial Structuring Leads"
    ],
    editions: []
  },
  {
    id: "bcic-esg-awards",
    placeholderId: 65,
    name: "BCIC Annual EHS & Sustainability Awards – 3rd Edition",
    seriesName: "Outreach Programmes",
    category: "Sustainability",
    subCategory: "Outreach",
    tagline: "\"Advancing Sustainability Towards Net Zero\" Recognizing Corporate Climate Leadership",
    date: "14 May 2026",
    location: "Bengaluru",
    attendees: "8 Students • 1 Faculty Benefited",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/BCIC Annual EHS & Sustainability Awards.webp",
    gallery: ["/events/BCIC Annual EHS & Sustainability Awards.webp", "/images/gallery/g7.webp"],
    featured: false,
    description: "LEADS delegates attended the 3rd BCIC EHS & Sustainability Awards. Featuring case presentations by TTK Prestige on ₹79 crore green capex and wage-tied KPIs, IIM Bangalore's AI-driven India BRSR Index, and enterprise Global Energy Command Centres, the forum demonstrated how sustainability serves as an essential, measurable business discipline.",
    seriesHighlights: [
      "Recognition of sustainability leaders across climate action, water management, circularity, and employee diversity",
      "Case presentation by TTK Prestige on ₹79 crore sustainability capex and tying 20% employee pay to green KPIs",
      "Presentation of the new AI-powered India BRSR Index benchmarking top 1,000 listed Indian corporations",
      "Showcase of Global Energy Command Centre monitoring 21 enterprise campuses with 50% higher efficiency",
      "Benchmarking sustainability as a core operational discipline versus routine compliance checkmarking"
    ],
    outcomes: [
      "Frontiers of Sustainable Business Practice: LEADS students gained exposure to frontiers of sustainable business practice; insights into BRSR reporting, ESG rating frameworks, circular economy, Scope 3 supply chain engagement and climate action.",
      "Embedded Business Discipline: Reinforced that sustainability is an embedded business discipline, not merely a compliance exercise.",
      "Sustainability Leadership Orientation: Strengthened sustainability-conscious leadership orientation among participating students."
    ],
    speakers: [
      "Chief Manufacturing Officer, TTK Prestige",
      "IIM Bangalore BRSR Index Research Team",
      "Global IT Enterprise Sustainability Directors",
      "BCIC EHS & Sustainability Committee Office Bearers"
    ],
    editions: []
  },
  {
    id: "nhrd-youth-conclave-ias-2026",
    placeholderId: 85,
    name: "Youth Conclave & Industry Academia Summit (IAS) – 2026",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "Leadership, Rewritten: The Language of Future Leaders – Empathy, Excellence & Empowerment",
    date: "21 Oct 2026",
    location: "XIME, Bengaluru",
    attendees: "LEADS Student Delegates",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/NHRD Youth Conclave and Industry Academia Summit 2026.webp",
    gallery: ["/events/NHRD Youth Conclave and Industry Academia Summit 2026.webp"],
    featured: false,
    description: "LEADS Next Gen Centre attended the Youth Conclave & Industry Academia Summit, powered by NHRD Bangalore Chapter and hosted by HRuday and XIME Bangalore. Ms. Jyoti (Consilio) spoke about preparing for a changing world of work, and Dr. Naganagouda S. J. (NHRD) encouraged students to practise excellence, empathy and empowerment.",
    seriesHighlights: [
      "Preparing for a workplace shaped by artificial intelligence, automation and a multigenerational workforce",
      "Understanding the business, the customer and the technology when applying for a role",
      "Three areas for long-term professional growth: results, relationships and relevance",
      "Excellence, empathy and empowerment illustrated through examples from Indian history and society"
    ],
    outcomes: [
      "Career Readiness: Students were encouraged to strengthen their skills and competencies, build relationships, stay curious and adaptable, and protect their well-being.",
      "Responsible Leadership: The addresses highlighted perseverance, empathy, empowerment and purposeful action as foundations for leadership."
    ],
    speakers: [
      "Ms. Jyoti (HR Leader for APAC/ME, Consilio, Bengaluru)",
      "Dr. Naganagouda S. J. (Secretary, NHRD)"
    ],
    editions: []
  },
  {
    id: "seva-first-innovation-challenge-2026",
    placeholderId: 86,
    name: "SEVA First Innovation Challenge (SFIC) 2026",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "South Zone launch at IISc: identifying real problems and building solutions in the spirit of Seva",
    date: "25 Sep 2026",
    location: "Indian Institute of Science (IISc), Bengaluru",
    attendees: "LEADS Student Delegates",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/SEVA First Innovation Challenge 2026.webp",
    gallery: ["/events/SEVA First Innovation Challenge 2026.webp"],
    featured: false,
    description: "LEADS Next Gen Centre attended the South Zone launch of the SEVA First Innovation Challenge at IISc, Bengaluru. Chief Guest Shri Pralhad Joshi, Union Minister of Education, urged students to identify the problems faced by common people and develop practical solutions, with mentoring, incubation and adoption pathways for promising ideas.",
    seriesHighlights: [
      "Keynote by Shri Pralhad Joshi on problem identification and solution-oriented thinking",
      "Open to students from schools, ITIs, polytechnics, colleges and universities",
      "IISc as the South Zone nodal institute for technical evaluation and mentorship",
      "Innovation guided by the spirit of Seva towards Viksit Bharat 2047"
    ],
    outcomes: [
      "Problem-Solving Mindset: Students were encouraged to identify real problems and develop practical solutions rather than accept them.",
      "Innovation Pathways: Delegates learned how promising ideas can receive mentoring, incubation and support for real-life adoption."
    ],
    speakers: [
      "Shri Pralhad Joshi (Union Minister of Education)"
    ],
    editions: []
  },
  {
    id: "india-taiwan-summit-2026",
    placeholderId: 87,
    name: "2026 India–Taiwan Industrial Collaboration Summit",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "Electronics Manufacturing, Smart Green Technology & Smart Automotive Components",
    date: "27 Aug 2026",
    location: "The Lalit Ashok, Bengaluru",
    attendees: "LEADS Delegates",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/India Taiwan Industrial Collaboration Summit 2026.webp",
    gallery: ["/events/India Taiwan Industrial Collaboration Summit 2026.webp"],
    featured: false,
    description: "LEADS Next Gen Centre attended the 10th India–Taiwan Industrial Collaboration Summit, organised by FICCI in association with the Chinese National Federation of Industries (CNFI) and the Institute for Information Industry (III). Held during the visit of Ms. Cynthia Kiang, Deputy Minister, Ministry of Economic Affairs, Taiwan, it explored trade, investment, technology and manufacturing partnerships.",
    seriesHighlights: [
      "Inaugural plenary with government, industry and business representatives from India and Taiwan, including MoU announcements",
      "Sub-forum on EMS & Electronics Manufacturing, coordinated by ELCINA",
      "Sub-forum on Smart Green Technology, coordinated by NPC",
      "Sub-forum on Smart Automotive Components, coordinated by ACMA"
    ],
    outcomes: [
      "Bilateral Engagement: Stronger institutional and business-level engagement between government and industry stakeholders from India and Taiwan.",
      "Sectoral Opportunities: The sub-forums opened avenues for cooperation in electronics, green technology and automotive components."
    ],
    speakers: [
      "Representatives of CNFI, India Taipei Association, TECC, DPIIT, the Government of Madhya Pradesh and Taiwan's Ministry of Economic Affairs"
    ],
    editions: []
  },
  {
    id: "gears-2026-summit",
    placeholderId: 88,
    name: "GEARS 2026 – Global Higher Education & AI Readiness Summit",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "Preparing higher education institutions for artificial intelligence, with the student experience at the centre",
    date: "27 Oct 2026",
    location: "Prestige Centre for Performing Arts, Kanakapura Road, Bengaluru",
    attendees: "LEADS Delegates",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/GEARS 2026 Global Higher Education and AI Readiness Summit.webp",
    gallery: ["/events/GEARS 2026 Global Higher Education and AI Readiness Summit.webp"],
    featured: false,
    description: "LEADS Next Gen Centre was represented at GEARS 2026, presented by HigherEdBPO Inc. The one-day summit brought together academic leaders, technology executives, faculty, startup teams and students, with Prof. Sowmya Narayanan Sadagopan as Chief Guest, an international keynote by Jim Brigadier, two panel discussions and the Global Smart Campus Innovation Challenge.",
    seriesHighlights: [
      "International keynote by Jim Brigadier on using AI in higher education while keeping human judgment at the centre",
      "Panel: AI-Ready Higher Education – From Strategy to Institutional Transformation",
      "Panel: Innovation, Technology and the Future of AI-Enabled Higher Education",
      "Global Smart Campus Innovation Challenge with six finalist student and startup teams"
    ],
    outcomes: [
      "AI Readiness: Delegates heard academic and industry views on strategy, governance and responsible AI, including keeping a human in the loop for decisions about students.",
      "Young Innovators: Student and startup teams pitched AI-based smart campus ideas to an expert jury."
    ],
    speakers: [
      "Prof. Sowmya Narayanan Sadagopan (Founding Director, IIIT Bangalore) – Chief Guest",
      "Mr. Jim Brigadier (Chief Revenue Officer, Lockstep Technology Group)",
      "Dr. Naveen Yeri (Head of Data & AI for COO, Wells Fargo)",
      "Mr. Arun Kumar C. N. (Co-Founder & CEO, HigherEdBPO)"
    ],
    editions: []
  },
  {
    id: "tech-e-summit-2026",
    placeholderId: 89,
    name: "4th Edition of Tech-E Summit 2026 – Investor Connect Day",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "From Innovation to Integration: Powering the Next Wave of Tech Entrepreneurship",
    date: "6–7 Aug 2026",
    location: "Bengaluru",
    attendees: "LEADS Delegates",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/Tech-E Summit 2026.webp",
    gallery: ["/events/Tech-E Summit 2026.webp"],
    featured: false,
    description: "LEADS Next Gen Centre took part in the 4th Edition of Tech-E Summit 2026 to build startup mentoring and investor outreach. At the Investor Connect Day on 6 August, Dr. Subhadeep Mukherjee and Mr. Bhawen Maroo presented the pitch deck they had developed for Indibiotek Pvt. Ltd. to investors.",
    seriesHighlights: [
      "Startup speed dating with investors, VCs, angel investors and mentors",
      "Accelerated pitching for proof-of-concept and growth-stage startups",
      "Investor Roundtable: What Investors Seek in the Age of AI and Deep Tech",
      "Leadership Fireside: From Innovation to Integration"
    ],
    outcomes: [
      "Investor Exposure: Indibiotek Pvt. Ltd., a LEADS-mentored startup, presented its proposition to an investor audience.",
      "Ecosystem Linkages: New connections opened avenues for startup mentoring, incubation support and industry collaboration."
    ],
    speakers: [
      "Dr. Subhadeep Mukherjee (Associate Professor, FMC RUAS) – Indibiotek pitch",
      "Mr. Bhawen Maroo (BBA 6th Semester, FMC RUAS) – Indibiotek pitch"
    ],
    editions: []
  },
  {
    id: "bengaluru-skill-summit-2026",
    placeholderId: 94,
    name: "Bengaluru Skill Summit 2026",
    seriesName: "Outreach Programmes",
    category: "Outreach",
    subCategory: "Outreach",
    tagline: "Workforce 2030: Scale, Systems, Synergy",
    date: "3–5 Nov 2026",
    location: "The Lalit Ashok, Bengaluru",
    attendees: "LEADS Delegates",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-200",
    logoSvg: "users",
    photo: "/events/Bengaluru Skill Summit 2026.webp",
    gallery: ["/events/Bengaluru Skill Summit 2026.webp"],
    featured: false,
    description: "LEADS Next Gen Centre attended the second edition of Bengaluru Skill Summit, organised by the Government of Karnataka's Department of Skill Development, Entrepreneurship and Livelihood. The three-day programme brought together government, industry, academia and youth around the theme 'Workforce 2030: Scale, Systems, Synergy.'",
    seriesHighlights: [
      "Four tracks: Emerging Skills, Skills for All, Innovation and Global Skills",
      "Sessions on lifelong learning, future jobs, inclusive skilling and employability",
      "Discussions on AI-augmented skillsets and global career pathways",
      "Skill expo, youth engagement and the Kaushalya Karnataka Awards"
    ],
    outcomes: [
      "Future-Ready Skills: The programme highlighted continuous upskilling, practical skill assessment and AI-enabled capability.",
      "Collaboration: It underlined coordinated action between government, industry and academia on workforce needs."
    ],
    speakers: [
      "Shri Subroto Bagchi (Chairman, Vision Group for Skill Development) – listed keynote",
      "Dr. Gururaj ‘Desh’ Deshpande (Entrepreneur & Philanthropist) – listed keynote",
      "Dr. R. Balasubramaniam (Member, NITI Aayog) – listed keynote"
    ],
    editions: []
  },

  // 3. Catalyst Leadership Talk Series
  {
    id: "catalyst-3",
    placeholderId: 66,
    name: "Catalyst Insight: Leadership Talk Series 3.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "Breaking Down Barriers to Success with Ms. Iti Rawat (Founder, WEFT Foundation)",
    date: "29 Aug 2025",
    location: "LEADS Next Gen Centre, RUAS",
    attendees: "90 Students • 5 Faculty Benefited",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 3.0.jpg",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 3.0.jpg"],
    featured: true,
    description: "Featuring Ms. Iti Rawat, founder of the WEFT Foundation and Red Dot Initiative, Catalyst 3.0 focused on 'Breaking Down Barriers to Success.' Ms. Rawat shared frameworks on dismantling gender bias, overcoming resource constraints, and building resilient support ecosystems, inspiring students to lead value-driven inclusive initiatives.",
    seriesHighlights: [
      "Masterclass on overcoming systemic gender biases and navigating resource limitations in business",
      "Real-life entrepreneurial pathways and insights from the Red Dot Initiative by Ms. Iti Rawat",
      "Frameworks for building supportive, inclusive corporate ecosystems over narrow individual success",
      "Promoting active inclusivity, women empowerment, and value-oriented leadership"
    ],
    outcomes: [
      "Empathetic Leadership and Systemic Awareness: Student participants developed actionable frameworks for identifying and dismantling systemic gender biases and resource limitations within student organizations and future workspaces.",
      "Resilience and Confidence Building: Participating students cultivated personal leadership identities focused on emotional resilience, self-leadership, and the construction of supportive corporate peer networks."
    ],
    speakers: [
      "Ms. Iti Rawat (Visionary Founder, WEFT Foundation & Red Dot Initiative)",
      "LEADS Faculty & Student Executive Council"
    ],
    editions: []
  },
  {
    id: "catalyst-4",
    placeholderId: 67,
    name: "Catalyst Insight: Leadership Talk Series 4.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "Leadership in the Age of AI with Ms. Candida Andrade Halgekar (Accenture)",
    date: "18 Nov 2025",
    location: "LEADS Next Gen Centre, RUAS",
    attendees: "98 Students • 5 Faculty Benefited",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 4.0.jpg",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 4.0.jpg"],
    featured: false,
    description: "Featuring Ms. Candida Andrade Halgekar, Inclusion & Diversity Leader at Accenture, Catalyst 4.0 examined leadership in the AI era. The session explored deploying assistive technologies and predictive analytics to foster accessible workplaces, while emphasizing essential human capabilities like intuition, emotional intelligence, and empathy.",
    seriesHighlights: [
      "Exploration of how AI and predictive analytics are transforming conventional leadership paradigms",
      "Deploying assistive technologies to build universally inclusive and accessible corporate environments",
      "Emphasizing irreplaceable human capabilities: intuition, emotional intelligence, and empathy",
      "Personal branding, digital tool acceleration, and professional adaptability for the AI era"
    ],
    outcomes: [
      "Balanced Human-AI Synergy: Students learned to use AI for data analysis while strengthening essential human skills such as empathy, creativity, and problem-solving.",
      "Inclusive Workplace Design Literacy: Students gained practical insights into using predictive analytics and assistive technologies to create accessible and inclusive workplace environments."
    ],
    speakers: [
      "Ms. Candida Andrade Halgekar (Inclusion & Diversity Leader, Accenture)",
      "LEADS Faculty Leads & Student Organising Team"
    ],
    editions: []
  },
  {
    id: "catalyst-5",
    placeholderId: 68,
    name: "Catalyst Insight: Leadership Talk Series 5.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "From Campus to Corporate with Mr. Hemanth Kumar V (CEO, Bharat Careerconnect)",
    date: "23 Jan 2026",
    location: "LEADS Next Gen Centre, RUAS",
    attendees: "92 Students • 8 Faculty Benefited",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 5.0.jpg",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 5.0.jpg"],
    featured: false,
    description: "Featuring Mr. Hemanth Kumar V, CEO of Bharat Careerconnect Solutions, Catalyst 5.0 delivered a pragmatic roadmap for bridging academic learning and corporate expectations. The session provided actionable guidance on professional communication, corporate ethics, skilling adaptability, and real-world internship readiness.",
    seriesHighlights: [
      "Pragmatic roadmap for bridging the gap between academic education and corporate expectations",
      "National skilling insights on professional adaptability, ethical leadership, and continuous learning",
      "Masterclass on contemporary corporate communication frameworks and professional conduct protocols",
      "Actionable strategies for internships, networking opportunities, and real-world problem-solving"
    ],
    outcomes: [
      "Strategic Professional Transitioning: Student participants developed a concrete personal upskilling and career roadmap, aligning their academic learning with contemporary industry competency benchmarks.",
      "Ethical Professional Conduct and Adaptability: Participating students established a deep understanding of corporate ethics, professional communication protocols, and the adaptability required to navigate shifting industrial workspaces."
    ],
    speakers: [
      "Mr. Hemanth Kumar V (CEO, Bharat Careerconnect Solutions LLP)",
      "LEADS Industry Connect Team"
    ],
    editions: []
  },
  {
    id: "catalyst-6",
    placeholderId: 69,
    name: "Catalyst Insight: Leadership Talk Series 6.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "The Strategic Leadership Shift in Talent Acquisition with Mr. Ananth Mallya (CEO, Quan Tech Origin)",
    date: "30 Jan 2026",
    location: "LEADS Next Gen Centre, RUAS",
    attendees: "89 Students • 7 Faculty Benefited",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 6.0.jpg",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 6.0.jpg"],
    featured: false,
    description: "Featuring Mr. Ananth Mallya, CEO of Quan Tech Origin, Catalyst 6.0 analyzed the corporate shift from role-based hiring to capability-based evaluations. Through live mock aptitude exercises, students learned how recruiters prioritize lateral thinking, adaptability, and conceptual clarity over rote knowledge.",
    seriesHighlights: [
      "Analysis of corporate recruitment shift from role-based hiring to capability-based evaluation",
      "Interactive mock aptitude evaluations with real-time recruiter feedback",
      "Prioritizing lateral thinking, adaptability, and conceptual clarity in modern competitive interviews",
      "Strategic, grounded use of AI tools as career acceleration support systems"
    ],
    outcomes: [
      "Aptitude and Cognitive Skills: Students built practical competence in tackling modern aptitude and cognitive assessments through live mock simulations.",
      "Capability-Based Profile Positioning: Students learned to effectively showcase critical thinking, adaptability, and technology skills during competitive recruitment processes."
    ],
    speakers: [
      "Mr. Ananth Mallya (CEO, Quan Tech Origin)",
      "LEADS Career Acceleration Leads"
    ],
    editions: []
  },
  {
    id: "catalyst-7",
    placeholderId: 70,
    name: "Catalyst Insight: Leadership Talk Series 7.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "Catalysing Innovation and Leadership for Viksit Bharat with Prof. Udaya Raghunath Birje & IEEE",
    date: "9 May 2026",
    location: "MSRUAS RTC Campus, Bengaluru",
    attendees: "250 Students • 16 Faculty Benefited",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 7.0.jpg",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 7.0.jpg"],
    featured: false,
    description: "Co-hosted with the IEEE Bangalore Section and IEEE SB RUAS, Catalyst 7.0 featured Prof. Udaya Raghunath Birje (ThinkStreet Technologies). The interactive workshop introduced 250+ students to national opportunities in AI, semiconductors, quantum systems, and green corridors for Viksit Bharat 2047.",
    seriesHighlights: [
      "2.5-hour expert lecture and interactive workshop co-hosted with IEEE Bangalore Section & IEEE SB RUAS",
      "Keynote by Prof. Udaya Raghunath Birje on emerging opportunities in AI, semiconductors, and quantum missions",
      "Deep-dive into smart green corridors and India's sovereign technological roadmap for Viksit Bharat 2047",
      "Developing creative problem-solving, emotional intelligence, and ethical technology governance"
    ],
    outcomes: [
      "Strategic National Missions Literacy: Student innovators established deep conceptual knowledge of India's sovereign missions in AI, semiconductors, and quantum systems, identifying concrete spaces for personal and academic contributions.",
      "Academic-Industry Venture Pipeline: Participating student cohorts initiated strong collaborative networks, motivating student project groups to transition classroom research into scalable, tech-focused startup ventures."
    ],
    speakers: [
      "Prof. Udaya Raghunath Birje (Co-Founder & Director, ThinkStreet Technologies)",
      "IEEE Bangalore Section Executive Officers",
      "IEEE SB RUAS Leadership"
    ],
    editions: []
  },
  {
    id: "catalyst-8",
    placeholderId: 71,
    name: "Catalyst Insight: Leadership Talk Series 8.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "AI in Healthcare Marketing Systems with Mr. Siddhartha Saha (Co-Founder, DocFyn)",
    date: "25 June 2026",
    location: "Faculty of Management and Commerce (FMC), RUAS",
    attendees: "50 Students • 6 Faculty Benefited",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 8.0.jpg",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 8.0.jpg"],
    featured: false,
    description: "Featuring Mr. Siddhartha Saha, Co-Founder of DocFyn, Catalyst 8.0 examined AI applications in modern healthcare marketing. The session covered patient acquisition analytics, SEO/AEO search visibility, conversational AI assistants, and health data privacy regulations to balance automation with transparent, patient-centric care.",
    seriesHighlights: [
      "Analyzing AI, predictive algorithms, and automated workflows in modern healthcare marketing systems",
      "Navigating clinical decision complexity, strict health data privacy regulations, and patient sensitivities",
      "Multi-specialty hospital growth frameworks using SEO, AEO (Answer Engine Optimization), and conversational AI",
      "Practical analysis of consumer digital search behavior across search engines and generative AI platforms"
    ],
    outcomes: [
      "Digital Acquisition Strategies: Students gained practical skills in search visibility, multi-channel marketing, and analytics to better understand consumer digital journeys.",
      "Ethical Automation Practices: Students learned to balance automation with privacy, ethics, and human-centered decision-making."
    ],
    speakers: [
      "Mr. Siddhartha Saha (Co-Founder, DocFyn)",
      "Faculty of Management and Commerce (FMC) Healthcare Management Leads"
    ],
    editions: []
  },
  {
    id: "catalyst-9",
    placeholderId: 74,
    name: "Catalyst Insight: Leadership Talk Series 9.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "Strategic Negotiation & Digital Transformation Leadership with Industry Executives",
    date: "25 Aug 2026",
    location: "LEADS Next Gen Centre, RUAS Campus, Bengaluru",
    attendees: "120 Students • 10 Faculty Benefited",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 9.0.jpg",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 9.0.jpg", "/events/catalyst-workshop.webp"],
    featured: true,
    description: "Catalyst 9.0 convened senior industry practitioners and student leaders for an advanced masterclass on 'Strategic Negotiation, Innovation Governance, and Digital Transformation Strategy.' The session delivered structured frameworks on cross-cultural negotiation protocols, stakeholder consensus building, enterprise agile adaptability, and ethical technology governance for next-generation leaders driving India's Viksit Bharat 2047 economic roadmap.",
    seriesHighlights: [
      "Executive masterclass on high-stakes strategic negotiation and cross-cultural decision dynamics",
      "Frameworks for agile enterprise transformation, AI-driven innovation governance, and operational resilience",
      "Interactive boardroom dispute-resolution simulations with senior corporate mentors",
      "Structuring value-creating win-win partnerships and ethical leadership under market uncertainty"
    ],
    outcomes: [
      "Strategic Negotiation & Conflict Resolution: Students mastered principled negotiation frameworks, BATNA evaluation, and stakeholder alignment techniques in high-pressure scenarios.",
      "Digital Transformation & Governance Literacy: Participants developed actionable roadmaps for navigating organizational change, digital disruption, and ethical leadership in modern enterprise ecosystems."
    ],
    speakers: [
      "Executive Industry Mentors & Corporate Strategy Directors",
      "LEADS Centre Leadership & Faculty Mentors"
    ],
    editions: []
  },
  {
    id: "catalyst-10",
    placeholderId: 93,
    name: "Catalyst Insights: Leadership Talk Series 10.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "From Campus to Corporate & Entrepreneurship: Skills That Actually Matter with Mr. Kishore BS (Co-founder, StockByte)",
    date: "18 Sep 2026",
    location: "MDP Room, Faculty of Management and Commerce (FMC), RUAS",
    attendees: "Students & Faculty Delegates",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 10.0.webp",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 10.0.webp"],
    featured: true,
    description: "Catalyst 10.0, led by Mr. Kishore BS (Mehrwade), Co-founder of StockByte, explored the move from campus to corporate life and entrepreneurship. He shared his own journey from employment to building ventures, and stressed practical skills, continuous learning, networking and adaptability.",
    seriesHighlights: [
      "Practical skills and experience alongside academic knowledge",
      "The journey from employment to entrepreneurship with limited resources",
      "Gaining industry experience and building professional networks before starting up",
      "Adapting to technology, AI and changing market needs"
    ],
    outcomes: [
      "Career Readiness: Students gained practical insight into internships, early careers and continuous learning.",
      "Entrepreneurial Insight: Students understood the value of experience, networking and adaptability before starting a venture."
    ],
    speakers: [
      "Mr. Kishore BS (Mehrwade) (Co-founder, StockByte)"
    ],
    editions: []
  },
  {
    id: "catalyst-11",
    placeholderId: 91,
    name: "Catalyst Insight: Leadership Talk Series 11.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "Entrepreneurship as a Career: From Campus to Startup with Mr. Jaideep Tiwari (Co-Founder & CTO, Enfireix Technologies)",
    date: "29 Sep 2026",
    location: "RTC, Peenya Campus",
    attendees: "Students & Faculty Delegates",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 11.0.webp",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 11.0.webp"],
    featured: true,
    description: "Catalyst 11.0, led by Mr. Jaideep Tiwari, Co-Founder & CTO of Enfireix Technologies, explored 'Entrepreneurship as a Career: From Campus to Startup.' The session covered building founding teams through hackathons, developing consumer and wellness hardware, and protecting research through patents.",
    seriesHighlights: [
      "Hackathons such as Smart India Hackathon as a springboard for startups",
      "Hardware development: rapid prototyping, bill of materials, testing and user feedback",
      "Patents and intellectual property, with a case study in bone-conduction technology",
      "Interactive Q&A on mentorship, technical failures and prototyping costs"
    ],
    outcomes: [
      "Entrepreneurship as a Career: Students saw practical ways to move from campus prototypes to incorporated startups.",
      "Innovation & IP Literacy: Students understood product engineering stages and why patents matter in deep-tech."
    ],
    speakers: [
      "Mr. Jaideep Tiwari (Co-Founder & CTO, Enfireix Technologies Private Limited)"
    ],
    editions: []
  },
  {
    id: "catalyst-12",
    placeholderId: 92,
    name: "Catalyst Insights: Leadership Talk Series 12.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "The Net Zero Journey with Dr. Manoj Kumar Singh (Founder & CEO, Net Zero Think)",
    date: "09 Oct 2026",
    location: "MDP Room, M. S. Ramaiah University of Applied Sciences, Bengaluru",
    attendees: "Students & Faculty Delegates",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 12.0.webp",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 12.0.webp"],
    featured: true,
    description: "Catalyst 12.0, led by Dr. Manoj Kumar Singh, Founder and CEO of Net Zero Think Private Limited, explored 'The Net Zero Journey.' The session covered climate change, cutting greenhouse gas emissions, managing energy, water and waste, and the role of leaders and institutions in sustainability.",
    seriesHighlights: [
      "What net zero means and how rising temperatures affect daily life, agriculture and supply chains",
      "SOLAR framework: Saving First, Onsite Generation, Load Shifting, Appliance Audit and Renewable Storage",
      "Everyday habits: cutting vampire power, low-carbon transport and less disposable waste",
      "Career and business opportunities in sustainability"
    ],
    outcomes: [
      "Net Zero Literacy: Students understood why reducing emissions matters and how to manage energy, water and waste.",
      "Green Action: Students were encouraged to join campus initiatives such as waste audits, energy monitoring and recycling."
    ],
    speakers: [
      "Dr. Manoj Kumar Singh (Founder & CEO, Net Zero Think Private Limited)"
    ],
    editions: []
  },
  {
    id: "catalyst-13",
    placeholderId: 84,
    name: "Catalyst Insight: Leadership Talk Series 13.0",
    seriesName: "Catalyst Series",
    category: "Catalyst",
    subCategory: "Catalyst Leadership Talk Series",
    tagline: "Leading the Agentic AI Era: Security, Governance & Trust with Mr. Anand Subramanian (Founder, Vecta Compute)",
    date: "20 Nov 2026",
    location: "F26, Faculty of Management and Commerce (FMC), RUAS",
    attendees: "Students & Faculty Delegates",
    badgeColor: "bg-[#DE3F11]/10 text-[#DE3F11] border-[#DE3F11]/20",
    logoSvg: "zap",
    photo: "/events/Catalyst Insight Leadership Talk Series 13.0.webp",
    gallery: ["/events/Catalyst Insight Leadership Talk Series 13.0.webp"],
    featured: true,
    description: "Catalyst 13.0, led by Mr. Anand Subramanian, Founder of Vecta Compute, explored 'Leading the Agentic AI Era: Security, Governance and Trust.' The session opened with original thinking and the difference between a leader and a manager, then introduced AI agents, the security risks of giving them access to data and financial systems, and the guardrails needed to control them.",
    seriesHighlights: [
      "Original thinking, independent decision-making and remaining true to oneself as a leader",
      "Leader versus manager: empathy, responsibility and leading from the front",
      "How AI agents differ from traditional chatbots, with applications across banking, retail, healthcare and education",
      "Security policies, permissions and guardrails for AI agents, including multi-agent workflows, hallucinations and goal drift"
    ],
    outcomes: [
      "Leadership Awareness: Students understood the value of independent thinking, empathy and the difference between managing and leading a team.",
      "Agentic AI & Security Literacy: Students learned what AI agents can do, the risks of giving them access to sensitive systems, and how guardrails control them."
    ],
    speakers: [
      "Mr. Anand Subramanian (Founder, Vecta Compute)"
    ],
    editions: []
  },

  // 4. Expert Talks & Case Cracker
  {
    id: "case-cracker-nmc",
    placeholderId: 72,
    name: "Case Cracker  NMC Healthcare’s Billion-Dollar Secret",
    seriesName: "Case Cracker Series",
    category: "Expert Talk",
    subCategory: "Expert Talks",
    tagline: "Corporate Forensic Investigation & Governance Analysis of NMC Healthcare's Collapse",
    date: "03 Sep 2025",
    location: "LEADS Next Gen Centre, RUAS",
    attendees: "67 Students • 5 Faculty Benefited",
    badgeColor: "bg-emerald-100 text-emerald-900 border-emerald-200",
    logoSvg: "file-text",
    photo: "/events/Case Cracker NMC Healthcare’s Billion-Dollar Secret.webp",
    gallery: ["/events/Case Cracker NMC Healthcare’s Billion-Dollar Secret.webp"],
    featured: false,
    description: "Co-hosted with FMC, 'Case Cracker 1.0' conducted an intensive forensic investigation into NMC Healthcare's $6.6 billion concealed debt collapse. Students evaluated dual-ledger accounting frauds, external auditing failures, and corporate governance red flags, learning Alvarez & Marsal turnaround methodologies and the imperative of independent internal controls.",
    seriesHighlights: [
      "In-depth forensic dissection of NMC Healthcare's $6.6 billion concealed debt collapse",
      "Analysis of Muddy Waters Research exposé, dual-ledger accounting frauds, and audit deficits",
      "Masterclass on identifying corporate red flags, off-balance-sheet vehicles, and asset inflation",
      "Evaluation of Alvarez & Marsal administrative business recovery procedures and auditor independence failures",
      "Bridging corporate governance theory with practical forensic accounting and risk controls"
    ],
    outcomes: [
      "Forensic Auditing and Red-Flag Analysis: Student analysts developed actionable competence in identifying unrecorded liabilities, duplicate ledger systems, and off-balance-sheet debt within complex multinational corporate reports.",
      "Governance and Strategic Skepticism Literacy: Participating students acquired professional-grade skepticism and evaluative frameworks to assess auditor independence, evaluate internal control structures, and appreciate the strategic necessity of corporate transparency."
    ],
    speakers: [
      "Faculty of Management and Commerce (FMC) Forensic Finance Leads",
      "LEADS Corporate Governance Faculty Panel"
    ],
    editions: []
  },
  {
    id: "expert-talks-python",
    placeholderId: 73,
    name: "Expert Talk – Exploring Data Science with Python",
    seriesName: "Expert Talks",
    category: "Expert Talk",
    subCategory: "Expert Talks",
    tagline: "An Algorithmic Journey with Python featuring Dr. Rangegowda R (Presidency Business School)",
    date: "04 Sep 2025",
    location: "LEADS Next Gen Centre, RUAS",
    attendees: "80 Students • 4 Faculty Benefited",
    badgeColor: "bg-emerald-100 text-emerald-900 border-emerald-200",
    logoSvg: "file-text",
    photo: "/events/Expert Talk – Exploring Data Science with Python.jpg",
    gallery: ["/events/Expert Talk – Exploring Data Science with Python.jpg"],
    featured: true,
    description: "Featuring Dr. Rangegowda R from Presidency Business School, this Expert Talk explored the intersection of computational modeling and corporate strategy. The session demystified supervised learning, regression algorithms, and predictive classification in Python, demonstrating how data analytics drives business model innovation and forecasting accuracy.",
    seriesHighlights: [
      "Demystifying foundational Data Science principles, machine learning, and Python algorithmic modeling",
      "Deep-dive into supervised learning, predictive regression algorithms, and advanced classification",
      "Bridging complex computational programming frameworks with practical business management scenarios",
      "Leveraging predictive analytics for market forecasting, workflow optimization, and competitive advantage"
    ],
    outcomes: [
      "Algorithmic Modeling Proficiency: Students gained hands-on experience in building and analyzing predictive models using Python-based regression and classification techniques.",
      "Data-Driven Strategic Decision-Making: Students learned to translate data insights into actionable business decisions and strategic recommendations using analytical tools."
    ],
    speakers: [
      "Dr. Rangegowda R (Faculty & Analytics Mentor, Presidency Business School)",
      "LEADS Technical & Analytics Faculty Team"
    ],
    editions: []
  },

  // 5. Fireside Talks
  {
    id: "fireside-talks-entrepreneurial-leadership-ai",
    placeholderId: 76,
    name: "Fireside Talk: Entrepreneurial Leadership in the Age of AI",
    seriesName: "Fireside Talks",
    category: "Fireside Talk",
    subCategory: "Fireside Talks",
    tagline: "Leading, Innovating, and Building Meaningful Ventures in an AI-Driven World",
    date: "25 Sep 2026",
    location: "MDP Room, Faculty of Management and Commerce, RUAS",
    attendees: "Students & Faculty Delegates",
    badgeColor: "bg-orange-100 text-orange-900 border-orange-200",
    logoSvg: "users",
    photo: "/events/fireside-ai/fireside-ai-01.webp",
    gallery: [
      "/events/fireside-ai/fireside-ai-01.webp",
      "/events/fireside-ai/fireside-ai-02.webp"
    ],
    featured: true,
    description: "The LEADS Next Gen Centre, Ramaiah University of Applied Sciences (RUAS), brought together industry and academia for an insightful fireside chat exploring AI, entrepreneurship, innovation, technology adoption, and the future of leadership. Moderated by Dr. Pallabi Mund, the session featured Mr. Anantha Padmanabha (SolaceSquad) and Mr. Surjyadeb Goswami (IBM), giving students practical industry perspectives on building the mindset, capabilities, and leadership needed for tomorrow.",
    seriesHighlights: [
      "Industry-academia fireside chat with Mr. Anantha Padmanabha (Co-Founder & Head of Technology, SolaceSquad) and Mr. Surjyadeb Goswami (Product Manager – GTM Strategy, IBM)",
      "Moderated by Dr. Pallabi Mund, Centre Head, LEADS Next Gen Centre",
      "Deep dive into AI adoption, entrepreneurial leadership, and building meaningful technology ventures",
      "Interactive Q&A connecting students with real-world startup and enterprise GTM perspectives"
    ],
    outcomes: [
      "AI-Era Leadership Mindset: Students gained actionable insights into leading teams, adopting emerging AI tools, and innovating responsibly.",
      "Venture & GTM Clarity: Attendees explored how startups and global enterprises bridge technology creation with go-to-market strategy.",
      "Industry-Academia Exchange: Strengthened dialogue between students, faculty, and technology practitioners on future-ready capabilities."
    ],
    speakers: [
      "Mr. Anantha Padmanabha (Co-Founder & Head of Technology, SolaceSquad)",
      "Mr. Surjyadeb Goswami (Product Manager – GTM Strategy, IBM)",
      "Dr. Pallabi Mund (Moderator – Centre Head, LEADS Next Gen Centre)"
    ],
    editions: []
  },
  {
    id: "fireside-talks-change-makers",
    placeholderId: 74,
    name: "Fireside Talk: Global to Local Changemakers",
    seriesName: "Fireside Talks",
    category: "Fireside Talk",
    subCategory: "Fireside Talks",
    tagline: "Bridging Global High-Tech Insights with Grassroots Community Transformation",
    date: "10 Oct 2025",
    location: "LEADS Next Gen Centre, RUAS",
    attendees: "96 Students • 8 Faculty Benefited",
    badgeColor: "bg-orange-100 text-orange-900 border-orange-200",
    logoSvg: "users",
    photo: "/events/Fireside Talk Global to Local Changemakers.jpg",
    gallery: ["/events/Fireside Talk Global to Local Changemakers.jpg"],
    featured: false,
    description: "Featuring Ms. Padmaja Narsipur, Dr. Malali Gowda, Mr. Ramu Muthangi, and Maj. Arun Sreedharan (Retd.), this Fireside Talk connected global tech innovation with grassroots community transformation. The panel shared insights on biotechnology, AI genomics, defence technology transitions, and purpose-driven civic leadership.",
    seriesHighlights: [
      "Distinguished panel featuring Ms. Padmaja Narsipur, Dr. Malali Gowda, Mr. Ramu Muthangi, and Maj. Arun Sreedharan (Retd.)",
      "Deliberations on biotechnology, AI, agricultural genomics, and automated hardware manufacturing",
      "Examining Silicon Valley-to-India corporate journeys and military-to-defence leadership transitions",
      "Leveraging cutting-edge assistive technologies for localized job creation and scalable civic impact",
      "Fostering purpose-driven corporate ethics, lifelong learning, and sustainable commercial models"
    ],
    outcomes: [
      "Workforce Transformation Literacy: Participants gained immense clarity on the transformative role of AI and robotics in reshaping future global employment structures and workforce dependencies.",
      "Interdisciplinary Innovation Exposure: Attendees explored innovations at the intersection of digital technology, agriculture, and genetic research.",
      "Adaptive Leadership Insights: Students gained practical lessons on resilient career growth and adaptive leadership from real-world professional journeys."
    ],
    speakers: [
      "Ms. Padmaja Narsipur (Global Technology & Innovation Leader)",
      "Dr. Malali Gowda (Distinguished Genomics & Biotechnology Scholar)",
      "Mr. Ramu Muthangi (Enterprise Technology Stalwart)",
      "Maj. Arun Sreedharan (Retd.) (Military Veteran & Defence Enterprise Strategist)"
    ],
    editions: []
  },

  // 6. Boardroom Battles
  {
    id: "pragati-boardroom-battles",
    placeholderId: 75,
    name: "Pravrutti – Boardroom Battles",
    seriesName: "Pravrutti National Tech Fest",
    category: "Boardroom Battle",
    subCategory: "Boardroom Battles",
    tagline: "Flagship Corporate Crisis Simulation & Strategic Defense at Pravrutti 2025",
    date: "16 Oct 2025",
    location: "RTC Campus, Ramaiah University",
    attendees: "10 Students • 1 Faculty Benefited",
    badgeColor: "bg-rose-100 text-rose-900 border-rose-200",
    logoSvg: "award",
    photo: "/events/Pravrutti – Boardroom Battles.jpg",
    gallery: ["/events/Pravrutti – Boardroom Battles.jpg"],
    featured: true,
    description: "During the Pravrutti 2025 National Tech Fest, LEADS organized 'Boardroom Battles,' a simulated corporate crisis competition. Assuming executive roles, student teams analyzed financial challenges, formulated turnaround strategies under time constraints, and defended proposals before industry judges Mr. Moulik Vinod Gajjar and Dr. Praveen Sinha.",
    seriesHighlights: [
      "Flagship management competition and simulated boardroom battle at Pravrutti 2025 National Tech Fest",
      "Real-time corporate crisis analysis, financial strategy formulation, and time-pressured defense",
      "Direct solution pitching to industry judge Mr. Moulik Vinod Gajjar and Dr. Praveen Sinha",
      "End-to-end student committee management from case study preparation to full logistical coordination"
    ],
    outcomes: [
      "High-Stakes Crisis Simulation: The competition strengthened critical thinking, financial analysis, and strategic communication through real-world corporate challenges and strategy presentations to industry experts.",
      "End-to-End Operational Execution: Managing the event from case development to execution gave the student committee practical experience in project management, teamwork, and real-time problem-solving."
    ],
    speakers: [
      "Mr. Moulik Vinod Gajjar (Senior Market Research Analyst, Zyoin Group)",
      "Dr. Praveen Sinha (Professor, Oxford College of Business Management)",
      "LEADS Faculty Mentors & Student Organising Committee"
    ],
    editions: []
  },

  // 7. Sustainability
  {
    id: "green-leaders-circle",
    placeholderId: 76,
    name: "Leadership Green Circle: NGO Outreach At JananiSevashrama",
    seriesName: "Sustainability & Outreach",
    category: "Sustainability",
    subCategory: "Sustainability",
    tagline: "Community Outreach, Social Responsibility & Child Educational Empowerment",
    date: "22 Nov 2025",
    location: "Janani Sevashrama, Bengaluru",
    attendees: "20 Students • 3 Faculty Benefited",
    badgeColor: "bg-teal-100 text-teal-900 border-teal-200",
    logoSvg: "users",
    photo: "/events/Leadership Green Circle NGO Outreach At JananiSevashrama.jpg",
    gallery: ["/events/Leadership Green Circle NGO Outreach At JananiSevashrama.jpg"],
    featured: false,
    description: "The LEADS Student Council organized a community outreach visit to Janani Sevashrama, Bengaluru. Student leaders engaged 28 children through structured interactive activities and games, while managing the procurement and distribution of educational stationery supplies, putting empathetic social responsibility into tangible action.",
    seriesHighlights: [
      "Full-day structured recreational and interactive games engaging 28 children at Janani Sevashrama",
      "Team-building formats including Freeze Dance, Balloon Balance, and multi-stage Chain Reaction",
      "Full-scale procurement and distribution of educational notebooks, stationery kits, and treats",
      "Hands-on project execution building organizational, interpersonal, and crisis logistics capabilities",
      "Demonstrating compassionate social leadership and selfless community upliftment beyond the campus"
    ],
    outcomes: [
      "Project Management & Logistics: Participants developed hands-on project management proficiency, independently coordinating resource procurement, activity design, and multi-stage logistical execution for a full-scale outreach event.",
      "Leadership in Action: Students strengthened leadership and organizational skills by applying classroom learning to deliver purpose-driven community initiatives with measurable social impact.",
      "Empathetic Leadership Brand: The Council's execution reinforced the LEADS Next Gen Centre's brand as a premier hub for developing empathetic, purposeful leaders dedicated to long-term community welfare."
    ],
    speakers: [
      "Janani Sevashrama Trustees & Administration",
      "Faculty of Management and Commerce (FMC) Community Mentors",
      "LEADS Student Council Outreach Leads"
    ],
    editions: []
  }
];

// Newest first. Pages filter this list by category, so each category keeps this order.
export const EVENTS_DATA: LEADSEvent[] = [...EVENT_RECORDS].sort((a, b) => latestDate(b.date) - latestDate(a.date));
