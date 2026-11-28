"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Settings,
  Save,
  MessageCircle,
  CreditCard,
  AlertTriangle,
  Building,
  Phone,
  Mail,
  Palette,
  ShieldCheck,
} from "lucide-react";

export const SettingsManager: React.FC = () => {
  const { settings, updateSettings } = useAdmin();

  // Local form state
  const [orgName, setOrgName] = useState(settings.organizationName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [address, setAddress] = useState(settings.address);
  const [primaryPhone, setPrimaryPhone] = useState(settings.primaryPhone);
  const [emergencyPhone, setEmergencyPhone] = useState(settings.emergencyPhone);
  const [email, setEmail] = useState(settings.email);
  const [whatsAppNumber, setWhatsAppNumber] = useState(settings.whatsAppNumber);
  const [defaultWhatsAppMessage, setDefaultWhatsAppMessage] = useState(
    settings.defaultWhatsAppMessage
  );
  const [brandPrimary, setBrandPrimary] = useState(settings.brandPrimaryColor);
  const [brandSecondary, setBrandSecondary] = useState(settings.brandSecondaryColor);
  const [razorpayKeyId, setRazorpayKeyId] = useState(settings.razorpayKeyId);
  const [emergencyBannerEnabled, setEmergencyBannerEnabled] = useState(
    settings.emergencyAlertBanner.enabled
  );
  const [emergencyBannerMessage, setEmergencyBannerMessage] = useState(
    settings.emergencyAlertBanner.message
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      organizationName: orgName,
      tagline,
      address,
      primaryPhone,
      emergencyPhone,
      email,
      whatsAppNumber,
      defaultWhatsAppMessage,
      brandPrimaryColor: brandPrimary,
      brandSecondaryColor: brandSecondary,
      razorpayKeyId,
      emergencyAlertBanner: {
        enabled: emergencyBannerEnabled,
        message: emergencyBannerMessage,
      },
    });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Website &amp; Organization Settings
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Configure official brand tokens, Razorpay keys, WhatsApp integration, and emergency dispatch numbers
          </p>
        </div>

        <Button
          variant="brand"
          size="sm"
          onClick={handleSubmit}
          leftIcon={<Save className="w-4 h-4" />}
        >
          Save All Settings
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Brand Identity & Official Colors */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-[#A22C2A]" />
              <div>
                <CardTitle>Official Brand Identity &amp; Colors</CardTitle>
                <CardDescription>
                  Exact palette anchors as specified in PRD &amp; brand guide
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2 p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                  Primary Brand Anchor
                </span>
                <span className="font-mono text-xs font-bold text-[#A22C2A]">
                  #A22C2A
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl shadow-inner border border-black/10 flex-shrink-0"
                  style={{ backgroundColor: brandPrimary }}
                />
                <Input
                  value={brandPrimary}
                  onChange={(e) => setBrandPrimary(e.target.value)}
                  placeholder="#A22C2A"
                />
              </div>
              <p className="text-[11px] text-[#8C8478]">
                Deep terracotta earthy red symbolizing compassion &amp; urgent veterinary care.
              </p>
            </div>

            <div className="space-y-2 p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                  Secondary Brand Anchor
                </span>
                <span className="font-mono text-xs font-bold text-[#21201E] dark:text-white">
                  #21201E
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl shadow-inner border border-black/10 flex-shrink-0"
                  style={{ backgroundColor: brandSecondary }}
                />
                <Input
                  value={brandSecondary}
                  onChange={(e) => setBrandSecondary(e.target.value)}
                  placeholder="#21201E"
                />
              </div>
              <p className="text-[11px] text-[#8C8478]">
                Warm charcoal slate obsidian used for high-contrast typographic elegance.
              </p>
            </div>
          </div>
        </Card>

        {/* Organization Information & Address */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-[#A22C2A]" />
              <div>
                <CardTitle>Organization Details</CardTitle>
                <CardDescription>
                  Verified physical location in Bachupally, Hyderabad
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Organization Legal Title *"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                required
              />
              <Input
                label="Mission Tagline *"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                required
              />
            </div>

            <Textarea
              label="Official Sanctuary Physical Address (Bachupally) *"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={2}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Primary Coordination Phone *"
                value={primaryPhone}
                onChange={(e) => setPrimaryPhone(e.target.value)}
                required
              />
              <Input
                label="24/7 Emergency Animal Ambulance Phone *"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                required
              />
              <Input
                label="Official Contact Email *"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
        </Card>

        {/* WhatsApp Integration */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <div>
                <CardTitle>Floating WhatsApp Button Integration</CardTitle>
                <CardDescription>
                  Direct chat trigger on every public website page
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="WhatsApp International Number (with country code) *"
                value={whatsAppNumber}
                onChange={(e) => setWhatsAppNumber(e.target.value)}
                placeholder="+919440099911"
                required
                hint="Used directly with wa.me link without intermediate chat panel"
              />
              <Input
                label="Prefilled Default WhatsApp Message"
                value={defaultWhatsAppMessage}
                onChange={(e) => setDefaultWhatsAppMessage(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Payment Gateway (Razorpay) */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#2563EB]" />
              <div>
                <CardTitle>Razorpay Payment Gateway</CardTitle>
                <CardDescription>
                  Production key credentials and webhook security
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <div className="space-y-4">
            <Input
              label="Razorpay Key ID (Public Client Key) *"
              value={razorpayKeyId}
              onChange={(e) => setRazorpayKeyId(e.target.value)}
              required
              hint="Only the public Key ID is exposed to checkout. Key secrets remain secured server-side in Google Secret Manager."
            />
          </div>
        </Card>

        {/* Emergency Alert Banner */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <div>
                <CardTitle>Top Emergency Alert Banner</CardTitle>
                <CardDescription>
                  Broadcast urgent weather advisories or acute rescue announcements
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <div className="space-y-4">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={emergencyBannerEnabled}
                onChange={(e) => setEmergencyBannerEnabled(e.target.checked)}
                className="w-4 h-4 rounded text-[#A22C2A]"
              />
              <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                Display Top Emergency Banner Across All Public Website Pages
              </span>
            </label>

            {emergencyBannerEnabled && (
              <Textarea
                label="Emergency Advisory Message"
                value={emergencyBannerMessage}
                onChange={(e) => setEmergencyBannerMessage(e.target.value)}
                rows={2}
              />
            )}
          </div>
        </Card>

        {/* Bottom Save Trigger */}
        <div className="flex justify-end pt-2">
          <Button variant="brand" size="lg" type="submit">
            Save All Platform Settings
          </Button>
        </div>
      </form>
    </div>
  );
};
