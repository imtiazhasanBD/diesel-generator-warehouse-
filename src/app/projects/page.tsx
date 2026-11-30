"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Phone,
  CheckCircle2,
  MapPin,
  Zap,
  Building2,
  Factory,
  Cpu,
  Clock,
  ShieldCheck,
  Activity,
  Layers,
  Sparkles,
  Download,
  Filter,
  BarChart3,
  Check,
  Flame,
  Award,
} from "lucide-react";
import { useModal } from "@/context/ModalContext";

// --- PROJECT DATA DEFINITIONS ---
interface ProjectItem {
  id: string;
  category: "textiles" | "pharma" | "telecom" | "manufacturing" | "commercial";
  categoryLabel: string;
  title: string;
  location: string;
  capacity: string;
  engine: string;
  highlightMetric: string;
  metricLabel: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  image: string;
  alt: string;
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "beximco-pharma",
    category: "pharma",
    categoryLabel: "Pharmaceuticals & Healthcare",
    title: "Zero-Dip Cleanroom Standby for Beximco Pharma Sterile Line",
    location: "Tongi, Gazipur",
    capacity: "2 x 800 kVA Paralleled",
    engine: "Perkins 4006-23TAG2A (UK)",
    highlightMetric: "99.999%",
    metricLabel: "Cleanroom Power Uptime",
    challenge:
      "Automated sterile injectable bottling lines require absolute voltage stability. A grid dip of more than 150 milliseconds causes batch contamination and millions in lost production.",
    solution:
      "Engineered a dual 800 kVA Perkins synchronized system with sub-6 second AMF transfer switchgear and high-grade acoustic attenuation achieving 68 dBA @ 1m outside cleanroom walls.",
    deliverables: [
      "Sub-6 second Automatic Mains Failure (AMF) transfer",
      "Hospital-grade residential exhaust silencers (68 dBA @ 1m)",
      "Deep Sea DSE 8610 MKII intelligent busbar synchronizing",
      "Department of Environment (DoE) certified soundproofing",
    ],
    image: "/assets/images/about/about_img_10.png",
    alt: "Beximco Pharma Cleanroom Generator Installation",
  },
  {
    id: "ha-meem-denim",
    category: "textiles",
    categoryLabel: "Textiles & RMG",
    title: "Continuous Automated Prime Power for Ha-Meem Denim Mill",
    location: "Ashulia, Savar",
    capacity: "2 x 1500 kVA Synchronized",
    engine: "Cummins QSK50-G4 (USA)",
    highlightMetric: "14%",
    metricLabel: "Fuel Cost Reduction",
    challenge:
      "High-speed circular knitting and denim weaving lines suffered frequent utility voltage surges and brownouts during seasonal grid rationing.",
    solution:
      "Commissioned twin 1500 kVA Cummins heavy-duty gensets with automatic load-dependent start/stop staging. During low-load night shifts, only one engine operates, optimizing fuel consumption.",
    deliverables: [
      "Dynamic load-dependent automatic staging (saving ~280 L fuel/shift)",
      "High transient motor-start capacity for 1,200+ continuous looms",
      "Underground double-walled 10,000-liter bulk diesel storage",
      "SCADA Modbus telemetry connected to central factory control room",
    ],
    image: "/assets/images/hero-gen.jpg",
    alt: "Ha-Meem Denim Textile Factory Generator Installation",
  },
  {
    id: "grameenphone-telecenter",
    category: "telecom",
    categoryLabel: "Data Centers & Telecom",
    title: "Tier-III Mission-Critical Backup for Grameenphone Hub",
    location: "Mohakhali, Dhaka",
    capacity: "4 x 500 kVA (N+1)",
    engine: "Baudouin 6M33G (France)",
    highlightMetric: "< 5.8s",
    metricLabel: "Automated Failover Window",
    challenge:
      "Mission-critical telecommunications routing center required strict Tier-III compliance with N+1 active redundancy and zero harmonics feedback into sensitive rectifier banks.",
    solution:
      "Deployed 4 x 500 kVA Baudouin engines with brushless Stamford alternators equipped with permanent magnet generators (PMG) to deliver clean sinusoidal power without harmonic spikes.",
    deliverables: [
      "Tier-III certified N+1 active redundancy configuration",
      "PMG brushless alternators preventing non-linear data load distortions",
      "Dual independent fuel lines with automatic emergency solenoid shutoff",
      "24/7 Remote IoT gateway with real-time SMS fault dispatch",
    ],
    image: "/assets/images/project-green.jpg",
    alt: "Telecom Data Center Generator Installation",
  },
  {
    id: "rahimafrooz-steel",
    category: "manufacturing",
    categoryLabel: "Heavy Manufacturing & Steel",
    title: "High-Torque Prime Generation for Heavy Industrial Press",
    location: "Narayanganj",
    capacity: "1250 kVA Heavy Duty",
    engine: "Cummins KTA50-G3 (USA)",
    highlightMetric: "2,800 Nm",
    metricLabel: "Inrush Motor-Start Torque",
    challenge:
      "Heavy hydraulic metal press machinery triggers severe 350% starting inrush currents that frequently tripped standard commercial standby generator circuit breakers.",
    solution:
      "Configured a heavy-mass 1250 kVA Cummins KTA50 engine paired with an oversized Stamford alternator and electronic digital governor to absorb transient step-loads without frequency droop.",
    deliverables: [
      "Heavy inertia engine flywheel absorbing 80% single-step block loads",
      "Sub-base anti-vibration spring isolators protecting factory slab",
      "Motorized ABB air circuit breaker (ACB) with digital trip protection",
      "Heavy-duty radiator cooling matrix designed for 50°C ambient heat",
    ],
    image: "/assets/images/perkins-blue.jpg",
    alt: "Rahimafrooz Heavy Manufacturing Generator Narayanganj",
  },
  {
    id: "united-hospital",
    category: "pharma",
    categoryLabel: "Pharmaceuticals & Healthcare",
    title: "Low-Noise Life-Safety Standby for United Hospital ICU",
    location: "Gulshan-2, Dhaka",
    capacity: "650 kVA Ultra-Silent",
    engine: "Perkins 2806A-E18TAG2 (UK)",
    highlightMetric: "66 dBA",
    metricLabel: "Measured Sound @ 1 Meter",
    challenge:
      "Strict hospital acoustic zoning demanded that an emergency generator mounted directly adjacent to an ICU wing operate without disturbing patient recovery or surgical suites.",
    solution:
      "Engineered an in-house custom acoustic canopy using 100 kg/m³ rockwool insulation, secondary residential silencers, and motorized intake/exhaust acoustic splitters.",
    deliverables: [
      "Ultra-quiet 66 dBA perimeter acoustic attenuation",
      "Automatic seismic vibration pads preventing floor vibration transmission",
      "Redundant starting battery banks with automated dual battery chargers",
      "Immediate < 6 second start-up sequence on utility power interruption",
    ],
    image: "/assets/images/commercial-white.jpg",
    alt: "United Hospital Silent Generator Installation Gulshan",
  },
  {
    id: "city-bank-hq",
    category: "commercial",
    categoryLabel: "Commercial & Infrastructure",
    title: "Rooftop Commercial Backup for 24-Story City Bank Tower",
    location: "Motijheel, Dhaka",
    capacity: "400 kVA Acoustic",
    engine: "Baudouin 6M26G (France)",
    highlightMetric: "24 Floors",
    metricLabel: "Vertical Power Distribution",
    challenge:
      "Rigging a 4.5-ton generator to a 24-story rooftop in congested Motijheel without structural damage or excessive rooftop vibration transfer.",
    solution:
      "Executed precision crane lifting with structural steel inertia spreaders, engineered spring vibration dampers, and weatherproof acoustic canopy with rooftop wind deflectors.",
    deliverables: [
      "Heavy crane rigging with reinforced structural load-spreading beams",
      "Rooftop acoustic enclosure with marine-grade weatherproof powder coating",
      "Vertical electrical busduct connection to central electrical distribution board",
      "Full compliance with Bangladesh National Building Code (BNBC) fire safety",
    ],
    image: "/assets/images/yellow-silent.jpg",
    alt: "Commercial Bank Tower Generator Motijheel",
  },
  {
    id: "northern-agro-coldchain",
    category: "manufacturing",
    categoryLabel: "Heavy Manufacturing & Steel",
    title: "Cold Storage Continuous Backup for Northern Agro Hub",
    location: "Bogura",
    capacity: "350 kVA Weatherproof",
    engine: "Perkins 1506A-E88TAG5 (UK)",
    highlightMetric: "-22°C",
    metricLabel: "Cold Chain Integrity Preserved",
    challenge:
      "Potato and perishable agro-cold stores in rural northern corridors experience 6–10 hour continuous daily load shedding during summer peak harvest months.",
    solution:
      "Supplied a heavy-duty Perkins prime-rated diesel generator featuring an enlarged 24-hour continuous base fuel tank and automatic low-fuel transfer pumping from bulk reserves.",
    deliverables: [
      "Integrated 24-hour continuous running base fuel tank",
      "Heavy-duty Donaldson cyclonic air pre-cleaners for dusty highway environments",
      "Automated low-oil and high-water temperature safety shutdown relays",
      "Bi-monthly preventative AMC service coverage via Bogura service van",
    ],
    image: "/assets/images/about/about_img_2.png",
    alt: "Northern Agro Cold Storage Generator Bogura",
  },
  {
    id: "meghna-cement-mobile",
    category: "manufacturing",
    categoryLabel: "Heavy Manufacturing & Steel",
    title: "Rapid Emergency Mobilization for Meghna Cement Kiln",
    location: "Mongla Port",
    capacity: "1000 kVA Mobile Skid",
    engine: "Cummins QST30-G4 (USA)",
    highlightMetric: "18-Hour",
    metricLabel: "Emergency Mobilization Speed",
    challenge:
      "A primary substation transformer failure risked catastrophic hardening of raw molten clinker inside an active rotary cement kiln without auxiliary motor power.",
    solution:
      "Dispatched our 1000 kVA heavy trailer-mounted rental skid genset with certified mechanical engineers, establishing temporary power connections within 18 hours of notice.",
    deliverables: [
      "18-hour nationwide emergency transport and on-site cable termination",
      "14 continuous days of non-stop prime generation during transformer rebuild",
      "Zero lost clinker batches, saving the plant an estimated ৳4.2 crore",
      "Full digital load bank de-carbonization after turnaround completion",
    ],
    image: "/assets/images/about/about_img_30.png",
    alt: "Emergency Mobile Generator Meghna Cement Mongla",
  },
];

