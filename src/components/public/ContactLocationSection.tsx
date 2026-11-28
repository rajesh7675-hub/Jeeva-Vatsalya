"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";

export const ContactLocationSection: React.FC = () => {
  const { settings, showToast } = useAdmin();

  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderPhone.trim() || !message.trim()) return;

    setIsSent(true);
    showToast("Message sent to Jeeva Vatsalya team!", "success");
    setTimeout(() => {
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
      setIsSent(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#181716] border-t border-[#21201E]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-2">
              <MapPin className="w-4 h-4" />
              <span>Sanctuary &amp; Hospital Location</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Visit Us or Reach Out Anytime.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] max-w-md leading-relaxed">
            Our animal rescue coordinators and adoption counselors welcome scheduled visits. For injured street animals, our ambulance operates 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Physical Location Card & Google Map Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#FAF8F5] dark:bg-[#131211] border border-[#21201E]/8 shadow-subtle space-y-6">
              <div className="space-y-4 text-xs">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#A22C2A]/10 text-[#A22C2A] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2] block">
                      Jeeva Vatsalya Centre
                    </span>
                    <p className="text-[#5C564E] dark:text-[#B5AFA6] mt-0.5 leading-relaxed">
                      {settings.address}
                    </p>
                    <span className="text-[11px] text-[#A22C2A] font-semibold mt-1 block">
                      Bachupally, Hyderabad, Telangana 500043
                    </span>
                  </div>
                </div>

                {/* 24/7 Emergency Phone */}
                <div className="flex items-start gap-3 pt-3 border-t border-[#21201E]/6">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-xs uppercase tracking-wider text-red-600 block">
                      24/7 Emergency Animal Ambulance
                    </span>
                    <a
                      href={`tel:${settings.emergencyPhone}`}
                      className="text-base font-bold text-[#1C1B19] dark:text-[#F7F5F2] hover:text-[#A22C2A] transition-colors"
                    >
                      {settings.emergencyPhone}
                    </a>
                  </div>
                </div>

                {/* General Inquiries & Email */}
                <div className="flex items-start gap-3 pt-3 border-t border-[#21201E]/6">
                  <div className="w-9 h-9 rounded-xl bg-[#2D6A4F]/10 text-[#2D6A4F] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-xs text-[#1C1B19] dark:text-[#F7F5F2] block">
                      Official Email Inquiries
                    </span>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-[#5C564E] dark:text-[#B5AFA6] hover:underline"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                {/* Visitor Hours */}
                <div className="flex items-start gap-3 pt-3 border-t border-[#21201E]/6">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-xs text-[#1C1B19] dark:text-[#F7F5F2] block">
                      Sanctuary Visitor Timings
                    </span>
                    <p className="text-[#5C564E] dark:text-[#B5AFA6]">
                      Tuesday to Sunday: 10:00 AM – 5:00 PM (Prior Appointment)
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Preview Pill */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#21201E] border border-[#21201E]/10 group">
                <img
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80"
                  alt="Hyderabad Bachupally Location Map"
                  className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-white text-[#1C1B19] text-xs font-bold shadow-xl flex items-center gap-1.5 hover:bg-gray-100 transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Public Contact Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] dark:bg-[#131211] rounded-3xl p-8 sm:p-10 border border-[#21201E]/8 shadow-subtle space-y-6">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                Send an Inquiry to Our Care Team
              </h3>
              <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-1">
                For volunteer questions, adoption queries, school visits, or general coordination.
              </p>
            </div>

            {isSent ? (
              <div className="p-8 text-center bg-white dark:bg-white/5 rounded-2xl border border-emerald-500/30 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                  Thank You for Writing to Us
                </h4>
                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6]">
                  Your inquiry has been logged into our operational communications queue. A coordinator will reply within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Your Full Name *"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Kavitha Chigurupati"
                    required
                  />
                  <Input
                    label="Phone Number *"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    placeholder="+91 98480 12345"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Email Address"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="kavitha@gmail.com"
                  />
                  <Input
                    label="Subject / Topic *"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. School students sanctuary visit"
                    required
                  />
                </div>

                <Textarea
                  label="Your Message *"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details of your inquiry or question..."
                  rows={4}
                  required
                />

                <div className="flex justify-end pt-2">
                  <Button
                    variant="brand"
                    size="md"
                    type="submit"
                    rightIcon={<Send className="w-4 h-4 ml-1" />}
                  >
                    Send Message
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
