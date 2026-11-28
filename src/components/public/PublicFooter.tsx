"use client";

import React from "react";
import Link from "next/link";
import { 
  Heart, 
  PhoneCall, 
  MapPin, 
  ShieldCheck, 
  ArrowUpRight, 
  Lock, 
  Mail, 
  Clock, 
  ExternalLink,
  ChevronUp
} from "lucide-react";

interface PublicFooterProps {
  onOpenDonate?: () => void;
  onOpenEmergency?: () => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({
  onOpenDonate,
  onOpenEmergency
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#1A1918] text-[#FAF8F5] pt-20 pb-12 border-t border-white/10 overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[500px] h-[300px] bg-[#A22C2A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[300px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Emergency & Quick Action Banner */}
        <div className="bg-gradient-to-r from-[#A22C2A] to-[#802220] rounded-2xl p-6 md:p-8 mb-16 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-red-500/30">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20">
              <PhoneCall className="w-7 h-7 text-white animate-pulse" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-red-100 font-semibold mb-1">
                24/7 Animal Emergency Helpline · Hyderabad & Surrounds
              </div>
              <div className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">
                +91 94400 99911
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={onOpenEmergency}
              className="flex-1 md:flex-initial px-6 py-3.5 rounded-xl bg-white text-[#A22C2A] font-medium text-sm hover:bg-neutral-100 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Report Emergency SOS
            </button>
            <button
              onClick={onOpenDonate}
              className="flex-1 md:flex-initial px-6 py-3.5 rounded-xl bg-black/30 hover:bg-black/40 text-white font-medium text-sm transition-colors border border-white/20 flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-current text-red-300" />
              Sponsor Treatment
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#A22C2A] to-[#802220] p-2 flex items-center justify-center shadow-lg border border-red-500/30">
                {/* Embedded SVG Emblem */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
                  <path d="M50 15 C30 15 15 30 15 50 C15 70 30 85 50 85 C58 85 65 82 71 77 C65 75 58 70 55 63 C48 68 38 65 35 57 C33 51 37 45 42 43 C42 38 46 32 52 30 C56 25 64 22 72 25 C70 20 62 15 50 15 Z" />
                  <circle cx="68" cy="42" r="7" />
                  <path d="M60 60 C65 52 75 50 82 56 C85 59 86 65 82 70 C75 78 65 76 60 60 Z" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight text-white block">
                  Jeeva Vatsalya
                </span>
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                  Rescue &amp; Rehabilitation Centre
                </span>
              </div>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
              A registered, non-profit animal rescue trust and permanent sanctuary dedicated to the emergency rescue, multi-stage clinical trauma surgery, rehabilitation, and compassionate lifelong protection of homeless, injured, and neglected animals in Hyderabad and Telangana.
            </p>

            {/* Accreditations & Trust */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Section 80G Indian Income Tax Exemption Certified</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Registered Animal Welfare Trust &amp; NITI Aayog NGO Darpan</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Round-the-clock emergency ICU and surgical trauma unit</span>
              </div>
            </div>
          </div>

          {/* Sanctuary Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">
              Sanctuary &amp; Care
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#animals" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Rescued Animals in Care</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </a>
              </li>
              <li>
                <a href="#stories" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Before &amp; After Recoveries</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </a>
              </li>
              <li>
                <a href="#reels" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Life at Sanctuary Reels</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </a>
              </li>
              <li>
                <a href="#initiatives" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Trauma ICU &amp; Surgeries</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </a>
              </li>
              <li>
                <a href="#initiatives" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Amazon Essentials Wishlist</span>
                  <ExternalLink className="w-3 h-3 text-neutral-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Campaigns & Volunteer */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">
              Get Involved
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#campaigns" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Community Field Drives</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </a>
              </li>
              <li>
                <a href="#volunteer" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Volunteer With Us</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </a>
              </li>
              <li>
                <a href="#volunteer" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Foster Care Network</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </a>
              </li>
              <li>
                <a href="#animals" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Adoption Application</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </a>
              </li>
              <li>
                <button 
                  onClick={onOpenDonate}
                  className="text-neutral-300 hover:text-amber-400 transition-colors flex items-center gap-1 text-left"
                >
                  <span>Corporate CSR Partnerships</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </li>
            </ul>
          </div>

          {/* Sanctuary Location & Hours */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">
              Visit &amp; Contact
            </h4>
            <div className="space-y-3 text-sm text-neutral-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span className="leading-snug">
                  Survey No. 42, Bachupally, Medchal-Malkajgiri District, Hyderabad 500090
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                <a href="mailto:rescue@jeevavatsalya.org" className="hover:text-white transition-colors">
                  rescue@jeevavatsalya.org
                </a>
              </div>
              <div className="pt-2 border-t border-white/10 text-xs text-neutral-400 space-y-1">
                <div>Visiting Hours: 10:00 AM – 4:30 PM (Tue–Sun)</div>
                <div className="text-amber-400 font-medium">Prior appointment requested for adoptions</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Admin Link */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-center md:text-left">
            <span>&copy; {new Date().getFullYear()} Jeeva Vatsalya Animal Rescue Trust. All rights reserved.</span>
            <span className="hidden md:inline text-neutral-600">&bull;</span>
            <span className="text-neutral-300">Every life has value. Every paw deserves love.</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="#about" className="hover:text-neutral-200 transition-colors">
              Trust Policies
            </a>
            <span className="text-neutral-600">&bull;</span>
            <a href="#donate" className="hover:text-neutral-200 transition-colors">
              80G Exemption
            </a>
            <span className="text-neutral-600">&bull;</span>
            
            {/* Direct Admin Portal link for authorized staff */}
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 transition-colors group"
              title="Restricted Staff Administration Hub"
            >
              <Lock className="w-3 h-3 text-red-400 group-hover:text-red-300 transition-colors" />
              <span className="font-medium">Staff Portal</span>
            </Link>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white flex items-center justify-center border border-white/10 transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