// --- SECTORS FOR FILTERING ---
const SECTORS = [
  { id: "all", label: "All Projects" },
  { id: "textiles", label: "Textiles & RMG" },
  { id: "pharma", label: "Pharma & Healthcare" },
  { id: "telecom", label: "Data Centers & Telecom" },
  { id: "manufacturing", label: "Heavy Manufacturing" },
  { id: "commercial", label: "Commercial Towers" },
];

// --- SECTOR ENGINEERING PROFILES ---
const SECTOR_PROFILES = [
  {
    title: "Textiles & RMG",
    spec: "350% Inrush Tolerant",
    typicalRating: "800 – 3,000 kVA Paralleled",
    coreSetup: "Heavy-Flywheel Engines & Digital AVRs",
    desc: "High-inertia spinning frames and circular knitting lines trigger heavy startup spikes. We pair oversized alternators with load-dependent synchronizing panels to keep looms running smoothly.",
    image: "/assets/images/hero-gen.jpg",
    caption: "Synchronized twin 1500 kVA prime generation — Ashulia Textile Belt",
  },
  {
    title: "Pharma Cleanrooms",
    spec: "Zero Voltage Sag",
    typicalRating: "500 – 1,600 kVA Standby",
    coreSetup: "Sub-6s AMF & Hospital-Grade Silencers",
    desc: "Sterile bottling and HVAC cleanroom zones cannot tolerate power dips over 150ms. Our dual-transfer switchgear and residential exhaust mufflers hold noise below 68 dBA.",
    image: "/assets/images/commercial-white.jpg",
    caption: "Acoustic ultra-silent healthcare & sterile enclosure — Tongi & Gulshan",
  },
  {
    title: "Data Centers & Banks",
    spec: "Tier-III N+1 Ready",
    typicalRating: "400 – 2,000 kVA Redundant",
    coreSetup: "PMG Excitation & Deep Sea 8610 MKII",
    desc: "Rectifier banks and UPS arrays create non-linear harmonic loads. We deploy PMG brushless alternators, dual fuel lines, and remote telemetry for uninterrupted Tier-III availability.",
    image: "/assets/images/project-green.jpg",
    caption: "N+1 redundant telecom & data center bay — Mohakhali, Dhaka",
  },
  {
    title: "Commercial High-Rises",
    spec: "BNBC Fire Compliant",
    typicalRating: "250 – 1,000 kVA Acoustic",
    coreSetup: "Spring Vibration Dampers & Vertical Busducts",
    desc: "Basement and rooftop city installations demand minimal structural vibration and strict fire safety. Every unit ships with seismic spring isolators, dual-wall fuel lines, and rockwool canopies.",
    image: "/assets/images/yellow-silent.jpg",
    caption: "Weatherproof rooftop & basement commercial backup — Motijheel, Dhaka",
  },
];

