"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Play,
  Sparkles,
  GitBranch,
  Activity,
  Zap,
  AlertTriangle,
  Users,
  Terminal,
  CheckCircle,
  ExternalLink,
  Laptop,
} from "lucide-react";
import InteractiveCanvas from "@/components/InteractiveCanvas";

// Data for "Why Choose Us" Interactive Tabs
interface FeatureDetails {
  title: string;
  subtitle: string;
  color: string;
  badge: string;
  content: React.ReactNode;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [sysTime, setSysTime] = useState<string>("");
  const [hoveredLink, setHoveredLink] = useState<number | null>(null);
  const [activeLink, setActiveLink] = useState<number>(0);

  const navLinks = ["Features", "Benefits", "Pricing", "About"];

  // Live system time updating
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSysTime(now.toLocaleTimeString("en-US", { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Git commits generator for "Daily Build Updates"
  useEffect(() => {
    const mockCommits = [
      "feat: optimize interactive canvas particle render cycle",
      "perf: reduce LCP by lazy-loading 3D math projection computations",
      "chore: bump tailwind css version to 4.0.0-stable",
      "fix: memory leak in canvas webgl resize listeners",
      "docs: updated developer API credentials sandbox docs",
      "style: adjust glassmorphism glow factors on high-density displays",
      "feat: introduce automated canvas depth buffering and sorting",
      "perf: throttle mousemove events inside interaction boundary",
    ];

    // Set initial logs
    setLogs(mockCommits.slice(0, 4));

    const interval = setInterval(() => {
      const randomCommit =
        mockCommits[Math.floor(Math.random() * mockCommits.length)];
      const prefix = `[${new Date().toLocaleTimeString("en-US", { hour12: false })}] git commit - `;
      setLogs((prev) => [prefix + randomCommit, ...prev.slice(0, 3)]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const featureTabs: FeatureDetails[] = [
    {
      title: "Daily Build Updates",
      subtitle: "Continuous integration & deployment telemetry logs",
      color: "from-blue-500 to-cyan-500",
      badge: "ACTIVE PIPELINE",
      content: (
        <div className="flex flex-col gap-2 font-mono text-xs text-neutral-400 bg-neutral-950/80 p-4 rounded-xl border border-neutral-800/60 shadow-inner h-full min-h-[160px] justify-between hover:border-cyan-500/20 transition-all duration-300 group">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-2 group-hover:border-cyan-500/10 transition-colors">
            <span className="flex items-center gap-1.5 text-cyan-400 font-semibold group-hover:text-cyan-300 transition-colors">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              nova-build-bot@main
            </span>
            <span className="text-[10px] text-neutral-500 group-hover:text-emerald-400/70 transition-colors uppercase font-bold">
              100% SUCCESS
            </span>
          </div>
          <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
            {logs.map((log, idx) => (
              <div
                key={idx}
                className="truncate flex items-start gap-2 hover:text-neutral-200 transition-colors hover:translate-x-1 duration-200 group/log"
              >
                <span className="text-neutral-600 select-none group-hover/log:text-cyan-500/50">
                  &gt;
                </span>
                <span
                  className={`${idx === 0 ? "text-neutral-100 font-medium animate-pulse" : ""}`}
                >
                  {log}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Full Transparency",
      subtitle: "Real-time system health and public metrics API",
      color: "from-purple-500 to-indigo-500",
      badge: "PUBLIC UPTIME",
      content: (
        <div className="grid grid-cols-2 gap-4 h-full min-h-[160px]">
          <div className="bg-neutral-950/80 p-4 rounded-xl border border-neutral-800/60 flex flex-col justify-between hover:border-purple-500/30 transition-all duration-300 group cursor-pointer hover:bg-neutral-950/95">
            <span className="text-xs text-neutral-500 font-mono group-hover:text-purple-400/70 transition-colors">
              GLOBAL UPTIME
            </span>
            <div>
              <span className="text-3xl font-semibold text-neutral-100 font-mono tracking-tight group-hover:text-purple-300 transition-colors">
                99.992%
              </span>
              <div className="flex gap-0.5 mt-2">
                {[...Array(24)].map((_, i) => (
                  <span
                    key={i}
                    className="h-4 w-1 rounded-sm bg-emerald-500/80 hover:bg-emerald-400 transition-all duration-200 hover:h-5"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="bg-neutral-950/80 p-4 rounded-xl border border-neutral-800/60 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300 group cursor-pointer hover:bg-neutral-950/95">
            <span className="text-xs text-neutral-500 font-mono group-hover:text-indigo-400/70 transition-colors">
              RESPONSE TIME
            </span>
            <div>
              <span className="text-3xl font-semibold text-neutral-100 font-mono tracking-tight group-hover:text-indigo-300 transition-colors">
                18ms
              </span>
              <span className="text-[10px] text-emerald-400 block mt-1 font-mono group-hover:text-emerald-300 transition-colors">
                ±0.4ms Deviation (Avg)
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Fast Focussed Execution",
      subtitle: "Ultra-lean runtime bundle with accelerated GPU hooks",
      color: "from-amber-500 to-orange-500",
      badge: "PERFORMANCE CORE",
      content: (
        <div className="flex flex-col md:flex-row gap-4 h-full min-h-[160px] bg-neutral-950/80 p-4 rounded-xl border border-neutral-800/60 hover:border-amber-500/20 transition-all duration-300 group">
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-1 font-mono group-hover:text-amber-400/70 transition-colors">
              <span>NOVA CORE SIZE</span>
              <span className="text-amber-400 group-hover:text-amber-300 transition-colors font-bold">
                12.4 KB (gzipped)
              </span>
            </div>
            <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden mb-4 border border-neutral-700/50">
              <div className="w-[15%] h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full animate-pulse hover:animate-none transition-all duration-300" />
            </div>
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-1 font-mono group-hover:text-emerald-400/70 transition-colors">
              <span>FRAME RATE</span>
              <span className="text-emerald-400 group-hover:text-emerald-300 transition-colors font-bold">
                60 FPS (V-SYNCED)
              </span>
            </div>
            <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden border border-neutral-700/50">
              <div className="w-[100%] h-full bg-emerald-500 rounded-full opacity-80 group-hover:opacity-100 transition-all duration-300" />
            </div>
          </div>
          <div className="flex items-center justify-center px-4 border-t md:border-t-0 md:border-l border-neutral-800 group-hover:border-orange-500/20 transition-colors">
            <div className="text-center hover:scale-110 transition-transform duration-300">
              <div className="text-3xl font-mono font-bold text-neutral-100 group-hover:text-orange-300 transition-colors">
                0.24s
              </div>
              <div className="text-[10px] text-neutral-500 font-mono uppercase mt-1 group-hover:text-orange-400/50 transition-colors">
                LCP Core Speed
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Early issue alerts",
      subtitle: "Proactive fault isolation & immediate telemetry reporting",
      color: "from-red-500 to-rose-500",
      badge: "SECURITY & LOGS",
      content: (
        <div className="flex flex-col gap-2 font-mono text-xs text-neutral-400 bg-neutral-950/80 p-4 rounded-xl border border-neutral-800/60 shadow-inner h-full min-h-[160px] justify-between hover:border-rose-500/20 transition-all duration-300 group">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-2 group-hover:border-rose-500/10 transition-colors">
            <span className="flex items-center gap-1.5 text-rose-500 font-semibold group-hover:text-rose-400 transition-colors">
              <AlertTriangle className="h-3.5 w-3.5 group-hover:animate-bounce" />
              INTELLIGENT DIAGNOSTIC
            </span>
            <span className="text-[10px] text-neutral-500 group-hover:text-emerald-400/70 transition-colors uppercase font-bold">
              STABLE
            </span>
          </div>
          <div className="flex flex-col gap-2 flex-1 justify-center">
            <div className="flex items-center justify-between bg-emerald-950/20 border border-emerald-900/40 p-2 rounded-lg text-emerald-400 text-[11px] hover:bg-emerald-950/40 hover:border-emerald-700/60 transition-all duration-300 cursor-pointer group/alert hover:translate-x-1">
              <span>[08:12:04] DOM Overload Guard</span>
              <span className="bg-emerald-500/20 px-1.5 py-0.5 rounded text-[10px] uppercase font-bold group-hover/alert:bg-emerald-500/40 transition-colors">
                Resolved (0ms)
              </span>
            </div>
            <div className="flex items-center justify-between bg-neutral-900/40 border border-neutral-800/60 p-2 rounded-lg text-neutral-500 text-[11px] hover:bg-neutral-900/60 hover:border-neutral-700/60 transition-all duration-300 cursor-pointer group/alert2 hover:translate-x-1">
              <span>[11:00:23] WebGL Frame Throttle Triggered</span>
              <span className="bg-neutral-800 px-1.5 py-0.5 rounded text-[10px] uppercase font-bold group-hover/alert2:bg-neutral-700 transition-colors">
                IDLE
              </span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 text-neutral-200 overflow-hidden flex flex-col font-sans select-none pb-8">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 grid-bg pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none z-0 animate-pulse-slow" />
      <div
        className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] rounded-full bg-fuchsia-500/5 blur-[150px] pointer-events-none z-0 animate-pulse-slow"
        style={{ animationDelay: "-4s" }}
      />

      {/* Screen Outline Border (matching the premium wireframe outline style) */}
      <div className="absolute inset-2 md:inset-4 rounded-[24px] border border-cyan-500/10 pointer-events-none z-50 pointer-events-none" />

      {/* Container wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 py-6 md:py-8 flex flex-col gap-6 flex-1 justify-between">
        {/* Floating Capsule Header */}
        <header className="glass-panel w-full rounded-2xl px-6 py-4 flex items-center justify-between shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="flex items-center gap-3 logo-float-effect cursor-pointer group/logo">
            {/* Logo Icon capsule with continuously rotating gradient border */}
            <div className="relative h-10 w-10 rounded-xl flex items-center justify-center overflow-hidden shadow-lg shadow-cyan-500/10 transition-all duration-500 group-hover/logo:shadow-fuchsia-500/20 group-hover/logo:scale-110">
              {/* Rotating border gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 animate-[spin_4s_linear_infinite] scale-150" />

              {/* Inner black box */}
              <div className="absolute inset-[1.5px] bg-neutral-950 rounded-[10px] flex items-center justify-center z-10">
                <Sparkles className="h-5 w-5 text-cyan-400 group-hover/logo:rotate-[180deg] group-hover/logo:scale-110 group-hover/logo:text-fuchsia-400 transition-all duration-700 ease-out" />
              </div>
            </div>
            {/* Brand Name with shifting gradient text fill */}
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-wider font-mono logo-text-animated">
                NOVA
              </span>
              <span className="text-[9px] text-neutral-500 tracking-widest uppercase -mt-0.5 group-hover/logo:text-neutral-400 transition-colors duration-300">
                GENESIS
              </span>
            </div>
          </div>

          {/* Navigation Links with Hover Sliding Pill & Active Bar animations */}
          <nav
            className="hidden md:flex items-center gap-1 bg-neutral-900/60 p-1.5 rounded-xl border border-white/5 relative"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {/* Sliding Hover Pill Background */}
            <div
              className="absolute top-1.5 h-8 bg-white/8 rounded-lg transition-all duration-300 ease-out pointer-events-none"
              style={{
                width: "84px",
                transform: `translateX(${hoveredLink !== null ? hoveredLink * 88 : activeLink * 88}px)`,
                opacity: hoveredLink !== null ? 1 : 0,
              }}
            />

            {/* Active Link Indicator bar */}
            <div
              className="absolute bottom-1.5 h-0.5 w-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 ease-out pointer-events-none"
              style={{
                transform: `translateX(${activeLink * 88 + 30}px)`,
              }}
            />

            {navLinks.map((link, idx) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onMouseEnter={() => setHoveredLink(idx)}
                onClick={() => setActiveLink(idx)}
                className={`text-xs font-semibold px-4 py-2 w-[84px] text-center rounded-lg relative z-10 transition-colors duration-300 ${
                  activeLink === idx
                    ? "text-cyan-400 font-bold"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Sign In Button with Shimmer shine on hover */}
          <div>
            <button className="relative px-5 py-2 rounded-xl text-xs font-semibold text-neutral-200 border border-white/10 hover:border-cyan-500/40 hover:text-cyan-400 bg-white/5 hover:bg-cyan-500/5 transition-all duration-300 shadow-md overflow-hidden group/btn">
              <span className="relative z-10">Sign In</span>
              {/* Shine effect */}
              <span className="absolute inset-0 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
            </button>
          </div>
        </header>

        {/* Hero Section Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
          {/* Hero Left Column (Info Bento Boxes) */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {/* 1. New Features Pill */}
            <div className="glass-panel self-start rounded-xl px-4 py-2 flex items-center gap-2.5 shadow-md border-cyan-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-[10px] text-neutral-400 tracking-wider font-semibold font-mono uppercase">
                New Features Available
              </span>
              <span className="text-neutral-600 text-xs">|</span>
              <span className="text-[10px] text-cyan-400 font-semibold hover:translate-x-0.5 transition-transform flex items-center gap-0.5 cursor-pointer">
                View Changelog <ArrowRight className="h-3 w-3" />
              </span>
            </div>

            {/* 2. Headline & Description Box */}
            <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col gap-4 shadow-xl relative overflow-hidden group/card flex-1 justify-center">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-3xl pointer-events-none" />
              <h1 className="text-4xl md:text-[2.85rem] font-bold leading-[1.1] tracking-tight">
                <span className="cyber-outline-pink block mb-2 hover:scale-[1.01] transition-transform duration-300">
                  Build Beautiful
                </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 font-extrabold tracking-wide uppercase font-orbitron animate-neon-pulse">
                  Experiences
                </span>
              </h1>
              <p className="text-xs md:text-sm text-tech-cyan leading-relaxed font-semibold mt-2 font-mono">
                Creating stunning, interactive websites with modern technology
                stack, fluid canvas engines, and seamless animations.
              </p>
            </div>

            {/* 3. Action Buttons Box */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-xl">
              {/* Fuchsia Cyber Button */}
              <div className="w-full sm:w-[170px] h-[48px] cyber-btn-fuchsia cursor-pointer group">
                <button className="cyber-btn-fuchsia-inner w-full h-full text-white text-xs font-bold font-mono tracking-wider uppercase flex items-center justify-center gap-2">
                  get started
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Cyan Cyber Button */}
              <div className="w-full sm:w-[170px] h-[48px] cyber-btn-cyan cursor-pointer group">
                <button className="cyber-btn-cyan-inner w-full h-full text-neutral-300 group-hover:text-cyan-300 text-xs font-bold font-mono tracking-wider uppercase flex items-center justify-center gap-2">
                  <Play className="h-3.5 w-3.5 fill-current text-cyan-400 group-hover:scale-110 transition-transform" />
                  Live demo
                </button>
              </div>
            </div>

            {/* 4. Social Trust Box */}
            <div className="glass-panel rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              {/* Profile Avatars stacked */}
              <div className="flex items-center -space-x-3.5">
                {[
                  "from-cyan-500 to-blue-500",
                  "from-fuchsia-500 to-purple-600",
                  "from-amber-400 to-orange-500",
                  "from-emerald-400 to-teal-500",
                ].map((gradient, idx) => (
                  <div
                    key={idx}
                    className={`h-9 w-9 rounded-full bg-gradient-to-tr ${gradient} border-2 border-neutral-950 shadow-md flex items-center justify-center p-[1px]`}
                  >
                    <div className="h-full w-full bg-neutral-900 rounded-full flex items-center justify-center text-[10px] font-bold text-white uppercase font-mono">
                      {["U", "A", "N", "X"][idx]}
                    </div>
                  </div>
                ))}
                <div className="h-9 w-9 rounded-full bg-neutral-900 border-2 border-neutral-950 shadow-md flex items-center justify-center text-[10px] font-extrabold text-cyan-400 font-mono">
                  +5k
                </div>
              </div>

              {/* Text */}
              <div className="flex flex-col text-center sm:text-right font-mono">
                <span className="text-sm font-bold text-neutral-100 tracking-wide">
                  500+ User trust Nova
                </span>
                <span className="text-[9px] text-neutral-500 uppercase tracking-wider">
                  Enterprise Grade Sandbox
                </span>
              </div>
            </div>
          </div>

          {/* Hero Right Column (Large 3D Video/Animation Space) */}
          <div className="lg:col-span-7 glass-panel rounded-[24px] p-2 flex flex-col justify-between shadow-2xl relative group overflow-hidden min-h-[400px] md:min-h-full">
            {/* Panel border accent glow */}
            <div className="absolute inset-[1px] bg-gradient-to-b from-white/5 to-transparent rounded-[23px] pointer-events-none z-20" />

            {/* Status indicator in the top-left of canvas box */}
            <div className="absolute top-5 left-5 z-30 flex items-center gap-2 bg-neutral-950/80 px-3.5 py-1.5 rounded-lg border border-white/5 font-mono text-[9px]">
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-neutral-400 uppercase tracking-widest">
                RENDER ENGINE:{" "}
              </span>
              <span className="text-cyan-400 font-bold">V4.0 (ACTIVE)</span>
            </div>

            {/* Sys time telemetry label top-right */}
            {sysTime && (
              <div className="absolute top-5 right-5 z-30 bg-neutral-950/80 px-3.5 py-1.5 rounded-lg border border-white/5 font-mono text-[9px] text-neutral-500 hidden sm:block">
                SYSTEM CLOCK:{" "}
                <span className="text-neutral-300">{sysTime}</span>
              </div>
            )}

            {/* High fidelity canvas animation */}
            <div className="w-full h-full flex-1 rounded-2xl overflow-hidden relative bg-neutral-950/60 flex items-center justify-center border border-white/5">
              <InteractiveCanvas />
            </div>

            {/* Caption Overlay */}
            <div className="absolute bottom-6 inset-x-6 z-20 flex items-center justify-between text-neutral-500 text-[10px] font-mono pointer-events-none">
              <span>MOUSE ANGLE TILT COMPENSATED</span>
              <span>DEPTH SORTED MESH (625 NODES)</span>
            </div>
          </div>
        </main>

        {/* Why Choose Us Bottom Capsule Section */}
        <section className="glass-panel w-full rounded-2xl p-6 flex flex-col gap-6 shadow-xl mt-2 group relative overflow-hidden">
          {/* Animated background glow on hover */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4 relative z-10">
            <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-widest flex items-center gap-2 group/title hover:text-cyan-400 transition-colors">
              <Activity className="h-4 w-4 text-cyan-500 group-hover/title:animate-spin" />
              Why choose us :
            </h2>
            <div className="text-[10px] text-neutral-500 font-mono uppercase animate-pulse">
              ✦ Interact with tabs to view sandbox diagnostics
            </div>
          </div>

          {/* Grid Layout containing Tabs (Left) and Active Tab content dashboard (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative z-10">
            {/* Tabs List */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {featureTabs.map((tab, idx) => (
                <button
                  key={tab.title}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer group tab-animate ${
                    activeTab === idx
                      ? "bg-neutral-900 border-cyan-500/50 shadow-lg shadow-cyan-500/10 text-neutral-100 scale-105"
                      : "bg-neutral-900/40 border-white/5 hover:border-cyan-500/30 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/60"
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <span
                      className={`text-xs font-mono uppercase tracking-widest transition-all duration-300 ${
                        activeTab === idx
                          ? "text-cyan-400 font-semibold"
                          : "text-neutral-600 group-hover:text-cyan-500/70"
                      }`}
                    >
                      0{idx + 1} // {tab.badge}
                    </span>
                    <span
                      className={`text-sm font-semibold tracking-tight transition-all duration-300 ${
                        activeTab === idx ? "text-cyan-300" : ""
                      }`}
                    >
                      {tab.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition-all duration-300 ${
                      activeTab === idx
                        ? "text-cyan-400 translate-x-1 opacity-100"
                        : "text-neutral-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Dashboard Display Content Panel */}
            <div className="lg:col-span-7 bg-neutral-900/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between gap-4 h-full relative overflow-hidden group hover:border-cyan-500/20 transition-all duration-300">
              {/* Top glow bar */}
              <div
                className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r ${featureTabs[activeTab].color} transition-all duration-300`}
              />

              {/* Animated background accent */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex flex-col gap-1 relative z-10">
                <span className="text-[10px] text-cyan-400 font-mono font-semibold uppercase tracking-wider animate-pulse">
                  ◆ Telemetry Module
                </span>
                <h3 className="text-lg font-bold text-neutral-100 tracking-tight group-hover:text-cyan-300 transition-colors">
                  {featureTabs[activeTab].title}
                </h3>
                <p className="text-xs text-neutral-400 group-hover:text-neutral-300 transition-colors">
                  {featureTabs[activeTab].subtitle}
                </p>
              </div>

              {/* Dynamic Telemetry Component Display */}
              <div className="flex-1 mt-2 content-animate relative z-10">
                {featureTabs[activeTab].content}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
