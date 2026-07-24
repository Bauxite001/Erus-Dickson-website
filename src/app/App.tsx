import { useState, useEffect } from "react";
import { Linkedin, Mail, ChevronDown, ArrowUpRight, Menu, X } from "lucide-react";

import erosLogo from "../imports/erus-logo-4.png";
import heroPortrait from "../imports/hero-portrait.jpg-3.jpeg";
import leadershipImg from "../imports/leadership-in-action.jpg-3.jfif";
import partnershipImg from "../imports/strategic-partnership.jpg-3.jfif";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

const TIMELINE = [
  {
    role: "Senior Associate",
    company: "Discoverpoint Holdings",
    description: "Early strategic advisory and business development work laying the foundation for cross-sector expertise across African markets.",
  },
  {
    role: "MD / CEO",
    company: "Planet Afrik Development Company",
    description: "Led full-spectrum organizational leadership, steering the company through growth phases and establishing pivotal regional partnerships.",
  },
  {
    role: "Chief Executive Officer",
    company: "Odella Group Limited",
    description: "Directed executive operations, strategic planning, and investor relations for a diversified holding group operating across multiple sectors.",
  },
  {
    role: "Founder",
    company: "Coefficient Technologies Limited",
    description: "Founded and built a technology-driven enterprise, translating decades of business insight into scalable innovation for the African market.",
  },
];