export default function ProjectsPage() {
  const { openQuote } = useModal();
  const [selectedSector, setSelectedSector] = useState<string>("all");
  const [activeProfileIdx, setActiveProfileIdx] = useState<number>(0);
  const activeProfile = SECTOR_PROFILES[activeProfileIdx];

  const filteredProjects =
    selectedSector === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedSector);

  const handleDiscussProject = (projectTitle?: string) => {
    openQuote(
      projectTitle
        ? `Case Study Inquiry — ${projectTitle}`
        : "Turnkey Project Power Consultation"
    );
  };

  return (
    <div className="bg-[#FAFBFD] text-slate-900 flex flex-col font-sans selection:bg-primary selection:text-white">
      {/* =========================================================================
          SECTION 1: HERO SECTION (PRECISION TECHNICAL BLUEPRINT STYLE)
          ========================================================================= */}
      <section className="relative pt-10 sm:pt-14 lg:pt-20 pb-16 sm:pb-20 lg:pb-24 bg-white border-b border-slate-200/90 overflow-hidden">
        {/* Subtle Architectural Grid Lines */}
        <div className="absolute inset-0 max-w-[1400px] mx-auto px-6 sm:px-10 pointer-events-none z-0 hidden lg:block">
          <div className="w-full h-full grid grid-cols-4 border-x border-slate-200/60 divide-x divide-slate-200/60" />
        </div>

        {/* Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold">Projects</span>
          </nav>

          {/* Badge & Title Block */}
          <div className="max-w-4xl">
            {/* Category Accent Line matching Home Hero */}
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight mb-4">
              <span className="w-8 h-[3.5px] bg-primary rounded-sm inline-block" />
              <span>Turnkey Deployments &amp; Engineering Case Studies</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-950 leading-[1.02] mb-6">
              Real Results Across Critical{" "}
              <span className="text-primary">Industrial Sectors</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal mb-8">
              From high-speed textile spinning mills and automated manufacturing lines to 24/7 pharmaceutical clean rooms and commercial financial towers — explore how DGW powers Bangladesh&apos;s most demanding facilities with zero downtime.
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => handleDiscussProject()}
                className="framer-btn-primary cursor-pointer shadow-lg shadow-primary/20"
              >
                <span className="font-heading font-bold text-xs uppercase tracking-wider">
                  Discuss Your Facility Load
                </span>
                <div className="btn-arrow-box">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </button>

              <a
                href="tel:+8801713456789"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-sm border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-900 font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-xs cursor-pointer"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>Call Hotline: +880 1713-456789</span>
              </a>

              <a
                href="#projects-showcase"
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-heading font-bold uppercase tracking-wider text-slate-700 hover:text-primary transition-colors cursor-pointer"
              >
                <span>Browse All Case Studies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Technical Trust Strip: 4 Key Project Metrics */}
          <div className="mt-14 sm:mt-18 pt-8 border-t border-slate-200/90 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-none">
                  1,500+
                </span>
                <span className="w-2 h-2 rounded-xs bg-primary shrink-0" />
              </div>
              <p className="font-heading text-xs sm:text-[13px] font-bold text-slate-950 uppercase tracking-wider">
                Gensets Commissioned
              </p>
              <p className="text-xs text-slate-500 font-normal">
                Across commercial, RMG &amp; medical sectors
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-none">
                  450+
                </span>
                <span className="font-heading text-xl font-bold text-slate-600">MW</span>
              </div>
              <p className="font-heading text-xs sm:text-[13px] font-bold text-slate-950 uppercase tracking-wider">
                Installed Capacity
              </p>
              <p className="text-xs text-slate-500 font-normal">
                Cumulative prime and standby ratings
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-none">
                  99.98%
                </span>
                <span className="w-2 h-2 rounded-xs bg-primary shrink-0" />
              </div>
              <p className="font-heading text-xs sm:text-[13px] font-bold text-slate-950 uppercase tracking-wider">
                Uptime Reliability
              </p>
              <p className="text-xs text-slate-500 font-normal">
                SLA backed with 24/7 service fleet
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-none">
                  64
                </span>
                <span className="font-heading text-xs font-bold text-primary uppercase font-mono">Districts</span>
              </div>
              <p className="font-heading text-xs sm:text-[13px] font-bold text-slate-950 uppercase tracking-wider">
                Nationwide Deployment
              </p>
              <p className="text-xs text-slate-500 font-normal">
                Field engineers available across Bangladesh
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: FEATURED SPOTLIGHT CASE STUDY (FLAGSHIP PROJECT)
          ========================================================================= */}
      <section className="py-12 sm:py-16 max-w-[1400px] mx-auto px-6 sm:px-10 w-full">
        <div className="bg-slate-950 text-white rounded-md overflow-hidden border border-slate-900 shadow-2xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            {/* Left Photo & Badges */}
            <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] lg:min-h-[520px] overflow-hidden bg-slate-900 group">
              <img
                src="/assets/images/HERO_PICTURE/DGW Generator Wholesale Loading Dock.png"
                alt="Apex Spinning Multi-Megawatt Installation"
                className="w-full h-full object-cover object-center brightness-[0.88] contrast-[1.08] transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Badges on Photo */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-xs bg-primary text-white font-mono font-bold text-[10px] uppercase tracking-wider">
                  ★ FLAGSHIP PROJECT
                </span>
                <span className="px-3 py-1 rounded-xs bg-black/60 backdrop-blur-md text-white border border-white/20 font-mono text-[10px] uppercase tracking-wider">
                  Gazipur Industrial Zone
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white pointer-events-none">
                <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
                  3,000 kVA Triple-Synchronized Prime Power Installation
                </h3>
              </div>
            </div>

            {/* Right Detailed Engineering Panel */}
            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-gradient-to-br from-slate-950 via-slate-900 to-[#121620]">
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-primary uppercase tracking-wider mb-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Multi-Genset Paralleling System</span>
                  </div>
                  <h4 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                    Powering 2,500 High-Speed Looms with 0 ms Grid Interruptions
                  </h4>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                  To eliminate micro-second voltage dips that snap yarn threads in high-speed spinning frames, DGW engineered a 3 x 1000 kVA Cummins synchronized system with Deep Sea 8610 MKII load-dependent auto start/stop switchgear.
                </p>

                {/* Impact Metric Chips */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-white/5 p-3.5 rounded-xs border border-white/10">
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">
                      Fuel Efficiency
                    </span>
                    <span className="font-heading text-xl sm:text-2xl font-extrabold text-primary">
                      18% Saved
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Via smart load-staging
                    </span>
                  </div>

                  <div className="bg-white/5 p-3.5 rounded-xs border border-white/10">
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">
                      AMF Transfer
                    </span>
                    <span className="font-heading text-xl sm:text-2xl font-extrabold text-white">
                      &lt; 6.4s
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Full busbar handover
                    </span>
                  </div>
                </div>

                {/* Key Deliverables Checkmarks */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>3 x Cummins QST30-G4 with UK Stamford Alternators</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Motorized ABB 2000A ACBs with digital busbar synchronizer</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Platinum 24/7 AMC with 2-hour on-site response guarantee</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleDiscussProject("Apex Spinning 3,000 kVA Flagship Project")}
                  className="framer-btn-primary cursor-pointer w-full sm:w-auto"
                >
                  <span className="font-heading font-bold text-xs uppercase tracking-wider">
                    Inquire About Paralleling
                  </span>
                  <div className="btn-arrow-box">
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: CASE STUDIES PORTFOLIO GRID (COMPACT, SPACE-EFFICIENT 3-COLUMN)
          ========================================================================= */}
      <section id="projects-showcase" className="py-10 sm:py-14 max-w-[1400px] mx-auto px-6 sm:px-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight">
              <span className="w-8 h-[3.5px] bg-primary rounded-sm inline-block" />
              <span>Proven Industrial Deliveries</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.025em] leading-[1.1] pt-1">
              Verified Project <span className="text-primary">Deliveries &amp; Case Studies</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-normal leading-relaxed">
              Documented generator commissionings across key industrial sectors with equipment specs and verified uptime metrics.
            </p>
          </div>

          {/* Sector Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-100/90 p-1 rounded-md border border-slate-200/80 self-start md:self-auto shrink-0">
            {SECTORS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedSector(sec.id)}
                className={`px-2.5 py-1 rounded-sm text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedSector === sec.id
                    ? "bg-white text-primary shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Showcase Grid (Clean 4-Column Minimalist Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleDiscussProject(project.title)}
              className="bg-white rounded-md border border-slate-200/90 hover:border-slate-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all duration-300 group flex flex-col overflow-hidden cursor-pointer"
            >
              {/* Clean Photo Header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 shrink-0">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-xs bg-black/65 backdrop-blur-md text-white text-[10px] font-semibold tracking-wide">
                  {project.categoryLabel}
                </span>
              </div>

              {/* Clean Minimal Card Body */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-sans mb-2">
                    <span className="font-bold text-primary truncate">{project.capacity}</span>
                    <span className="text-slate-400 font-medium shrink-0">{project.location}</span>
                  </div>

                  <h3 className="font-heading font-bold text-[15px] text-slate-950 group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-4">
                    {project.title}
                  </h3>
                </div>

                {/* Clean Metric & Action Row */}
                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
                  <div className="min-w-0">
                    <span className="block text-[10px] text-slate-400 font-medium truncate">
                      {project.metricLabel}
                    </span>
                    <span className="font-heading font-extrabold text-sm text-slate-950">
                      {project.highlightMetric}
                    </span>
                  </div>
                  <span className="w-8 h-8 rounded-sm bg-slate-100 group-hover:bg-primary text-slate-700 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: SECTOR ENGINEERING MATRIX (HUMANISTIC EDITORIAL SHOWCASE)
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#F4F5F7] border-y border-slate-200/90">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          {/* Editorial 2-Column Header Lockup */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight mb-3">
                <span className="w-8 h-[3.5px] bg-primary rounded-sm inline-block" />
                <span>Sector Engineering</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold text-slate-950 tracking-[-0.025em] leading-[1.08]">
                Engineered for your industry&apos;s{" "}
                <span className="text-primary">exact load profile</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Every facility deals with different motor starting currents, harmonic distortion, and sound limits. Explore how our field engineers configure each deployment.
              </p>
            </div>
          </div>

          {/* Humanistic Asymmetric Split Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Clean Interactive Numbered Rows */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-3">
              {SECTOR_PROFILES.map((profile, idx) => {
                const isActive = activeProfileIdx === idx;
                return (
                  <button
                    key={profile.title}
                    type="button"
                    onClick={() => setActiveProfileIdx(idx)}
                    className={`w-full text-left p-5 sm:p-6 rounded-md border transition-all duration-200 cursor-pointer flex items-start gap-4 sm:gap-5 ${
                      isActive
                        ? "bg-white border-slate-300 shadow-[0_8px_24px_rgba(15,23,42,0.06)] border-l-[3px] border-l-primary"
                        : "bg-white/50 hover:bg-white border-slate-200/80 text-slate-700"
                    }`}
                  >
                    <span
                      className={`font-heading text-xl sm:text-2xl font-bold leading-none pt-0.5 shrink-0 transition-colors ${
                        isActive ? "text-primary" : "text-slate-300"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h3 className="font-heading text-base sm:text-lg font-bold text-slate-950 leading-tight">
                          {profile.title}
                        </h3>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-xs ${
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {profile.spec}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed font-normal">
                        {profile.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Real Site Photography & Field Notes Card */}
            <div className="lg:col-span-6 bg-white rounded-md border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
              <div className="relative h-64 sm:h-72 lg:h-[320px] w-full overflow-hidden bg-slate-900 shrink-0">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeProfile.title}
                    src={activeProfile.image}
                    alt={activeProfile.title}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 text-white pointer-events-none">
                  <p className="text-xs sm:text-[13px] font-medium text-white/90">
                    {activeProfile.caption}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-6 border-b border-slate-100">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                      Typical Capacity Range
                    </span>
                    <span className="font-heading font-bold text-sm sm:text-base text-slate-950">
                      {activeProfile.typicalRating}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                      Recommended Configuration
                    </span>
                    <span className="font-heading font-bold text-sm sm:text-base text-slate-950">
                      {activeProfile.coreSetup}
                    </span>
                  </div>
                </div>

                <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-slate-500 block">
                      Need sizing calculations for {activeProfile.title.toLowerCase()}?
                    </span>
                    <span className="font-heading font-bold text-sm text-slate-950">
                      Speak directly with a DGW sector engineer
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDiscussProject(`${activeProfile.title} Load Profile`)}
                    className="framer-btn-dark cursor-pointer"
                  >
                    <span className="font-heading font-bold text-xs uppercase tracking-wider">
                      Consult Engineer
                    </span>
                    <div className="btn-arrow-box">
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: VERIFIED CLIENT ENDORSEMENTS
          ========================================================================= */}
      <section className="py-16 sm:py-24 max-w-[1400px] mx-auto px-6 sm:px-10 w-full">
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight mb-3 justify-center">
            <span className="w-8 h-[3.5px] bg-primary rounded-sm inline-block" />
            <span>Client Endorsements</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold text-slate-950 tracking-[-0.025em] leading-[1.08]">
            Trusted by Bangladesh&apos;s <span className="text-primary">Leading Plants</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed font-normal">
            Real feedback from chief engineers, plant directors, and facility heads who rely on DGW power systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote:
                "DGW's synchronizing team calibrated our two 1000 kVA Cummins generators within 48 hours of delivery. Our knitting factory in Gazipur has operated with zero power interruptions across continuous peak production.",
              author: "Engr. Tariqul Islam",
              role: "DGM Engineering & Utilities",
              company: "Ha-Meem Group, Gazipur",
            },
            {
              quote:
                "The acoustic attenuation on our hospital rooftop is unbelievable — achieving 66 dBA directly outside our intensive care unit. Their team handled full crane rigging with zero disruption to hospital operations.",
              author: "Dr. K. Rahman",
              role: "Director of Facilities & Biomedical",
              company: "United Hospital Limited, Dhaka",
            },
            {
              quote:
                "When our main substation transformer blew during peak summer clinker processing, DGW mobilized a 1000 kVA emergency rental skid within 18 hours. They saved our plant over ৳4 crore in clinker spoilage.",
              author: "Engr. S. Chowdhury",
              role: "Head of Electrical & Instrumentation",
              company: "Meghna Industrial Complex, Mongla",
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-md p-7 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-primary mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-sm font-bold">★</span>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="font-heading font-bold text-sm text-slate-950">
                  {t.author}
                </p>
                <p className="text-[11px] text-primary font-semibold">
                  {t.role}
                </p>
                <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                  {t.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: INDUSTRIAL CTA BANNER
          ========================================================================= */}
      <section className="relative bg-[#0E1014] text-white py-16 sm:py-20 overflow-hidden">
        {/* Background Image Accent */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity pointer-events-none"
          style={{ backgroundImage: "url('/assets/images/services/service_framer_14.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-xs border border-white/15 text-[11px] font-mono font-bold tracking-widest uppercase text-white mb-3">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>CUSTOM FACILITY SIZING &amp; EPC FEASIBILITY</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-[-0.025em] leading-[1.08]">
              Have a demanding facility power requirement?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-xl">
              Speak directly with our senior electrical and mechanical engineers to calculate accurate motor-starting inrush loads, design single-line schematics, and select turnkey generator setups.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleDiscussProject()}
              className="framer-btn-primary cursor-pointer shadow-lg shadow-primary/30"
            >
              <span className="font-heading font-bold text-xs uppercase tracking-wider">
                Request Project Consultation
              </span>
              <div className="btn-arrow-box">
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </div>
            </button>

            <a
              href="tel:+8801713456789"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm border border-white/20 hover:border-white/40 bg-white/10 hover:bg-white/15 text-white font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-xs cursor-pointer"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>Hotline: +880 1713-456789</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

