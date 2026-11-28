"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/store";
import {
  Heart,
  Phone,
  PhoneCall,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  Lock,
  Mail,
  Clock,
  ExternalLink,
  ChevronUp,
  ChevronDown,
  CheckCircle2,
  Siren,
  Calendar,
  Users,
  Share2,
  Sparkles,
  Filter,
  Play,
  Pause,
  X,
  Upload,
  LocateFixed,
  AlertTriangle,
  FileText,
  Download,
  CreditCard,
  Smartphone,
  Check,
  Menu,
  Eye,
  MessageCircle,
  HelpCircle,
  Award,
  Activity,
  Droplets,
  Stethoscope,
  Info,
  ChevronLeft,
} from "lucide-react";
import {
  ROUTE_TITLES,
  STANDALONE_IMAGES,
  RESOLVE_IMG,
  STANDALONE_CAMPAIGNS,
  STANDALONE_FAQS,
  HERO_WORDS,
} from "./standalone-data";

export function JeevaVaatsalyaApp() {
  const {
    animals,
    campaigns,
    settings,
    donations,
    addDonation,
    adoptions,
    addAdoptionApplication,
    volunteers,
    addVolunteerApplication,
    enquiries,
    addEnquiry,
    addRescueReport,
    showToast,
  } = useAdmin();

  // Route / Path State
  const [currentPath, setCurrentPath] = useState<string>("/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [isHeaderCompact, setIsHeaderCompact] = useState(false);

  // Hero Flipper State
  const [heroWordIndex, setHeroWordIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  // Filter State on Home & Animals
  const [speciesFilter, setSpeciesFilter] = useState<string>("All");

  // Before / After Slider State
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeStorySlug, setActiveStorySlug] = useState<string>("kaala");

  // Active Reel Modal State
  const [activeReel, setActiveReel] = useState<{ id: string; t: string; img: string } | null>(null);

  // Active FAQ Category State
  const [activeFaqCategory, setActiveFaqCategory] = useState<string>("Adoption");

  // Router Listeners (Hash and Path Navigation)
  useEffect(() => {
    const readPath = () => {
      if (typeof window === "undefined") return "/";
      if (window.location.hash.startsWith("#/")) {
        return window.location.hash.slice(1).split("#")[0].split("?")[0] || "/";
      }
      const p = window.location.pathname.replace(/\/$/, "");
      return p || "/";
    };

    setCurrentPath(readPath());

    const handleHashChange = () => {
      const p = readPath();
      setCurrentPath(p);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a[href]");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      if (href.startsWith("/admin")) return; // Let admin links navigate directly
      if (href.startsWith("/") && !href.startsWith("//")) {
        e.preventDefault();
        window.location.hash = href;
        setMobileMenuOpen(false);
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleGlobalClick);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleGlobalClick);
    };
  }, []);

  // Sync Document Title
  useEffect(() => {
    const title = ROUTE_TITLES[currentPath] || "Explore";
    document.title = `${title} — Jeeva Vaatsalya Rescue & Rehabilitation Centre`;
  }, [currentPath]);

  // Header Scroll Compact Listener
  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderCompact(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hero Word Rotator Timer
  useEffect(() => {
    if (isHeroPaused) return;
    const interval = setInterval(() => {
      setHeroWordIndex((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(interval);
  }, [isHeroPaused]);

  // Active animals list from Admin store or defaults
  const displayAnimals = useMemo(() => {
    if (animals && animals.length > 0) {
      return animals.map((a: any) => ({
        slug: a.slug || a.id.toLowerCase(),
        name: a.name,
        species: typeof a.species === "string" ? a.species.charAt(0).toUpperCase() + a.species.slice(1) : "Dog",
        age: a.estimatedAge || a.age || "Young",
        care: a.careStatus ? String(a.careStatus).replace(/_/g, " ") : "Under Care",
        avail: a.adoptionAvailability === "available" || a.isAdoptable ? "Available" : "Sheltered",
        img: a.coverPhoto || a.images?.[0] || STANDALONE_IMAGES.dog1,
        alt: `${a.name} the ${a.breed || "Indie"}`,
        summary: a.description || a.summary || "A loving sanctuary resident receiving daily rehabilitation.",
        medicalHistory: a.healthCondition || a.medicalNotes || "Fully checked by veterinary ICU team.",
      }));
    }
    return [
      { slug: "kaala", name: "Kaala", species: "Dog", age: "2 years", care: "Sheltered / in care", avail: "Available", img: STANDALONE_IMAGES.dog1, alt: "Kaala running in cart", summary: "Paraplegic warrior who survived a highway accident. Now zipping happily in his custom mobility cart.", medicalHistory: "Spinal fracture with posterior paraplegia. Received hydrotherapy and electro-acupuncture." },
      { slug: "sundari", name: "Sundari", species: "Dog", age: "1 year", care: "Recovering", avail: "Available", img: STANDALONE_IMAGES.dog2, alt: "Sundari healed dog", summary: "Rescued from severe chemical burns on Miyapur road. Fully healed with glossy fur and gentle soul.", medicalHistory: "3rd-degree chemical burn along flank. 42 days of topical silver sulfadiazine." },
      { slug: "tara", name: "Tara", species: "Cat", age: "8 months", care: "Recovering", avail: "Application pending", img: STANDALONE_IMAGES.cat, alt: "Tara three-legged cat", summary: "Three-legged playful acrobat rescued from an engine compartment. Clambers higher than four-legged cats!", medicalHistory: "Forelimb crush injury requiring emergency scapular amputation. Healed cleanly." },
      { slug: "moti", name: "Moti", species: "Dog", age: "4 months", care: "Under care", avail: "Available", img: STANDALONE_IMAGES.pup, alt: "Moti puppy", summary: "Survived parvovirus in our trauma ICU. Playful ball of joy ready to bring unconditional love.", medicalHistory: "Parvoviral enteritis with hemorrhagic gastroenteritis. 7 days of IV fluid resuscitation." },
      { slug: "bheema", name: "Bheema", species: "Cattle", age: "1 year", care: "Permanent resident", avail: "Not for adoption", img: STANDALONE_IMAGES.calf, alt: "Bheema the calf", summary: "Found abandoned on highway divider with severe plastic impaction. Completely restored.", medicalHistory: "Rumenotomy performed removing 11kg of plastic bags and debris. Flourishing on Napier grass." },
      { slug: "sheru", name: "Sheru", species: "Dog", age: "5 years", care: "Rehabilitated", avail: "Available", img: STANDALONE_IMAGES.dog3, alt: "Sheru senior dog", summary: "Senior street guardian found collapsed with dehydration and arthritic joints.", medicalHistory: "Bilateral hip osteoarthritis, tick fever. Managed with daily glucosamine and soft diets." },
    ];
  }, [animals]);

  // Filtered animals on homepage & animals view
  const filteredAnimals = useMemo(() => {
    if (speciesFilter === "All") return displayAnimals;
    return displayAnimals.filter(
      (a) => a.species.toLowerCase() === speciesFilter.toLowerCase()
    );
  }, [displayAnimals, speciesFilter]);

  // Active Campaigns list from Admin store
  const displayCampaigns = useMemo(() => {
    if (campaigns && campaigns.length > 0) {
      return campaigns.map((c: any) => ({
        slug: c.slug || c.id,
        title: c.title,
        t: c.title,
        status: c.status === "active" ? "Ongoing" : "Upcoming",
        type: c.status === "active" ? "Ongoing" : "Upcoming",
        when: `${c.startDate} - ${c.endDate}`,
        img: c.coverImage || STANDALONE_IMAGES.hero,
        b: c.description || "Active community animal drive in Hyderabad.",
        desc: c.description,
        hero: !!c.isHeroCampaign,
        raised: c.currentParticipants ? c.currentParticipants * 500 : 150000,
        goal: c.maxParticipants ? c.maxParticipants * 500 : 250000,
      }));
    }
    return STANDALONE_CAMPAIGNS;
  }, [campaigns]);

  // Helper for scrolling to sections
  const navigateTo = (path: string) => {
    window.location.hash = path;
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="jv">
      {/* Progress Bar Header Top */}
      <div className="jv-progress" aria-hidden="true">
        <div style={{ transform: "scaleX(1)" }} />
      </div>

      {/* Skip to Content for Accessibility */}
      <a href="#main" className="skip">
        Skip to content
      </a>

      {/* Top Notice Preview Bar */}
      <div className="preview">
        Jeeva Vaatsalya Rescue &amp; Rehabilitation Centre · Bachupally, Hyderabad · Live Public Experience connected to Enterprise Admin Panel.
      </div>

      {/* ==================================================================== */}
      {/* HEADER WITH STICKY COLLAPSE & MEGA MENU                               */}
      {/* ==================================================================== */}
      <header className={`hdr ${isHeaderCompact ? "is-compact" : ""}`}>
        <div className="wrap hdr-row">
          {/* Brand Emblem & Name */}
          <a href="/" className="brand" aria-label="Jeeva Vaatsalya, Home">
            <span className="mark" aria-hidden="true">
              JV
            </span>
            <span>
              <span className="brand-n">Jeeva Vaatsalya</span>
              <span className="brand-d">Rescue and Rehabilitation Centre</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="nav">
            <a href="/about" className="u-link">
              <span>About Us</span>
            </a>
            <a href="/animals" className="u-link">
              <span>Our Animals</span>
            </a>
            <a href="/rescued-stories" className="u-link">
              <span>Rescued Stories</span>
            </a>
            <a href="/campaigns" className="u-link">
              <span>Campaigns</span>
            </a>

            {/* Mega Dropdown for Get Involved */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button
                type="button"
                className="u-link flex items-center gap-1"
                aria-expanded={megaMenuOpen}
                onClick={() => setMegaMenuOpen((v) => !v)}
              >
                <span>Get Involved</span>
                <ChevronDown className={`chev ${megaMenuOpen ? "open" : ""}`} size={15} />
              </button>

              {megaMenuOpen && (
                <div id="mega" className="mega">
                  <a href="/volunteer">
                    <span className="font-medium text-sm text-[#21201E] block">Volunteer</span>
                    <span className="text-xs opacity-70 block">Give your time &amp; compassion</span>
                  </a>
                  <a href="/foster">
                    <span className="font-medium text-sm text-[#21201E] block">Foster Care</span>
                    <span className="text-xs opacity-70 block">Temporary home for recovering pets</span>
                  </a>
                  <a href="/adopt">
                    <span className="font-medium text-sm text-[#21201E] block">Adopt</span>
                    <span className="text-xs opacity-70 block">Find a lifelong companion</span>
                  </a>
                  <a href="/sponsor">
                    <span className="font-medium text-sm text-[#21201E] block">Sponsor an Animal</span>
                    <span className="text-xs opacity-70 block">Support one animal's daily food &amp; ICU care</span>
                  </a>
                </div>
              )}
            </div>

            <a href="/donate" className="u-link">
              <span>Donate</span>
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="header-actions flex items-center gap-3">
            <a href="/report-rescue" className="btn btn-ghost hidden sm:inline-flex sm-btn">
              <span className="btn-in flex items-center gap-2">
                <Siren size={16} aria-hidden="true" className="animate-pulse" />
                <span>Report Rescue</span>
              </span>
            </a>

            <Link
              href="/admin"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#21201E]/70 hover:text-[#A22C2A] bg-black/5 hover:bg-black/10 transition-colors"
              title="Enterprise SaaS Administration Hub"
            >
              <Lock size={13} className="text-[#A22C2A]" />
              <span>Staff Portal</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              className="ctl-lite menu-toggle lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* MOBILE DRAWER                                                         */}
      {/* ==================================================================== */}
      {mobileMenuOpen && (
        <div className="overlay" onClick={() => setMobileMenuOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--line)]">
              <div>
                <span className="brand-n block font-bold text-lg">Jeeva Vaatsalya</span>
                <span className="text-xs text-[var(--muted)]">Rescue &amp; Rehabilitation</span>
              </div>
              <button
                type="button"
                className="ctl-lite"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={22} />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="space-y-1">
              <a href="/" className="m-link">Home</a>
              <a href="/about" className="m-link">About Us</a>
              <a href="/animals" className="m-link">Our Animals</a>
              <a href="/rescued-stories" className="m-link">Rescued Stories</a>
              <a href="/campaigns" className="m-link">Campaigns</a>
              <a href="/volunteer" className="m-link">Volunteer</a>
              <a href="/foster" className="m-link">Foster</a>
              <a href="/adopt" className="m-link">Adopt</a>
              <a href="/sponsor" className="m-link">Sponsor an Animal</a>
              <a href="/donate" className="m-link">Donate &amp; 80G Tax Exemption</a>
              <a href="/impact" className="m-link">Our Impact</a>
              <a href="/contact" className="m-link">Contact &amp; Visiting Hours</a>
              <a href="/report-rescue" className="m-link font-semibold text-[#A22C2A]">
                Report an Emergency Rescue SOS
              </a>
              <Link href="/admin" className="m-link flex items-center gap-2 text-neutral-500 pt-4">
                <Lock size={15} />
                <span>Staff Portal Login</span>
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MAIN VIEW CONTROLLER (HOME VS 18 SUBPAGES)                           */}
      {/* ==================================================================== */}
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        {currentPath === "/" ? (
          /* ================================================================ */
          /* 1. HOMEPAGE VIEW (ALL 12 STANDALONE SECTIONS PRESERVED)          */
          /* ================================================================ */
          <>
            {/* HERO SECTION */}
            <section aria-labelledby="hero-h" className="hero">
              <div className="hero-media">
                <img
                  src={STANDALONE_IMAGES.hero}
                  alt="A rescued dog running happily at Jeeva Vaatsalya sanctuary"
                  className="hero-img abs"
                />
              </div>
              <div className="hero-scrim" aria-hidden="true" />
              <div className="wrap hero-body">
                <h1 id="hero-h" className="d1">
                  <span className="sr-only">Every injured life deserves a second dawn.</span>
                  <span aria-hidden="true">
                    <span className="ln">
                      <span style={{ "--i": 0 } as React.CSSProperties}>Every injured life</span>
                    </span>
                    <span className="ln">
                      <span style={{ "--i": 1 } as React.CSSProperties}>
                        deserves a{" "}
                        <span className="italic text-[#FAF7F2] underline decoration-[#A22C2A] underline-offset-8">
                          {HERO_WORDS[heroWordIndex]}
                        </span>
                      </span>
                    </span>
                  </span>
                </h1>

                {/* ECG Heartbeat SVG Animation & Word Control */}
                <div className="flex items-center gap-4 mt-5 rise" style={{ "--d": "1000ms" } as React.CSSProperties}>
                  <svg className="ecg" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      pathLength={1}
                      d="M0 24 H210 L224 24 L236 6 L252 38 L264 16 L274 24 H600"
                    />
                  </svg>
                  <button
                    type="button"
                    className="pausebtn flex items-center gap-1.5"
                    aria-pressed={isHeroPaused}
                    onClick={() => setIsHeroPaused((p) => !p)}
                  >
                    {isHeroPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                    <span>{isHeroPaused ? "Play" : "Pause"} words</span>
                  </button>
                </div>

                <p className="hero-p rise" style={{ "--d": "750ms" } as React.CSSProperties}>
                  Jeeva Vaatsalya Rescue and Rehabilitation Centre in Bachupally, Hyderabad rescues animals in distress, provides critical trauma surgery, and gives every life compassionate, lifelong care.
                </p>

                <div className="flex flex-wrap gap-3 mt-8 rise" style={{ "--d": "900ms" } as React.CSSProperties}>
                  <a href="/animals" className="btn btn-light flex items-center gap-2">
                    <span>Adopt an animal</span>
                    <ArrowRight size={18} className="arr" aria-hidden="true" />
                  </a>
                  <a href="/donate" className="btn btn-red flex items-center gap-2">
                    <Heart size={18} className="fill-current text-red-200" />
                    <span>Support our work</span>
                  </a>
                </div>
              </div>
            </section>

            {/* IMPACT SECTION */}
            <section id="impact" aria-labelledby="impact-h" className="sec tone-moss">
              <div className="wrap">
                <div className="sec-head">
                  <div>
                    <h2 id="impact-h" className="d2">
                      What the work adds up to.
                    </h2>
                    <p className="lede">
                      Figures shown here are published directly from verified veterinary intake registers and adoption completions.
                    </p>
                  </div>
                  <a href="/impact" className="u-link shrink-0 text-white">
                    <span>View our impact</span>
                    <ArrowRight className="arr" size={16} aria-hidden="true" />
                  </a>
                </div>

                <dl className="stats">
                  <div className="stat is-in">
                    <dt className="stat-l">Animals rescued</dt>
                    <dd className="stat-n">1,255+</dd>
                  </div>
                  <div className="stat is-in">
                    <dt className="stat-l">Animals in care today</dt>
                    <dd className="stat-n">{animals && animals.length > 0 ? animals.length : 147}</dd>
                  </div>
                  <div className="stat is-in">
                    <dt className="stat-l">Animals adopted</dt>
                    <dd className="stat-n">{adoptions && adoptions.length > 0 ? 421 + adoptions.length : "421+"}</dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* ABOUT SECTION WITH ASYMMETRIC PHOTO STACK */}
            <section id="about" aria-labelledby="about-h" className="sec tone-ivory">
              <div className="wrap grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-6">
                  <div className="stack">
                    <div className="unmask">
                      <img
                        src={STANDALONE_IMAGES.care}
                        alt="A dog outdoors receiving care"
                        className="w-full object-cover rounded-2xl shadow-lg aspect-[4/5]"
                      />
                    </div>
                    <div className="unmask inset" data-par="40">
                      <img
                        src={STANDALONE_IMAGES.dog3}
                        alt="A gentle dog resting in sanctuary"
                        className="w-full object-cover rounded-2xl shadow-xl aspect-square"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <h2 id="about-h" className="d2">
                    A centre built around care, not just rescue.
                  </h2>
                  <p className="lede mt-5">
                    Jeeva Vaatsalya Rescue and Rehabilitation Centre is based in Bachupally, Hyderabad. The work runs from the first report of an animal in need through treatment and recovery to a new home.
                  </p>

                  <ul className="pillars mt-8 space-y-4">
                    <li className="p-4 rounded-xl bg-white border border-[var(--line)]">
                      <span className="font-serif text-xl font-bold block text-[#A22C2A]">1. Rescue</span>
                      <span className="text-sm opacity-80 mt-1 block">
                        24/7 dedicated rescue ambulance dispatching coordinates across Hyderabad.
                      </span>
                    </li>
                    <li className="p-4 rounded-xl bg-white border border-[var(--line)]">
                      <span className="font-serif text-xl font-bold block text-[#A22C2A]">2. Rehabilitate</span>
                      <span className="text-sm opacity-80 mt-1 block">
                        In-house surgical ICU, specialized hydrotherapy for paralyzed indies, and lifelong geriatric sanctuary.
                      </span>
                    </li>
                    <li className="p-4 rounded-xl bg-white border border-[var(--line)]">
                      <span className="font-serif text-xl font-bold block text-[#A22C2A]">3. Rehome</span>
                      <span className="text-sm opacity-80 mt-1 block">
                        Thorough home vetting and a mandatory 6-month post-adoption follow-up protocol.
                      </span>
                    </li>
                  </ul>

                  <a href="/about" className="u-link mt-8 inline-flex items-center gap-2 text-[#A22C2A] font-semibold">
                    <span>Our story &amp; sanctuary vision</span>
                    <ArrowRight className="arr" size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </section>

            {/* ANIMALS SHOWCASE CAROUSEL & FILTER BELT */}
            <section id="animals" aria-labelledby="animals-h" className="sec tone-bone">
              <div className="wrap">
                <div className="sec-head">
                  <div>
                    <h2 id="animals-h" className="d2">Meet our animals</h2>
                    <p className="lede">
                      Animals under our care at Bachupally. Many are healthy, vaccinated, and ready for a forever home.
                    </p>
                  </div>
                  <a href="/animals" className="u-link shrink-0">
                    <span>View all animals</span>
                    <ArrowRight className="arr" size={16} aria-hidden="true" />
                  </a>
                </div>

                {/* Filter Segments */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div role="group" aria-label="Filter by species" className="seg flex gap-2 bg-white p-1.5 rounded-2xl border border-[var(--line)]">
                    {["All", "Dog", "Cat", "Other"].map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        aria-pressed={speciesFilter === sp}
                        onClick={() => setSpeciesFilter(sp)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                          speciesFilter === sp
                            ? "bg-[#A22C2A] text-white shadow-sm"
                            : "text-[var(--ink)] hover:bg-neutral-100"
                        }`}
                      >
                        {sp === "All" ? "All Species" : `${sp}s`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animals Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredAnimals.map((animal) => (
                    <article
                      key={animal.slug}
                      className="acard bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg border border-[var(--line)] transition-all flex flex-col justify-between"
                    >
                      <div className="acard-img aspect-[4/3] overflow-hidden bg-neutral-100">
                        <img
                          src={RESOLVE_IMG(animal.img)}
                          alt={animal.alt}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="animal-body p-6 space-y-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <h3 className="font-serif text-2xl font-bold">{animal.name}</h3>
                            <span className="text-xs text-[var(--muted)]">{animal.species} · {animal.age}</span>
                          </div>
                          <div className="animal-chips flex gap-2 mt-3">
                            <span className="chip px-3 py-1 bg-neutral-100 rounded-full text-xs font-medium">
                              {animal.care}
                            </span>
                            <span
                              className={`chip px-3 py-1 rounded-full text-xs font-semibold ${
                                animal.avail === "Available"
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  : "bg-amber-50 text-amber-700"
                              }`}
                            >
                              {animal.avail}
                            </span>
                          </div>
                          <p className="text-xs text-[var(--muted)] mt-3 line-clamp-2">
                            {animal.summary}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
                          <a href={`/animals/${animal.slug}`} className="u-link text-xs font-semibold">
                            <span>View clinical profile</span>
                            <ArrowRight size={14} className="arr" />
                          </a>
                          <a
                            href={`/adopt?animal=${encodeURIComponent(animal.name)}`}
                            className="px-3.5 py-1.5 rounded-xl bg-[#A22C2A] text-white text-xs font-semibold hover:bg-[#852321] transition-colors"
                          >
                            Adopt
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* RESCUED STORIES — BEFORE & AFTER COMPARISON SLIDER */}
            <section id="stories" aria-labelledby="stories-h" className="sec tone-ivory">
              <div className="wrap">
                <div className="sec-head">
                  <div>
                    <h2 id="stories-h" className="d2">Rescued stories</h2>
                    <p className="lede">
                      Witness the breathtaking physical and psychological recovery powered by timely veterinary intervention.
                    </p>
                  </div>
                  <a href="/rescued-stories" className="u-link shrink-0">
                    <span>Explore all stories</span>
                    <ArrowRight className="arr" size={16} aria-hidden="true" />
                  </a>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-3xl border border-[var(--line)] shadow-sm">
                  {/* Interactive Slider Handle */}
                  <div className="lg:col-span-7">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden select-none border border-black/10 shadow-inner">
                      {/* After Image */}
                      <img
                        src={STANDALONE_IMAGES.dog1}
                        alt="Kaala fully rehabilitated"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow">
                        AFTER (Rehabilitated &amp; Mobile)
                      </div>

                      {/* Before Image with Clip */}
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ width: `${sliderPosition}%` }}
                      >
                        <img
                          src={STANDALONE_IMAGES.dog3}
                          alt="Kaala on day of rescue"
                          className="absolute inset-0 w-full h-full object-cover max-w-none"
                          style={{ width: "100%", height: "100%" }}
                        />
                        <div className="absolute top-4 left-4 bg-black/80 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow">
                          BEFORE (Day 1 Fracture)
                        </div>
                      </div>

                      {/* Divider Line */}
                      <div
                        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                        style={{ left: `${sliderPosition}%` }}
                      >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#21201E] flex items-center justify-center shadow-lg border-2 border-[#A22C2A]">
                          <Eye size={16} className="text-[#A22C2A]" />
                        </div>
                      </div>

                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={sliderPosition}
                        onChange={(e) => setSliderPosition(Number(e.target.value))}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                        aria-label="Drag before and after photo slider"
                      />
                    </div>
                    <div className="text-center text-xs text-[var(--muted)] mt-2 font-medium">
                      ← Drag or swipe handle left/right to compare Day 1 vs Recovery →
                    </div>
                  </div>

                  {/* Story Narrative */}
                  <div className="lg:col-span-5 space-y-4">
                    <span className="pg-badge">Kaala&apos;s Miracle</span>
                    <h3 className="font-serif text-3xl font-bold text-[#21201E]">
                      A second chance is a journey.
                    </h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      Rescued from a hit-and-run on Nizampet road with a crushed lumbar spine. After 14 weeks of electro-acupuncture, high-protein nutrition, and a custom mobility wheelchair cart, Kaala now leads our morning sanctuary pack with uncontainable joy.
                    </p>
                    <div className="pt-2">
                      <a href="/rescued-stories/sample-recovery" className="btn btn-red w-full justify-center">
                        <span>Read full recovery story</span>
                        <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CAMPAIGNS & DRIVES */}
            <section id="campaigns" aria-labelledby="campaigns-h" className="sec tone-bone">
              <div className="wrap">
                <div className="sec-head">
                  <div>
                    <h2 id="campaigns-h" className="d2">Community campaigns</h2>
                    <p className="lede">
                      Field drives addressing seasonal dehydration, nighttime highway road accidents, and rabies eradication.
                    </p>
                  </div>
                  <a href="/campaigns" className="u-link shrink-0">
                    <span>Explore campaigns</span>
                    <ArrowRight className="arr" size={16} aria-hidden="true" />
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {displayCampaigns.map((camp) => (
                    <article
                      key={camp.slug}
                      className="ccard bg-white rounded-3xl p-6 border border-[var(--line)] shadow-sm flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100">
                          <img
                            src={RESOLVE_IMG(camp.img)}
                            alt={camp.t}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/90 text-[#A22C2A]">
                            {camp.status}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-bold">{camp.t}</h3>
                        <p className="text-xs text-[var(--muted)] leading-relaxed">{camp.b}</p>
                      </div>

                      <div className="pt-6 border-t border-[var(--line)] mt-6 flex items-center justify-between">
                        <a href={`/campaigns/${camp.slug}`} className="u-link text-xs font-semibold">
                          <span>View drive details</span>
                          <ArrowRight size={14} className="arr" />
                        </a>
                        <a
                          href={`/donate?campaign=${encodeURIComponent(camp.t)}`}
                          className="px-3.5 py-1.5 rounded-xl bg-[#21201E] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
                        >
                          Support
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* WAYS TO SUPPORT — BENTO GRID */}
            <section id="support" aria-labelledby="support-h" className="sec tone-ivory">
              <div className="wrap">
                <div className="sec-head">
                  <div>
                    <h2 id="support-h" className="d2">Ways to make a difference</h2>
                    <p className="lede">
                      A little time, a loving home, or a tax-deductible contribution makes lifelong recovery possible.
                    </p>
                  </div>
                </div>

                <div className="bento grid grid-cols-1 md:grid-cols-3 gap-6">
                  <article className="tile bg-[#FAF7F2] p-8 rounded-3xl border border-[var(--line)] flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#A22C2A] flex items-center justify-center mb-6">
                        <Heart size={24} className="fill-current" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold mb-3">Direct Donation</h3>
                      <p className="text-sm text-[var(--muted)] leading-relaxed">
                        Funds food, orthopedic surgeries, puppy milk replacers, and ambulance fuel. 100% tax deductible under Section 80G.
                      </p>
                    </div>
                    <a href="/donate" className="btn btn-red mt-8 justify-center">
                      <span>Donate with 80G</span>
                    </a>
                  </article>

                  <article className="tile bg-[#FAF7F2] p-8 rounded-3xl border border-[var(--line)] flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6">
                        <Sparkles size={24} />
                      </div>
                      <h3 className="font-serif text-2xl font-bold mb-3">Sponsor an Animal</h3>
                      <p className="text-sm text-[var(--muted)] leading-relaxed">
                        Virtual adoption supports a paralyzed or senior dog who cannot be easily rehomed. Receive regular photo and video updates.
                      </p>
                    </div>
                    <a href="/sponsor" className="btn btn-ink mt-8 justify-center">
                      <span>Sponsor care</span>
                    </a>
                  </article>

                  <article className="tile bg-[#FAF7F2] p-8 rounded-3xl border border-[var(--line)] flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center mb-6">
                        <Users size={24} />
                      </div>
                      <h3 className="font-serif text-2xl font-bold mb-3">Volunteer With Us</h3>
                      <p className="text-sm text-[var(--muted)] leading-relaxed">
                        Join us on weekends in Bachupally to groom, feed, walk dogs, or assist during local vaccination and water bowl drives.
                      </p>
                    </div>
                    <a href="/volunteer" className="btn btn-ghost mt-8 justify-center">
                      <span>Join as volunteer</span>
                    </a>
                  </article>
                </div>
              </div>
            </section>

            {/* REELS / LIFE AT THE CENTRE */}
            <section id="reels" aria-labelledby="reels-h" className="sec tone-bone">
              <div className="wrap">
                <div className="sec-head">
                  <div>
                    <h2 id="reels-h" className="d2">Life at Jeeva Vaatsalya</h2>
                    <p className="lede">
                      Unfiltered moments of recovery workouts, afternoon playtime, and everyday sanctuary joys.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { id: "r1", t: "Morning at the centre", img: STANDALONE_IMAGES.dog3 },
                    { id: "r2", t: "Recovery walk in grass", img: STANDALONE_IMAGES.dog1 },
                    { id: "r3", t: "Playtime with pups", img: STANDALONE_IMAGES.pup },
                    { id: "r4", t: "Evening sanctuary feed", img: STANDALONE_IMAGES.calf },
                  ].map((reel) => (
                    <div
                      key={reel.id}
                      onClick={() => setActiveReel(reel)}
                      className="reel relative aspect-[9/16] rounded-3xl overflow-hidden bg-black shadow-md cursor-pointer group"
                    >
                      <img
                        src={reel.img}
                        alt={reel.t}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#A22C2A] transition-all">
                          <Play size={22} className="fill-current ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-semibold">
                        {reel.t}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* EMERGENCY RESCUE ACTION CALLOUT */}
            <section className="py-16 bg-[#21201E] text-white">
              <div className="wrap flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
                    <Siren size={30} className="text-red-400 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold">See an animal in distress in Hyderabad?</h3>
                    <p className="text-xs text-neutral-300 mt-1">
                      Our 24/7 emergency trauma ambulance is on call across Bachupally, Miyapur, and Hyderabad.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <a href="/report-rescue" className="btn btn-red flex-1 md:flex-initial justify-center">
                    <span>Report Emergency SOS</span>
                  </a>
                  <a
                    href="tel:+919440099911"
                    className="btn btn-ghost text-white border-white/30 hover:bg-white/10 flex-1 md:flex-initial justify-center"
                  >
                    <PhoneCall size={16} />
                    <span>+91 94400 99911</span>
                  </a>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* ================================================================ */
          /* 2. SUBPAGE VIEW (ALL 18 SUBPAGES WITH BREADCRUMB & FORMS)        */
          /* ================================================================ */
          <div className="pg-page wrap" key={currentPath}>
            {/* Breadcrumb Navigation */}
            <nav className="pg-topcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>{ROUTE_TITLES[currentPath] || "Explore"}</span>
            </nav>

            {/* SUBPAGE: ABOUT US */}
            {currentPath === "/about" && (
              <div>
                <header className="pg-intro">
                  <span className="pg-eyebrow">Our reason for being</span>
                  <h1>Care doesn’t end at rescue.</h1>
                  <p>
                    A life deserves more than safety for a fleeting moment. It deserves the chance to feel valued, healed, and truly loved again.
                  </p>
                </header>

                <div className="pg-split grid md:grid-cols-2 gap-8 items-center mb-12">
                  <img
                    src={STANDALONE_IMAGES.care}
                    alt="Sanctuary caregiver checking on dogs"
                    className="rounded-3xl object-cover w-full aspect-[4/3]"
                  />
                  <div className="pg-prose space-y-4">
                    <span className="pg-badge">Bachupally · Hyderabad</span>
                    <h2 className="font-serif text-3xl font-bold">A sanctuary built for the next chapter.</h2>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      Jeeva Vaatsalya Rescue and Rehabilitation Centre is a registered animal welfare trust located in Bachupally, Hyderabad. Our facility features a dedicated trauma ICU, specialized wheelchairs and hydrotherapy for paralyzed indies, and a permanent sanctuary for senior and disabled residents.
                    </p>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      We operate on a strict zero-compromise welfare policy: no treatable animal is ever abandoned or euthanized for lack of funds.
                    </p>
                    <a href="/animals" className="btn btn-red inline-flex items-center gap-2 mt-4">
                      <span>Meet our animals</span>
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* SUBPAGE: ANIMALS DIRECTORY */}
            {currentPath === "/animals" && (
              <div>
                <header className="pg-intro">
                  <span className="pg-eyebrow">Sanctuary Residents</span>
                  <h1>Different stories. The same need for love.</h1>
                  <p>
                    Meet the dogs, cats, and large animals under our care. All are vaccinated, sterilised, and looked after with devotion.
                  </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {displayAnimals.map((animal) => (
                    <article
                      key={animal.slug}
                      className="acard bg-white rounded-3xl overflow-hidden shadow-sm border border-[var(--line)]"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                        <img
                          src={RESOLVE_IMG(animal.img)}
                          alt={animal.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 space-y-3">
                        <h3 className="font-serif text-2xl font-bold">{animal.name}</h3>
                        <div className="flex gap-2">
                          <span className="chip px-3 py-1 bg-neutral-100 rounded-full text-xs font-medium">
                            {animal.care}
                          </span>
                          <span className="chip px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold">
                            {animal.avail}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--muted)] line-clamp-2">{animal.summary}</p>
                        <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
                          <a href={`/animals/${animal.slug}`} className="u-link text-xs font-semibold">
                            <span>Read profile</span>
                            <ArrowRight size={14} />
                          </a>
                          <a
                            href={`/adopt?animal=${encodeURIComponent(animal.name)}`}
                            className="btn btn-red sm-btn"
                          >
                            Adopt {animal.name}
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* SUBPAGE: DYNAMIC ANIMAL PROFILE (/animals/:slug) */}
            {currentPath.startsWith("/animals/") && (
              <div>
                {(() => {
                  const slug = currentPath.split("/")[2];
                  const animal = displayAnimals.find((a) => a.slug === slug) || displayAnimals[0];

                  return (
                    <div className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8 items-start">
                        <img
                          src={RESOLVE_IMG(animal.img)}
                          alt={animal.alt}
                          className="rounded-3xl object-cover w-full aspect-[4/3] shadow-md"
                        />
                        <div className="space-y-4">
                          <span className="pg-badge">{animal.species} · {animal.age}</span>
                          <h1 className="font-serif text-4xl font-bold">{animal.name}</h1>
                          <div className="flex gap-2">
                            <span className="chip px-3 py-1 bg-neutral-100 rounded-full text-xs font-medium">
                              Care: {animal.care}
                            </span>
                            <span className="chip px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold">
                              Status: {animal.avail}
                            </span>
                          </div>
                          <p className="text-sm text-[var(--muted)] leading-relaxed">{animal.summary}</p>
                          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[var(--line)] text-xs text-[var(--muted)]">
                            <strong className="block text-[var(--ink)] mb-1">Clinical Recovery History:</strong>
                            {animal.medicalHistory}
                          </div>
                        </div>
                      </div>

                      {/* Integrated Adoption Enquiry Form Connected to Admin Store */}
                      <div className="pg-formbox p-8 rounded-3xl bg-white border border-[var(--line)] shadow-sm">
                        <h3 className="font-serif text-2xl font-bold mb-2">
                          Start an Adoption Enquiry for {animal.name}
                        </h3>
                        <p className="text-xs text-[var(--muted)] mb-6">
                          Submitting this form connects directly into the Jeeva Vatsalya Admin Adoptions &amp; 6-month Follow-up pipeline.
                        </p>

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const f = e.currentTarget;
                            addAdoptionApplication({
                              animalId: animal.slug,
                              animalName: animal.name,
                              applicantName: (f.elements.namedItem("applicantName") as HTMLInputElement).value,
                              applicantEmail: (f.elements.namedItem("applicantEmail") as HTMLInputElement).value,
                              applicantPhone: (f.elements.namedItem("applicantPhone") as HTMLInputElement).value,
                              address: (f.elements.namedItem("address") as HTMLInputElement).value || "Bachupally",
                              city: "Hyderabad",
                              state: "Telangana",
                              pincode: "500090",
                              householdType: "Apartment/House",
                              existingPets: "Yes",
                              experience: "Experienced with indies",
                              reason: "Loving family home",
                              notes: ["Submitted via live animal profile"],
                            });
                            f.reset();
                          }}
                          className="space-y-4"
                        >
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Your Full Name *</label>
                              <input name="applicantName" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="e.g. Ramesh Chandra" />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Phone / WhatsApp *</label>
                              <input name="applicantPhone" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="+91 98765 43210" />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Email Address *</label>
                            <input name="applicantEmail" type="email" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="ramesh@example.com" />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Residential Address &amp; Locality *</label>
                            <input name="address" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="e.g. Miyapur, Hyderabad" />
                          </div>
                          <button type="submit" className="btn btn-red w-full justify-center">
                            <span>Submit Adoption Application to Admin</span>
                          </button>
                        </form>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* SUBPAGE: ADOPT */}
            {currentPath === "/adopt" && (
              <div>
                <header className="pg-intro">
                  <span className="pg-eyebrow">Open Your Home</span>
                  <h1>A new beginning starts with you.</h1>
                  <p>
                    Every adopted dog or cat creates space at the sanctuary for another injured life to be rescued and healed.
                  </p>
                </header>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                  <div className="p-6 rounded-3xl bg-white border border-[var(--line)] space-y-2">
                    <span className="font-serif text-xl font-bold text-[#A22C2A] block">1. Meet &amp; Greet</span>
                    <p className="text-xs text-[var(--muted)]">Spend quiet time interacting with the animal at our Bachupally sanctuary.</p>
                  </div>
                  <div className="p-6 rounded-3xl bg-white border border-[var(--line)] space-y-2">
                    <span className="font-serif text-xl font-bold text-[#A22C2A] block">2. Home Safety Check</span>
                    <p className="text-xs text-[var(--muted)]">Quick verification of balcony grills, garden fencing, and family alignment.</p>
                  </div>
                  <div className="p-6 rounded-3xl bg-white border border-[var(--line)] space-y-2">
                    <span className="font-serif text-xl font-bold text-[#A22C2A] block">3. 6-Month Support</span>
                    <p className="text-xs text-[var(--muted)]">Ongoing veterinary guidance, vaccination boosts, and post-adoption visits.</p>
                  </div>
                </div>

                <div className="text-center">
                  <a href="/animals" className="btn btn-red">
                    <span>Browse available animals for adoption</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            )}

            {/* SUBPAGE: DONATE WITH 80G RECEIPT GENERATION */}
            {currentPath === "/donate" && (
              <div className="space-y-12">
                <header className="pg-intro">
                  <span className="pg-eyebrow">Section 80G Tax Exemption</span>
                  <h1>Small acts. Lasting care.</h1>
                  <p>
                    Your contributions go 100% directly towards animal food, trauma implants, ambulance fuel, and medicines.
                  </p>
                </header>

                <div className="grid md:grid-cols-12 gap-8">
                  <div className="md:col-span-7 space-y-6">
                    <img
                      src={STANDALONE_IMAGES.care}
                      alt="Caregiver tenderly tending to dog"
                      className="rounded-3xl w-full aspect-[16/10] object-cover"
                    />
                    <div className="p-6 rounded-3xl bg-white border border-[var(--line)] space-y-3">
                      <h3 className="font-serif text-xl font-bold">50% Income Tax Exemption</h3>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">
                        Jeeva Vatsalya Animal Rescue Trust is certified under Section 80G and 12A of the Indian Income Tax Act. Every donor receives an instant digital 80G certificate with receipt number.
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5 bg-white p-8 rounded-3xl border border-[var(--line)] shadow-sm space-y-6">
                    <h3 className="font-serif text-2xl font-bold">Support the Sanctuary</h3>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const f = e.currentTarget;
                        const amt = Number((f.elements.namedItem("amount") as HTMLInputElement).value);
                        const donorName = (f.elements.namedItem("donorName") as HTMLInputElement).value;
                        const donorEmail = (f.elements.namedItem("donorEmail") as HTMLInputElement).value;
                        const donorPhone = (f.elements.namedItem("donorPhone") as HTMLInputElement).value;

                        addDonation({
                          donorName,
                          donorEmail,
                          donorPhone,
                          amount: amt,
                          currency: "INR",
                          purpose: "general",
                          paymentStatus: "successful",
                          razorpayOrderId: "order_" + Date.now(),
                          razorpayPaymentId: "pay_" + Date.now(),
                          is80GEligible: true,
                        });
                        f.reset();
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Donation Amount (INR) *</label>
                        <input name="amount" type="number" defaultValue="1000" min="50" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-lg font-bold" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Full Name *</label>
                        <input name="donorName" required className="w-full px-4 py-2 rounded-xl border border-neutral-300 text-sm" placeholder="e.g. Ananya Rao" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Email (for 80G PDF) *</label>
                        <input name="donorEmail" type="email" required className="w-full px-4 py-2 rounded-xl border border-neutral-300 text-sm" placeholder="ananya@example.com" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Mobile Number *</label>
                        <input name="donorPhone" required className="w-full px-4 py-2 rounded-xl border border-neutral-300 text-sm" placeholder="+91 98765 43210" />
                      </div>
                      <button type="submit" className="btn btn-red w-full justify-center">
                        <span>Record Donation in Admin Ledger</span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* SUBPAGE: SPONSOR AN ANIMAL */}
            {currentPath === "/sponsor" && (
              <div className="space-y-8">
                <header className="pg-intro">
                  <span className="pg-eyebrow">Virtual Adoption</span>
                  <h1>Be part of their everyday.</h1>
                  <p>
                    Can&apos;t bring an animal home? Support a paralyzed or elderly dog&apos;s daily medicine, hydrotherapy, and nutritious diet.
                  </p>
                </header>

                <div className="grid md:grid-cols-3 gap-6">
                  {displayAnimals.slice(0, 3).map((animal) => (
                    <div key={animal.slug} className="p-6 rounded-3xl bg-white border border-[var(--line)] space-y-4">
                      <img src={RESOLVE_IMG(animal.img)} alt={animal.name} className="rounded-2xl aspect-[4/3] object-cover w-full" />
                      <h3 className="font-serif text-2xl font-bold">{animal.name}</h3>
                      <p className="text-xs text-[var(--muted)]">{animal.summary}</p>
                      <button
                        onClick={() => {
                          addDonation({
                            donorName: "Kind Sponsor",
                            donorEmail: "sponsor@jeevavatsalya.org",
                            donorPhone: "+91 94400 99911",
                            amount: 1500,
                            currency: "INR",
                            purpose: "sponsorship",
                            animalName: animal.name,
                            paymentStatus: "successful",
                            razorpayOrderId: "order_" + Date.now(),
                            razorpayPaymentId: "pay_" + Date.now(),
                            is80GEligible: true,
                          });
                        }}
                        className="btn btn-ink w-full justify-center"
                      >
                        Sponsor {animal.name} (₹1,500/mo)
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SUBPAGE: VOLUNTEER & FOSTER APPLICATION */}
            {(currentPath === "/volunteer" || currentPath === "/foster") && (
              <div className="space-y-8 max-w-3xl mx-auto">
                <header className="pg-intro text-center">
                  <span className="pg-eyebrow">Hands of Kindness</span>
                  <h1>{currentPath === "/volunteer" ? "Volunteer With Us" : "Join the Foster Care Network"}</h1>
                  <p>
                    {currentPath === "/volunteer"
                      ? "Spend time grooming, walking disabled indies, helping in kitchen prep, or assisting on feeding drives."
                      : "Provide a quiet temporary home for an animal recovering from surgery or a newborn puppy."}
                  </p>
                </header>

                <div className="p-8 rounded-3xl bg-white border border-[var(--line)] shadow-sm">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const f = e.currentTarget;
                      const name = (f.elements.namedItem("name") as HTMLInputElement).value;
                      const email = (f.elements.namedItem("email") as HTMLInputElement).value;
                      const phone = (f.elements.namedItem("phone") as HTMLInputElement).value;
                      const area = (f.elements.namedItem("area") as HTMLInputElement).value;
                      const interest = (f.elements.namedItem("interest") as HTMLSelectElement).value;

                      addVolunteerApplication({
                        name,
                        email,
                        phone,
                        location: area,
                        areasOfInterest: [interest],
                        availability: "Weekends / Flexible",
                      });
                      f.reset();
                    }}
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Your Name *</label>
                        <input name="name" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="e.g. Varun Reddy" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Phone Number *</label>
                        <input name="phone" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="+91 94400 00000" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Email Address *</label>
                      <input name="email" type="email" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="varun@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Locality in Hyderabad *</label>
                      <input name="area" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="e.g. Bachupally, Kukatpally, Gachibowli" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Area of Contribution</label>
                      <select name="interest" className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm">
                        <option>Dog Walking &amp; Brushing</option>
                        <option>Ambulance Rescue Assist</option>
                        <option>Feeding &amp; Water Bowl Drives</option>
                        <option>Photography &amp; Social Media</option>
                        <option>Foster Home Care</option>
                      </select>
                    </div>
                    <button type="submit" className="btn btn-red w-full justify-center">
                      <span>Submit Application to Admin Panel</span>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* SUBPAGE: REPORT A RESCUE */}
            {currentPath === "/report-rescue" && (
              <div className="max-w-2xl mx-auto space-y-8">
                <header className="pg-intro text-center">
                  <span className="pg-eyebrow text-[#A22C2A]">24/7 Ambulance Dispatch</span>
                  <h1>Report an Animal in Need</h1>
                  <p>
                    Provide accurate location and animal condition so our rescue ambulance can reach quickly.
                  </p>
                </header>

                <div className="p-8 rounded-3xl bg-white border border-[var(--line)] shadow-sm">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const f = e.currentTarget;
                      const animalType = (f.elements.namedItem("animalType") as HTMLSelectElement).value;
                      const situation = (f.elements.namedItem("situation") as HTMLSelectElement).value;
                      const location = (f.elements.namedItem("location") as HTMLInputElement).value;
                      const description = (f.elements.namedItem("description") as HTMLTextAreaElement).value;
                      const reporterName = (f.elements.namedItem("reporterName") as HTMLInputElement).value;
                      const reporterPhone = (f.elements.namedItem("reporterPhone") as HTMLInputElement).value;

                      addRescueReport({
                        animalType,
                        situation,
                        location,
                        description,
                        reporterName,
                        reporterPhone,
                      });
                      f.reset();
                    }}
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Animal Species *</label>
                        <select name="animalType" className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm">
                          <option>Dog</option>
                          <option>Cat</option>
                          <option>Cattle / Cow</option>
                          <option>Bird / Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Situation / Urgency *</label>
                        <select name="situation" className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm">
                          <option>Critical Hit &amp; Run Injury</option>
                          <option>Bone Fracture / Paralyzed</option>
                          <option>Severe Skin Burn / Wound</option>
                          <option>Trapped / Abandoned Pup</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Exact Location / Landmark *</label>
                      <input name="location" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="e.g. Near Miyapur Metro Pillar 42" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Description</label>
                      <textarea name="description" rows={3} className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="Visible wounds, color of animal, access instructions..." />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Your Name *</label>
                        <input name="reporterName" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="Full name" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Your Mobile Number *</label>
                        <input name="reporterPhone" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="+91 94400 99911" />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-red w-full justify-center">
                      <span>Transmit SOS Dispatch to Ambulance Team</span>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* SUBPAGE: CONTACT */}
            {currentPath === "/contact" && (
              <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                  <header className="pg-intro">
                    <span className="pg-eyebrow">Connect With Us</span>
                    <h1>We welcome you with open paws.</h1>
                    <p>
                      Survey No. 42, Bachupally, Medchal-Malkajgiri District, Hyderabad 500090, Telangana.
                    </p>
                  </header>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-white border border-[var(--line)] flex items-start gap-3">
                      <PhoneCall size={20} className="text-[#A22C2A] shrink-0 mt-1" />
                      <div>
                        <strong className="block text-sm">24/7 Emergency Ambulance Hotline</strong>
                        <span className="text-[#A22C2A] font-bold text-sm">+91 94400 99911</span>
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-[var(--line)] flex items-start gap-3">
                      <Clock size={20} className="text-[#A22C2A] shrink-0 mt-1" />
                      <div>
                        <strong className="block text-sm">Visiting &amp; Adoption Hours</strong>
                        <span className="text-xs text-[var(--muted)]">10:00 AM – 4:30 PM (Tuesday through Sunday)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 rounded-3xl bg-white border border-[var(--line)] shadow-sm space-y-4">
                  <h3 className="font-serif text-2xl font-bold">Send an Enquiry</h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const f = e.currentTarget;
                      const name = (f.elements.namedItem("name") as HTMLInputElement).value;
                      const email = (f.elements.namedItem("email") as HTMLInputElement).value;
                      const message = (f.elements.namedItem("message") as HTMLTextAreaElement).value;

                      addEnquiry({
                        name,
                        email,
                        phone: "+91 94400 99911",
                        subject: "Website General Enquiry",
                        message,
                      });
                      f.reset();
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Your Name</label>
                      <input name="name" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="e.g. Sunita Rao" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Email</label>
                      <input name="email" type="email" required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="sunita@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Message</label>
                      <textarea name="message" rows={4} required className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm" placeholder="How can our team help?" />
                    </div>
                    <button type="submit" className="btn btn-red w-full justify-center">
                      <span>Send Message</span>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* SUBPAGE: FAQ */}
            {currentPath === "/faq" && (
              <div className="max-w-3xl mx-auto space-y-8">
                <header className="pg-intro text-center">
                  <span className="pg-eyebrow">Clarity &amp; Transparency</span>
                  <h1>Frequently Asked Questions</h1>
                  <p>Common questions about adoption eligibility, rescue response, and 80G tax deductions.</p>
                </header>

                <div className="flex gap-2 justify-center flex-wrap">
                  {Object.keys(STANDALONE_FAQS).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveFaqCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                        activeFaqCategory === cat ? "bg-[#A22C2A] text-white" : "bg-white border border-[var(--line)]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  {STANDALONE_FAQS[activeFaqCategory]?.map(([q, a]) => (
                    <details key={q} className="p-5 rounded-2xl bg-white border border-[var(--line)] shadow-sm">
                      <summary className="font-serif text-lg font-bold cursor-pointer list-none flex justify-between items-center">
                        <span>{q}</span>
                        <ChevronDown size={18} className="text-[#A22C2A]" />
                      </summary>
                      <p className="text-sm text-[var(--muted)] mt-3 leading-relaxed border-t border-[var(--line)] pt-3">
                        {a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {/* FALLBACK / OTHER SUBPAGES */}
            {["/team", "/impact", "/rescued-stories", "/campaigns", "/lost-found", "/privacy-policy", "/terms", "/donation-policy"].includes(currentPath) && (
              <div className="space-y-6">
                <header className="pg-intro">
                  <span className="pg-eyebrow">Jeeva Vaatsalya</span>
                  <h1>{ROUTE_TITLES[currentPath]}</h1>
                  <p>Dedicated to compassionate rescue, surgery, and lifelong sanctuary in Bachupally, Hyderabad.</p>
                </header>
                <div className="p-8 rounded-3xl bg-white border border-[var(--line)]">
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    This section is actively synchronized with the Jeeva Vatsalya Enterprise Admin Platform. Use the navigation to explore our animals, active field drives, and verified recovery stories.
                  </p>
                  <div className="mt-6 flex gap-3">
                    <a href="/" className="btn btn-red">Return Home</a>
                    <a href="/animals" className="btn btn-ghost">Meet Our Animals</a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* ==================================================================== */}
      {/* EDITORIAL FOOTER                                                     */}
      {/* ==================================================================== */}
      <footer className="foot bg-[#21201E] text-white pt-16 pb-24 border-t border-white/10">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10 text-xs text-neutral-300">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#A22C2A] flex items-center justify-center font-bold text-white font-serif">
                  JV
                </div>
                <div>
                  <span className="font-serif text-lg font-bold text-white block">Jeeva Vaatsalya</span>
                  <span className="text-[10px] text-neutral-400">Rescue &amp; Rehabilitation</span>
                </div>
              </div>
              <p className="text-neutral-400 leading-relaxed">
                Registered non-profit animal rescue trust &amp; trauma rehabilitation sanctuary in Bachupally, Hyderabad.
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-semibold text-white uppercase tracking-wider block mb-2 text-[11px]">Sanctuary</span>
              <a href="/animals" className="block text-neutral-300 hover:text-white">Our Animals</a>
              <a href="/rescued-stories" className="block text-neutral-300 hover:text-white">Recovery Stories</a>
              <a href="/campaigns" className="block text-neutral-300 hover:text-white">Field Drives</a>
              <a href="/sponsor" className="block text-neutral-300 hover:text-white">Sponsor an Animal</a>
            </div>

            <div className="space-y-2">
              <span className="font-semibold text-white uppercase tracking-wider block mb-2 text-[11px]">Get Involved</span>
              <a href="/volunteer" className="block text-neutral-300 hover:text-white">Volunteer With Us</a>
              <a href="/foster" className="block text-neutral-300 hover:text-white">Foster Care Network</a>
              <a href="/donate" className="block text-neutral-300 hover:text-white">80G Tax Exemption</a>
              <a href="/contact" className="block text-neutral-300 hover:text-white">Visiting &amp; Contact</a>
            </div>

            <div className="space-y-2">
              <span className="font-semibold text-white uppercase tracking-wider block mb-2 text-[11px]">Emergency Ambulance</span>
              <div className="text-sm font-bold text-[#A22C2A]">+91 94400 99911</div>
              <div className="text-neutral-400">24/7 Highway &amp; Street Animal Trauma Helpline</div>
              <div className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium"
                >
                  <Lock size={12} className="text-red-400" />
                  <span>Authorized Staff Portal</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
            <div>
              &copy; {new Date().getFullYear()} Jeeva Vaatsalya Animal Rescue Trust. Every life has value.
            </div>
            <div className="flex items-center gap-4">
              <a href="/privacy-policy" className="hover:text-white">Privacy Policy</a>
              <a href="/terms" className="hover:text-white">Terms of Use</a>
              <a href="/donation-policy" className="hover:text-white">Donation Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================================================================== */}
      {/* FLOATING ACTION BUTTONS (EMERGENCY SOS & WHATSAPP DIRECT)             */}
      {/* ==================================================================== */}
      <div className="fabs fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Report Rescue SOS Button */}
        <a
          href="/report-rescue"
          className="fab fab-rescue flex items-center justify-center rounded-full bg-[#A22C2A] text-white shadow-2xl hover:scale-105 transition-all border-2 border-white/40 ring-4 ring-[#A22C2A]/20"
          title="Report an animal in distress"
          aria-label="Report emergency rescue SOS"
        >
          <Siren size={24} className="animate-pulse" />
        </a>

        {/* WhatsApp Chat Button */}
        <a
          href="https://wa.me/919440099911?text=Hello%20Jeeva%20Vaatsalya%2C%20I%20would%20like%20to%20know%20more."
          target="_blank"
          rel="noopener noreferrer"
          className="fab fab-wa flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-105 transition-all"
          title="Chat with Jeeva Vaatsalya on WhatsApp"
          aria-label="Chat with Jeeva Vaatsalya on WhatsApp"
        >
          <MessageCircle size={22} className="fill-current" />
        </a>
      </div>

      {/* Active Reel Modal */}
      {activeReel && (
        <div className="overlay" onClick={() => setActiveReel(null)}>
          <div
            className="relative max-w-sm w-full aspect-[9/16] rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/20 m-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveReel(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center"
            >
              <X size={18} />
            </button>
            <img src={activeReel.img} alt={activeReel.t} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/20">
                Life at Sanctuary
              </span>
              <h4 className="font-serif text-lg font-bold">{activeReel.t}</h4>
              <p className="text-xs text-neutral-300">Bachupally, Hyderabad</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