const EXPERTISE = [
  {
    title: "Strategic Planning",
    description: "Translating long-term vision into actionable roadmaps that generate sustainable competitive advantage across complex market environments.",
  },
  {
    title: "Negotiation",
    description: "Navigating high-stakes business discussions with precision, cultural intelligence, and an unwavering commitment to mutual value creation.",
  },
  {
    title: "Business Development",
    description: "Identifying and unlocking growth opportunities — from market entry to expansion — with a proven record of execution across Africa.",
  },
  {
    title: "Partnership Building",
    description: "Structuring alliances and cross-border relationships that endure beyond transactions, rooted in trust, integrity, and shared purpose.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen text-[#0F172A]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: "#FAFAF8" }}
    >
      {/* ── NAV ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-sm" : ""
        }`}
        style={{ backgroundColor: "#FCFCFD", borderBottom: "1px solid #E7E5E4" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
          <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img
              src={erosLogo}
              alt="Erus Dickson"
              className="h-20 w-auto object-contain"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-[#0F172A] hover:text-[#0F766E] transition-colors tracking-wide"
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://www.linkedin.com/in/erus-dickson-33359a13"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1e293b] px-4 py-2 transition-colors"
              style={{ borderRadius: "2px" }}
            >
              <Linkedin size={14} />
              LinkedIn
            </a>
          </nav>

          <button
            className="md:hidden text-[#0F172A]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-[#E7E5E4] bg-[#FCFCFD] px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-[#0F172A] hover:text-[#0F766E] text-left transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="pt-16 min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left */}
        <div className="flex flex-col justify-center px-6 lg:px-16 xl:px-24 py-20 lg:py-0" style={{ backgroundColor: "#FAFAF8" }}>
          <span className="text-xs font-semibold tracking-[0.2em] text-[#0F766E] mb-6 block uppercase">
            Pan-African Business Executive
          </span>
          <h1
            className="font-extrabold text-[#0F172A] leading-[1.05] mb-5"
            style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
          >
            Erus
            <br />
            Dickson
          </h1>
          <p className="text-[#475569] font-medium text-lg mb-6 tracking-wide">
            Business Leader.&nbsp; Strategic Partner.&nbsp; Pan-African Builder.
          </p>
          <p className="text-[#475569] leading-relaxed max-w-md mb-10 text-base">
            For over a decade, Erus Dickson has led organizations, built strategic
            partnerships, and driven business growth across Africa&#39;s evolving markets.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.linkedin.com/in/erus-dickson-33359a13"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0F172A] text-white text-sm font-semibold px-6 py-3 hover:bg-[#1e293b] transition-colors"
              style={{ borderRadius: "2px" }}
            >
              <Linkedin size={15} />
              View LinkedIn Profile
            </a>
            <button
              onClick={() => scrollTo("#journey")}
              className="inline-flex items-center gap-2 border border-[#E7E5E4] text-[#0F172A] text-sm font-semibold px-6 py-3 hover:border-[#0F172A] transition-colors bg-white"
              style={{ borderRadius: "2px" }}
            >
              Explore Journey
              <ChevronDown size={15} />
            </button>
          </div>
        </div>

        {/* Right – portrait */}
        <div className="relative h-72 lg:h-auto bg-[#d6d3cd] overflow-hidden">
          <img
            src={heroPortrait}
            alt="Erus Dickson — Pan-African Business Executive"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 px-6 lg:px-16 xl:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#0F766E] uppercase block mb-4">
              About
            </span>
            <h2
              className="font-extrabold text-[#0F172A] leading-tight"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
            >
              The Man
              <br />
              Behind The
              <br />
              Vision
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-[#475569] leading-relaxed text-[1.05rem]">
            <p>
              Erus Dickson is a seasoned Pan-African business executive whose career
              spans leadership, strategy, and sustained business transformation across
              the continent. With a sharp analytical mind and a deep commitment to
              long-term impact, he brings together decades of hands-on executive
              experience with a nuanced understanding of Africa&#39;s diverse markets.
            </p>
            <p>
              His approach to leadership is built on clarity of vision, disciplined
              execution, and an unwavering belief in the power of strategic
              relationships. Whether navigating complex negotiations, structuring new
              ventures, or driving organizational growth, Erus brings the same
              authoritative calm and strategic depth to every engagement.
            </p>
            <p>
              Beyond business, Erus is driven by a broader conviction — that Africa&#39;s
              greatest era of growth lies ahead, and that the executives who will shape
              it must combine global standards with deep local intelligence.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-[#E7E5E4] mt-8">
              {[
                { value: "10+", label: "Years of Executive Leadership" },
                { value: "4", label: "Organizations Led" },
                { value: "Pan-African", label: "Market Reach" },
                { value: "Trusted", label: "By Senior Executives" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-extrabold text-[#0F172A] mb-1">{stat.value}</p>
                  <p className="text-xs text-[#475569] font-medium leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 xl:px-24">
        <div className="h-px bg-[#E7E5E4]" />
      </div>

      {/* ── LEADERSHIP JOURNEY ── */}
      <section id="journey" className="py-28 px-6 lg:px-16 xl:px-24 max-w-7xl mx-auto">
        <span className="text-xs font-semibold tracking-[0.18em] text-[#0F766E] uppercase block mb-4">
          Journey
        </span>
        <h2
          className="font-extrabold text-[#0F172A] leading-tight mb-20"
          style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
        >
          Leadership Journey
        </h2>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[#E7E5E4] hidden lg:block ml-[3px]" />
          <div className="space-y-0">
            {TIMELINE.map((item, i) => (
              <div key={i} className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 pb-16 last:pb-0">
                <div className="hidden lg:flex lg:col-span-1 justify-start pt-1">
                  <div
                    className="w-2 h-2 rounded-full bg-[#0F172A] z-10 relative"
                    style={{ marginLeft: "-3.5px" }}
                  />
                </div>
                <div className="hidden lg:flex lg:col-span-1 justify-end items-start pt-0.5">
                  <span className="text-xs font-bold text-[#D6D3D1] tracking-widest">
                    0{i + 1}
                  </span>
                </div>
                <div className="lg:col-span-10">
                  <p className="text-xs font-semibold tracking-[0.15em] text-[#0F766E] uppercase mb-2">
                    {item.company}
                  </p>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3">{item.role}</h3>
                  <p className="text-[#475569] leading-relaxed max-w-2xl text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERTISE ── */}
      <section className="py-20 border-y border-[#E7E5E4]" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16 xl:px-24">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#0F766E] uppercase block mb-4">
            Expertise
          </span>
          <h2
            className="font-extrabold text-[#0F172A] leading-tight mb-16"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
          >
            Areas of Expertise
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-[#E7E5E4]">
            {EXPERTISE.map((item, i) => (
              <div
                key={i}
                className="p-8 border-r border-[#E7E5E4] last:border-r-0 hover:bg-[#FAFAF8] transition-colors group"
              >
                <span className="text-xs font-bold text-[#D6D3D1] tracking-widest block mb-6">
                  0{i + 1}
                </span>
                <h3 className="text-base font-bold text-[#0F172A] mb-3">
                  {item.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP IN ACTION ── */}
      <section id="impact" className="py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
          {/* Image */}
          <div className="relative h-72 lg:h-auto bg-[#292524] overflow-hidden">
            <img
              src={leadershipImg}
              alt="Erus Dickson — Leadership in Action"
              className="absolute inset-0 w-full h-full object-cover object-top opacity-90"
            />
          </div>
          {/* Text */}
          <div className="flex flex-col justify-center px-8 lg:px-16 xl:px-20 py-16" style={{ backgroundColor: "#1C1917" }}>
            <span className="text-xs font-semibold tracking-[0.18em] text-[#A8A29E] uppercase block mb-6">
              Leadership in Action
            </span>
            <h2
              className="font-extrabold text-white leading-tight mb-6"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}
            >
              Leading Through
              <br />
              Influence, Not
              <br />
              Authority
            </h2>
            <p className="text-[#A8A29E] leading-relaxed mb-6 text-sm max-w-md">
              Erus Dickson&#39;s leadership is defined less by title and more by the
              environment he creates — one where rigorous thinking meets open
              collaboration, where strategy is grounded in reality, and where
              decisions carry the weight of conviction.
            </p>
            <p className="text-[#A8A29E] leading-relaxed text-sm max-w-md">
              Across every boardroom, negotiation, and organizational challenge,
              his presence commands attention — not through volume, but through
              the clarity and depth of his perspective.
            </p>
          </div>
        </div>
      </section>

      {/* ── STRATEGIC PARTNERSHIPS ── */}
      <section className="py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
          {/* Text */}
          <div
            className="flex flex-col justify-center px-8 lg:px-16 xl:px-20 py-16 border-r border-[#E7E5E4] order-2 lg:order-1"
            style={{ backgroundColor: "#FFFFFF" }}
          >
            <span className="text-xs font-semibold tracking-[0.18em] text-[#0F766E] uppercase block mb-6">
              Strategic Partnerships
            </span>
            <h2
              className="font-extrabold text-[#0F172A] leading-tight mb-6"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}
            >
              Relationships Built
              <br />
              to Last
            </h2>
            <p className="text-[#475569] leading-relaxed mb-5 text-sm max-w-md">
              At the heart of Erus Dickson&#39;s work is a rare gift: the ability to build
              alliances that transcend transactions. His partnerships are founded on
              trust, mutual respect, and a long-term orientation that prioritizes
              shared value over short-term gain.
            </p>
            <p className="text-[#475569] leading-relaxed text-sm max-w-md">
              From cross-border negotiations to investor relations and sector-wide
              collaborations, Erus brings the credibility, discipline, and cultural
              intelligence that durable partnerships demand.
            </p>
          </div>
          {/* Image */}
          <div className="relative h-72 lg:h-auto bg-[#d6d3cd] overflow-hidden order-1 lg:order-2">
            <img
              src={partnershipImg}
              alt="Strategic Partnerships — Erus Dickson"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="py-28 px-6 lg:px-16 xl:px-24 border-y border-[#E7E5E4]" style={{ backgroundColor: "#FAFAF8" }}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#0F766E] uppercase block mb-12">
            Featured Recommendation
          </span>
          <div
            className="text-[6rem] leading-none font-serif text-[#D6D3D1] mb-2 select-none"
            style={{ lineHeight: 0.8 }}
            aria-hidden="true"
          >
            &ldquo;
          </div>
          <blockquote
            className="font-semibold text-[#0F172A] leading-relaxed italic mt-6 mb-10"
            style={{ fontSize: "clamp(1.2rem, 2.2vw, 1.7rem)" }}
          >
            Erus has an astounding grasp of the larger picture and consistently
            goes above and beyond for his clients. Scrupulously honest, highly
            professional, and a fine ambassador for all he represents.
          </blockquote>
          <div className="flex flex-col items-center gap-1">
            <p className="font-bold text-[#0F172A] text-sm tracking-wide">Pranav Iyer</p>
            <p className="text-[#475569] text-xs tracking-wider uppercase">
              Design Principal, Ground 11 Architects
            </p>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-28 px-6 lg:px-16 xl:px-24" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#0F766E] uppercase block mb-4">
              Contact
            </span>
            <h2
              className="font-extrabold text-[#0F172A] leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
            >
              Let&#39;s Build
              <br />
              Meaningful
              <br />
              Connections
            </h2>
            <p className="text-[#475569] leading-relaxed text-sm max-w-sm">
              Whether you&#39;re exploring a strategic partnership, a new business
              venture, or simply want to connect — Erus Dickson welcomes
              conversations with serious professionals.
            </p>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5">
            <a
              href="https://www.linkedin.com/in/erus-dickson-33359a13"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-6 border border-[#E7E5E4] hover:border-[#0F172A] hover:bg-[#FAFAF8] transition-all"
              style={{ borderRadius: "2px" }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 bg-[#0F172A] flex items-center justify-center flex-shrink-0"
                  style={{ borderRadius: "2px" }}
                >
                  <Linkedin size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-[#0F172A] text-sm">LinkedIn Profile</p>
                  <p className="text-[#475569] text-xs mt-0.5">linkedin.com/in/erus-dickson-33359a13</p>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-[#D6D3D1] group-hover:text-[#0F172A] transition-colors"
              />
            </a>
            <a
              href="mailto:contact@erusdickson.com"
              className="group flex items-center justify-between p-6 border border-[#E7E5E4] hover:border-[#0F172A] hover:bg-[#FAFAF8] transition-all"
              style={{ borderRadius: "2px" }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0 bg-[#F5F5F4]"
                  style={{ borderRadius: "2px", border: "1px solid #E7E5E4" }}
                >
                  <Mail size={18} className="text-[#0F172A]" />
                </div>
                <div>
                  <p className="font-bold text-[#0F172A] text-sm">Send a Message</p>
                  <p className="text-[#475569] text-xs mt-0.5">Reach out directly via email</p>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-[#D6D3D1] group-hover:text-[#0F172A] transition-colors"
              />
            </a>
            <div
              className="p-6 bg-[#0F172A] text-white"
              style={{ borderRadius: "2px" }}
            >
              <p className="text-sm font-semibold mb-2">Ready to Connect?</p>
              <p className="text-[#94A3B8] text-xs leading-relaxed">
                Erus Dickson engages with executives, investors, and partners
                committed to building lasting impact across African markets.
              </p>
              <a
                href="https://www.linkedin.com/in/erus-dickson-33359a13"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 bg-white text-[#0F172A] text-xs font-bold px-5 py-2.5 hover:bg-[#F5F5F4] transition-colors"
                style={{ borderRadius: "2px" }}
              >
                <Linkedin size={13} />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#E7E5E4] py-10 px-6 lg:px-16 xl:px-24" style={{ backgroundColor: "#FCFCFD" }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <img
            src={erosLogo}
            alt="Erus Dickson"
            className="h-8 w-auto object-contain"
          />
          <p className="text-xs text-[#A8A29E] text-center sm:text-right">
            &copy; {new Date().getFullYear()} Erus Dickson. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
