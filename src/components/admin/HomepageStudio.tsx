"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { HomepageSection } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Textarea } from "@/components/ui/Input";
import {
  Layers,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Check,
  Edit3,
  Smartphone,
  Tablet,
  Monitor,
  Sparkles,
  Save,
  Send,
  ExternalLink,
  GripVertical,
  HelpCircle,
  Crown,
} from "lucide-react";

export const HomepageStudio: React.FC = () => {
  const {
    homepageSections,
    reorderSections,
    updateSection,
    toggleSectionVisibility,
    toggleSectionEnabled,
    campaigns,
    animals,
    showToast,
  } = useAdmin();

  // Mode: "builder" or "preview"
  const [studioMode, setStudioMode] = useState<"builder" | "preview">("builder");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");

  // Selected section for in-depth drawer editing
  const [editingSection, setEditingSection] = useState<HomepageSection | null>(null);

  // Form states for currently editing section
  const [editHeading, setEditHeading] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editCtaText, setEditCtaText] = useState("");
  const [editCtaLink, setEditCtaLink] = useState("");
  const [editMediaUrl, setEditMediaUrl] = useState("");

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [lastPublished, setLastPublished] = useState("Nov 7, 2026 21:00 IST");

  const heroCampaign = campaigns.find((c) => c.isHeroCampaign);

  const openEditor = (section: HomepageSection) => {
    setEditingSection(section);
    setEditHeading(section.heading);
    setEditDesc(section.description);
    setEditCtaText(section.ctaText || "");
    setEditCtaLink(section.ctaLink || "");
    setEditMediaUrl(section.mediaUrls[0] || "");
  };

  const handleSaveSectionEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSection) return;

    updateSection(editingSection.id, {
      heading: editHeading,
      description: editDesc,
      ctaText: editCtaText,
      ctaLink: editCtaLink,
      mediaUrls: editMediaUrl ? [editMediaUrl] : editingSection.mediaUrls,
    });

    setHasUnsavedChanges(true);
    setEditingSection(null);
  };

  // Move Section Up
  const moveSectionUp = (index: number) => {
    if (index === 0) return;
    const newItems = [...homepageSections];
    const temp = newItems[index - 1];
    newItems[index - 1] = newItems[index];
    newItems[index] = temp;
    reorderSections(newItems);
    setHasUnsavedChanges(true);
  };

  // Move Section Down
  const moveSectionDown = (index: number) => {
    if (index === homepageSections.length - 1) return;
    const newItems = [...homepageSections];
    const temp = newItems[index + 1];
    newItems[index + 1] = newItems[index];
    newItems[index] = temp;
    reorderSections(newItems);
    setHasUnsavedChanges(true);
  };

  const handleSaveDraft = () => {
    showToast("Homepage draft state saved securely", "info");
    setHasUnsavedChanges(false);
  };

  const handlePublishChanges = () => {
    setLastPublished(new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST");
    setHasUnsavedChanges(false);
    showToast("Changes successfully deployed to public website!", "success");
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Studio Header & Publishing Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/10 dark:border-white/10 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Homepage Studio
            </h2>
            <Badge variant="brand" size="sm">
              Visual CMS
            </Badge>
          </div>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Full drag-and-drop structural &amp; editorial control over all 12 public homepage sections
          </p>
          <div className="text-[10px] text-[#8C8478] mt-1">
            Last live deployment: <strong>{lastPublished}</strong>
            {hasUnsavedChanges && (
              <span className="ml-2 text-amber-600 font-semibold">• Unsaved Draft Edits</span>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Mode Switcher */}
          <div className="flex items-center p-1 rounded-xl bg-[#21201E]/5 dark:bg-white/5 border border-[#21201E]/8">
            <button
              onClick={() => setStudioMode("builder")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                studioMode === "builder"
                  ? "bg-white dark:bg-[#2B2824] shadow-sm text-[#A22C2A] font-semibold"
                  : "text-[#5C564E] hover:text-[#1C1B19]"
              }`}
            >
              Section Architecture
            </button>
            <button
              onClick={() => setStudioMode("preview")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                studioMode === "preview"
                  ? "bg-white dark:bg-[#2B2824] shadow-sm text-[#A22C2A] font-semibold"
                  : "text-[#5C564E] hover:text-[#1C1B19]"
              }`}
            >
              Device Preview
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleSaveDraft}
            leftIcon={<Save className="w-3.5 h-3.5" />}
          >
            Save Draft
          </Button>

          <Button
            variant="brand"
            size="sm"
            onClick={handlePublishChanges}
            leftIcon={<Send className="w-3.5 h-3.5" />}
          >
            Publish Changes
          </Button>
        </div>
      </div>

      {/* MODE 1: SECTION BUILDER & REORDERING */}
      {studioMode === "builder" ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 text-xs text-[#8C8478]">
            <span>
              Homepage Section Hierarchy (Order 1 to {homepageSections.length})
            </span>
            <span>Use arrows to rearrange display order</span>
          </div>

          <div className="space-y-2.5">
            {homepageSections.map((sec, idx) => (
              <div
                key={sec.id}
                className={`p-4 rounded-2xl border transition-all duration-200 bg-white dark:bg-[#1C1B19] flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  !sec.isEnabled
                    ? "opacity-50 border-dashed border-[#21201E]/15 bg-gray-50/50"
                    : sec.isVisible
                    ? "border-[#21201E]/8 dark:border-white/10 shadow-subtle hover:border-[#A22C2A]/30"
                    : "border-amber-500/30 bg-amber-50/10"
                }`}
              >
                {/* Left: Order badge + Title + Key */}
                <div className="flex items-center gap-3.5 min-w-[280px]">
                  <div className="flex items-center gap-1 text-[#8C8478]">
                    <span className="w-7 h-7 rounded-xl bg-[#21201E]/5 dark:bg-white/5 font-mono text-xs font-bold flex items-center justify-center text-[#1C1B19] dark:text-[#F7F5F2]">
                      #{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                        {sec.title}
                      </h4>
                      {sec.key === "hero" && (
                        <Badge variant="brand" size="sm">
                          Hero Welcome
                        </Badge>
                      )}
                      {sec.key === "campaigns" && heroCampaign && (
                        <Badge variant="heal" size="sm">
                          Hero: {heroCampaign.title.slice(0, 18)}...
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5 line-clamp-1">
                      {sec.heading || sec.subtitle}
                    </p>
                  </div>
                </div>

                {/* Middle: Content excerpt */}
                <div className="flex-1 text-xs text-[#8C8478] line-clamp-1 hidden lg:block pr-4">
                  {sec.description}
                </div>

                {/* Right: Controls (Reorder + Toggles + Edit) */}
                <div className="flex items-center gap-2 flex-shrink-0 self-end md:self-auto">
                  {/* Move Up */}
                  <button
                    onClick={() => moveSectionUp(idx)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-[#21201E]/10 hover:bg-[#21201E]/5 disabled:opacity-30 disabled:pointer-events-none"
                    title="Move section up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>

                  {/* Move Down */}
                  <button
                    onClick={() => moveSectionDown(idx)}
                    disabled={idx === homepageSections.length - 1}
                    className="p-1.5 rounded-lg border border-[#21201E]/10 hover:bg-[#21201E]/5 disabled:opacity-30 disabled:pointer-events-none"
                    title="Move section down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  {/* Show / Hide Toggle */}
                  <button
                    onClick={() => toggleSectionVisibility(sec.id)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-colors ${
                      sec.isVisible
                        ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                        : "bg-gray-100 text-gray-500 border-gray-200"
                    }`}
                    title={sec.isVisible ? "Visible on public home" : "Hidden"}
                  >
                    {sec.isVisible ? (
                      <>
                        <Eye className="w-3 h-3" />
                        <span>Visible</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3 h-3" />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>

                  {/* Enable / Disable */}
                  <button
                    onClick={() => toggleSectionEnabled(sec.id)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-medium border transition-colors ${
                      sec.isEnabled
                        ? "bg-white dark:bg-[#242220] border-[#21201E]/15 text-[#1C1B19] dark:text-[#F7F5F2]"
                        : "bg-red-50 text-red-600 border-red-200"
                    }`}
                  >
                    {sec.isEnabled ? "Enabled" : "Disabled"}
                  </button>

                  {/* Edit Content */}
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => openEditor(sec)}
                    leftIcon={<Edit3 className="w-3 h-3 text-[#A22C2A]" />}
                  >
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* MODE 2: DEVICE VIEWPORT PREVIEW (Desktop / Tablet / Mobile) */
        <div className="space-y-4">
          {/* Device Selector */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8">
            <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
              Interactive Multi-Device Simulation
            </span>

            <div className="flex items-center p-1 rounded-xl bg-[#21201E]/5 dark:bg-white/5 border border-[#21201E]/8">
              <button
                onClick={() => setPreviewDevice("desktop")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  previewDevice === "desktop"
                    ? "bg-white dark:bg-[#2B2824] shadow-sm text-[#A22C2A]"
                    : "text-[#5C564E]"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop (1200px)</span>
              </button>
              <button
                onClick={() => setPreviewDevice("tablet")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  previewDevice === "tablet"
                    ? "bg-white dark:bg-[#2B2824] shadow-sm text-[#A22C2A]"
                    : "text-[#5C564E]"
                }`}
              >
                <Tablet className="w-3.5 h-3.5" />
                <span>Tablet (768px)</span>
              </button>
              <button
                onClick={() => setPreviewDevice("mobile")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  previewDevice === "mobile"
                    ? "bg-white dark:bg-[#2B2824] shadow-sm text-[#A22C2A]"
                    : "text-[#5C564E]"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile (375px)</span>
              </button>
            </div>
          </div>

          {/* Preview Canvas Container */}
          <div className="flex justify-center p-6 bg-[#21201E]/5 dark:bg-black/30 rounded-3xl border border-[#21201E]/10 overflow-x-auto min-h-[600px]">
            <div
              className={`bg-[#FAF8F5] dark:bg-[#131211] rounded-3xl shadow-2xl border-4 border-[#21201E]/20 overflow-hidden transition-all duration-300 flex flex-col ${
                previewDevice === "desktop"
                  ? "w-full max-w-5xl"
                  : previewDevice === "tablet"
                  ? "w-[768px]"
                  : "w-[375px]"
              }`}
            >
              {/* Fake Browser / Mobile Notch Header */}
              <div className="px-4 py-2.5 bg-[#21201E] text-white flex items-center justify-between text-[11px] font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-white/60">https://jeevavatsalya.org</span>
                <span className="text-[10px] text-white/40">{previewDevice.toUpperCase()}</span>
              </div>

              {/* Rendered Live Homepage Sections in Reordered Sequence */}
              <div className="p-4 sm:p-6 space-y-6 overflow-y-auto max-h-[750px]">
                {homepageSections
                  .filter((sec) => sec.isEnabled && sec.isVisible)
                  .map((sec) => (
                    <div
                      key={sec.id}
                      className="p-5 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-[#21201E]/6 pb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#A22C2A]">
                          Section #{sec.order}: {sec.title}
                        </span>
                        <span className="text-[10px] text-[#8C8478] font-mono">
                          {sec.key}
                        </span>
                      </div>

                      {/* Content representation */}
                      <div className="space-y-1.5">
                        <h3 className="text-base font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                          {sec.heading}
                        </h3>
                        <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
                          {sec.description}
                        </p>
                      </div>

                      {/* Special section live elements */}
                      {sec.key === "hero" && (
                        <div className="p-4 rounded-xl bg-gradient-to-r from-[#A22C2A]/10 to-transparent border border-[#A22C2A]/20 flex items-center justify-between">
                          <div>
                            <span className="text-xs font-bold text-[#A22C2A]">
                              Living Animal Welcome Animation
                            </span>
                            <div className="text-[11px] text-[#5C564E] mt-0.5">
                              Gentle dog &amp; cat entrance motion enabled
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <span className="px-3 py-1 bg-[#A22C2A] text-white rounded-lg text-xs font-semibold">
                              {sec.ctaText || "Meet Our Animals"}
                            </span>
                          </div>
                        </div>
                      )}

                      {sec.key === "campaigns" && heroCampaign && (
                        <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-900 dark:text-blue-200">
                          <strong>Active Hero Campaign Spotlight:</strong> {heroCampaign.title}
                        </div>
                      )}

                      {sec.ctaText && sec.key !== "hero" && (
                        <div className="pt-2">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#A22C2A]">
                            CTA: {sec.ctaText} → {sec.ctaLink}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* In-Depth Section Edit Drawer */}
      <Drawer
        isOpen={!!editingSection}
        onClose={() => setEditingSection(null)}
        title={editingSection ? `Edit Section: ${editingSection.title}` : ""}
        subtitle="Update public headlines, supporting copy, media assets, and CTAs"
        width="lg"
      >
        {editingSection && (
          <form onSubmit={handleSaveSectionEdits} className="space-y-4 text-xs">
            <Input
              label="Section Headline *"
              value={editHeading}
              onChange={(e) => setEditHeading(e.target.value)}
              required
            />

            <Textarea
              label="Supporting Description / Editorial Copy *"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              rows={4}
              required
            />

            <div className="grid grid-cols-2 gap-3 pt-2">
              <Input
                label="Primary CTA Text"
                value={editCtaText}
                onChange={(e) => setEditCtaText(e.target.value)}
                placeholder="e.g. Meet Our Animals"
              />
              <Input
                label="Primary CTA Destination Link"
                value={editCtaLink}
                onChange={(e) => setEditCtaLink(e.target.value)}
                placeholder="e.g. /animals"
              />
            </div>

            <div className="pt-2">
              <Input
                label="Cover Image / Video Media URL"
                value={editMediaUrl}
                onChange={(e) => setEditMediaUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/8 text-[11px] text-[#5C564E] leading-relaxed">
              <strong>Note:</strong> Changes saved in Homepage Studio remain in draft mode until you click &quot;Publish Changes&quot; on the studio header.
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                variant="outline"
                type="button"
                onClick={() => setEditingSection(null)}
              >
                Cancel
              </Button>
              <Button variant="brand" type="submit">
                Apply Section Changes
              </Button>
            </div>
          </form>
        )}
      </Drawer>
    </div>
  );
};
