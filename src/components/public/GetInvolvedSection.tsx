"use client";

import React, { useState } from "react";
import { Users, Heart, Building, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";

export const GetInvolvedSection: React.FC = () => {
  const { showToast } = useAdmin();
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [isFosterModalOpen, setIsFosterModalOpen] = useState(false);

  // Volunteer form state
  const [volName, setVolName] = useState("");
  const [volPhone, setVolPhone] = useState("");
  const [volEmail, setVolEmail] = useState("");
  const [volArea, setVolArea] = useState("Walking & Socialization");

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volName.trim() || !volPhone.trim()) return;
    setIsVolunteerModalOpen(false);
    showToast("Volunteer application received! Welcome to the Jeeva Vatsalya family.", "success");
    setVolName("");
    setVolPhone("");
  };

  return (
    <section id="get-involved" className="py-24 bg-[#FAF8F5] dark:bg-[#131211]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-2">
              <Users className="w-4 h-4" />
              <span>Community Participation</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Be the Difference in an Animal&apos;s Life.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] max-w-md leading-relaxed">
            Whether dedicating weekend mornings to walking recovering dogs, offering a temporary foster haven, or partnering via corporate CSR, your presence transforms lives.
          </p>
        </div>

        {/* 3 Pathway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pathway 1: Volunteer */}
          <div className="p-8 rounded-3xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#A22C2A]/10 text-[#A22C2A] flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                Join as Sanctuary Volunteer
              </h3>
              <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
                Spend weekend hours helping with dog walks, grooming senior horses, assisting adoption weekends, or photographing residents.
              </p>
              <ul className="text-xs text-[#5C564E] dark:text-[#B5AFA6] space-y-1.5 pt-2">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>Flexible weekend &amp; weekday slots</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>Full orientation &amp; safety training</span>
                </li>
              </ul>
            </div>

            <Button
              variant="brand"
              size="md"
              onClick={() => setIsVolunteerModalOpen(true)}
              className="w-full"
            >
              Sign Up as Volunteer
            </Button>
          </div>

          {/* Pathway 2: Foster Care */}
          <div className="p-8 rounded-3xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#2D6A4F]/10 text-[#2D6A4F] flex items-center justify-center font-bold">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                Foster a Recovering Animal
              </h3>
              <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
                Provide temporary love and shelter to a recovering pup or kitten while their permanent adoption application is screened.
              </p>
              <ul className="text-xs text-[#5C564E] dark:text-[#B5AFA6] space-y-1.5 pt-2">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>We cover all medical &amp; food costs</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>2 to 6 weeks flexible duration</span>
                </li>
              </ul>
            </div>

            <Button
              variant="secondary"
              size="md"
              onClick={() => setIsFosterModalOpen(true)}
              className="w-full"
            >
              Apply to Foster
            </Button>
          </div>

          {/* Pathway 3: Corporate CSR */}
          <div className="p-8 rounded-3xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                Corporate CSR Partnerships
              </h3>
              <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
                Partner with Jeeva Vatsalya to sponsor emergency animal ambulances, solar powered surgery lamps, or corporate volunteer employee days.
              </p>
              <ul className="text-xs text-[#5C564E] dark:text-[#B5AFA6] space-y-1.5 pt-2">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>Registered 80G tax exemptions</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>Audited impact transparency reports</span>
                </li>
              </ul>
            </div>

            <a
              href="mailto:care@jeevavatsalya.org?subject=Corporate%20CSR%20Partnership%20Inquiry"
              className="w-full"
            >
              <Button variant="outline" size="md" className="w-full">
                Connect for CSR
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Volunteer Application Modal */}
      <Modal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
        title="Volunteer with Jeeva Vatsalya"
        description="Share your details and our coordinator will connect with you"
        size="md"
      >
        <form onSubmit={handleVolunteerSubmit} className="space-y-4 pt-1 text-xs">
          <Input
            label="Full Name *"
            value={volName}
            onChange={(e) => setVolName(e.target.value)}
            placeholder="e.g. Tanmayi Kulkarni"
            required
          />
          <Input
            label="Phone Number (WhatsApp) *"
            value={volPhone}
            onChange={(e) => setVolPhone(e.target.value)}
            placeholder="+91 98492 88123"
            required
          />
          <Input
            label="Email Address"
            type="email"
            value={volEmail}
            onChange={(e) => setVolEmail(e.target.value)}
            placeholder="tanmayi@gmail.com"
          />
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#1C1B19]">
              Area of Interest
            </label>
            <select
              value={volArea}
              onChange={(e) => setVolArea(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#21201E]/12 rounded-xl p-2.5 text-xs outline-none"
            >
              <option value="Walking & Socialization">Dog Walking &amp; Shelter Socialization</option>
              <option value="Equine Barn Care">Equine Barn &amp; Cattle Pasture Care</option>
              <option value="Photography & Social Media">Adoption Photography &amp; Video Reels</option>
              <option value="Rescue Dispatch Assistance">Field Rescue &amp; Water Bowls</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#21201E]/8">
            <Button variant="outline" type="button" onClick={() => setIsVolunteerModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="brand" type="submit">
              Submit Application
            </Button>
          </div>
        </form>
      </Modal>

      {/* Foster Application Modal */}
      <Modal
        isOpen={isFosterModalOpen}
        onClose={() => setIsFosterModalOpen(false)}
        title="Foster Care Haven Programme"
        description="Offer temporary sanctuary to an animal in medical recovery"
        size="md"
      >
        <div className="space-y-4 pt-2 text-xs">
          <p className="text-[#5C564E] leading-relaxed">
            Fosters are a bridge between critical trauma recovery and forever homes. We provide all veterinary medicines, specialized nutrition, and direct on-call doctor support.
          </p>

          <Input label="Your Name *" placeholder="e.g. Meera & Rohan" required />
          <Input label="Mobile Number *" placeholder="+91 99890 55123" required />
          <Input label="Home Location in Hyderabad *" placeholder="e.g. Gachibowli, Kukatpally, Miyapur" required />
          <Textarea label="Existing Pets at Home" placeholder="e.g. 1 vaccinated indie cat, spacious balcony" rows={2} />

          <div className="flex justify-end gap-2 pt-3 border-t border-[#21201E]/8">
            <Button variant="outline" type="button" onClick={() => setIsFosterModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="brand"
              type="button"
              onClick={() => {
                setIsFosterModalOpen(false);
                showToast("Foster interest recorded! Our coordinator will contact you.", "success");
              }}
            >
              Submit Foster Profile
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
};
