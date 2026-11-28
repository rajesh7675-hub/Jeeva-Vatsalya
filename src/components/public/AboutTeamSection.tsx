"use client";

import React from "react";
import { Stethoscope, Heart, Shield, Award } from "lucide-react";

export const AboutTeamSection: React.FC = () => {
  const teamMembers = [
    {
      name: "Dr. Anirudh Varma, BVSc",
      role: "Founder & Chief Veterinary Surgeon",
      bio: "14+ years specializing in canine orthopedic surgery, emergency trauma triage, and sanctuary animal rehabilitation in Hyderabad.",
      photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
      tag: "Orthopedic Surgery",
    },
    {
      name: "Dr. Sandhya Reddy, MVSc",
      role: "Veterinary Physician & ICU Lead",
      bio: "Oversees post-operative intensive care, hydrotherapy rehabilitation protocols, and neonatal cattery management at Bachupally.",
      photo: "https://images.unsplash.com/photo-1594824813682-1c22d7168b44?auto=format&fit=crop&w=600&q=80",
      tag: "ICU & Rehabilitation",
    },
    {
      name: "Priya Chandrashekar",
      role: "Adoption Coordinator & Welfare Lead",
      bio: "Guides prospective adoptive families through screening, home suitability checks, and our signature 6-month post-adoption follow-ups.",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      tag: "Adoption & Welfare",
    },
    {
      name: "Raghavendra Rao",
      role: "Rescue Operations & Field Dispatch Lead",
      bio: "Directs our 24/7 animal ambulance fleet, community water bowl distribution network, and emergency rescue response squads.",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      tag: "Field Rescue 24/7",
    },
  ];

  return (
    <section className="py-24 bg-[#FAF8F5] dark:bg-[#131211]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A]">
            <Stethoscope className="w-4 h-4" />
            <span>Veterinary &amp; Care Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            The Hands and Hearts Behind Every Recovery.
          </h2>
          <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
            Our multidisciplinary team of licensed veterinary surgeons, handlers, and rescue dispatchers operates round the clock to ensure no animal is left without care.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#1C1B19] rounded-3xl overflow-hidden border border-[#21201E]/8 dark:border-white/10 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between group"
            >
              <div className="relative aspect-[3/4] bg-[#21201E] overflow-hidden">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-white text-[10px] font-semibold">
                  {member.tag}
                </span>
              </div>

              <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#A22C2A] mt-0.5">
                    {member.role}
                  </div>
                  <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-2 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
