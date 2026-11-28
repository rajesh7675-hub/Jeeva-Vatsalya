"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { PageItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Textarea } from "@/components/ui/Input";
import {
  FileText,
  Search,
  Eye,
  EyeOff,
  Navigation,
  Home,
  CheckCircle2,
  ExternalLink,
  Edit,
  Globe,
  Settings2,
} from "lucide-react";

export const PageManager: React.FC = () => {
  const { pages, togglePageSetting, updatePage } = useAdmin();

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Selected page for editing SEO and slug
  const [editingPage, setEditingPage] = useState<PageItem | null>(null);
  const [editSlug, setEditSlug] = useState("");
  const [editSeoTitle, setEditSeoTitle] = useState("");
  const [editSeoDesc, setEditSeoDesc] = useState("");

  const categories = [
    { id: "all", label: "All Pages", count: pages.length },
    { id: "about", label: "About", count: pages.filter((p) => p.category === "about").length },
    { id: "animals", label: "Animals", count: pages.filter((p) => p.category === "animals").length },
    { id: "campaigns", label: "Campaigns", count: pages.filter((p) => p.category === "campaigns").length },
    { id: "initiatives", label: "Initiatives", count: pages.filter((p) => p.category === "initiatives").length },
    { id: "community", label: "Community", count: pages.filter((p) => p.category === "community").length },
    { id: "media", label: "Media", count: pages.filter((p) => p.category === "media").length },
    { id: "donations", label: "Donations", count: pages.filter((p) => p.category === "donations").length },
    { id: "legal", label: "Legal & Policies", count: pages.filter((p) => p.category === "legal").length },
  ];

  const filteredPages = pages.filter((page) => {
    if (categoryFilter !== "all" && page.category !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = page.title.toLowerCase().includes(q);
      const matchSlug = page.slug.toLowerCase().includes(q);
      if (!matchTitle && !matchSlug) return false;
    }
    return true;
  });

  const openEditor = (page: PageItem) => {
    setEditingPage(page);
    setEditSlug(page.slug);
    setEditSeoTitle(page.seoTitle);
    setEditSeoDesc(page.seoDescription);
  };

  const handleSavePageEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage) return;

    updatePage(editingPage.id, {
      slug: editSlug.trim(),
      seoTitle: editSeoTitle.trim(),
      seoDescription: editSeoDesc.trim(),
    });

    setEditingPage(null);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Page Manager &amp; Visibility Controls
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Configure independent 3-tier visibility for each page: Accessible, Navigation Menu, and Homepage Placement
          </p>
        </div>

        <div className="p-3 bg-[#FAF8F5] dark:bg-[#1C1B19] border border-[#21201E]/10 rounded-2xl text-[11px] text-[#5C564E] max-w-sm">
          💡 <strong>Safe Deactivation:</strong> Disabling any page preserves all its content and form definitions for instant reactivation.
        </div>
      </div>

      {/* Filter Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategoryFilter(cat.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
              categoryFilter === cat.id
                ? "bg-[#21201E] text-white border-[#21201E] dark:bg-white dark:text-[#21201E]"
                : "bg-white dark:bg-white/5 border-[#21201E]/10 text-[#5C564E] hover:border-[#21201E]/25"
            }`}
          >
            {cat.label} ({cat.count})
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8478]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter by page title or slug (e.g. wishlist, animals)..."
          className="w-full pl-9 pr-4 py-2 text-xs bg-white dark:bg-[#1C1B19] border border-[#21201E]/10 dark:border-white/10 rounded-xl outline-none"
        />
      </div>

      {/* Pages Table */}
      <div className="bg-white dark:bg-[#1C1B19] rounded-2xl border border-[#21201E]/8 dark:border-white/10 overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] dark:bg-[#242220] border-b border-[#21201E]/8 text-[#5C564E] uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Page Title &amp; Route Slug</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-center">Route Accessible</th>
                <th className="py-3 px-4 text-center">In Navigation</th>
                <th className="py-3 px-4 text-center">On Homepage</th>
                <th className="py-3 px-4 text-right">SEO &amp; Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#21201E]/6 dark:divide-white/6">
              {filteredPages.map((page) => (
                <tr
                  key={page.id}
                  className={`hover:bg-[#FAF8F5]/60 transition-colors ${
                    !page.isEnabled ? "opacity-60 bg-gray-50/50" : ""
                  }`}
                >
                  <td className="py-3 px-4">
                    <div className="font-semibold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                      {page.title}
                    </div>
                    <div className="font-mono text-[11px] text-[#A22C2A] flex items-center gap-1 mt-0.5">
                      <span>/{page.slug}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4 capitalize text-[#5C564E] dark:text-[#B5AFA6]">
                    <Badge variant="neutral" size="sm">
                      {page.category}
                    </Badge>
                  </td>

                  {/* 1. Route Enabled/Disabled */}
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => togglePageSetting(page.id, "isEnabled")}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-medium border transition-colors ${
                        page.isEnabled
                          ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                          : "bg-red-50 text-red-600 border-red-200"
                      }`}
                    >
                      {page.isEnabled ? "Active" : "Disabled"}
                    </button>
                  </td>

                  {/* 2. Show in Navigation */}
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => togglePageSetting(page.id, "showInNavigation")}
                      disabled={!page.isEnabled}
                      className={`p-1.5 rounded-xl border transition-colors inline-flex items-center gap-1 text-[11px] ${
                        page.showInNavigation
                          ? "bg-[#21201E] text-white border-[#21201E] dark:bg-white dark:text-[#21201E]"
                          : "bg-white dark:bg-white/5 text-[#8C8478] border-[#21201E]/10"
                      } disabled:opacity-40`}
                      title="Toggle menu navigation visibility"
                    >
                      <Navigation className="w-3 h-3" />
                      <span>{page.showInNavigation ? "In Nav" : "Hidden"}</span>
                    </button>
                  </td>

                  {/* 3. Show on Homepage */}
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => togglePageSetting(page.id, "showOnHomepage")}
                      disabled={!page.isEnabled}
                      className={`p-1.5 rounded-xl border transition-colors inline-flex items-center gap-1 text-[11px] ${
                        page.showOnHomepage
                          ? "bg-[#A22C2A] text-white border-[#A22C2A]"
                          : "bg-white dark:bg-white/5 text-[#8C8478] border-[#21201E]/10"
                      } disabled:opacity-40`}
                      title="Toggle homepage feature"
                    >
                      <Home className="w-3 h-3" />
                      <span>{page.showOnHomepage ? "On Home" : "Off"}</span>
                    </button>
                  </td>

                  {/* Edit SEO */}
                  <td className="py-3 px-4 text-right">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => openEditor(page)}
                      leftIcon={<Settings2 className="w-3 h-3" />}
                    >
                      SEO &amp; Slug
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SEO & Slug Drawer */}
      <Drawer
        isOpen={!!editingPage}
        onClose={() => setEditingPage(null)}
        title={editingPage ? `Page Settings: ${editingPage.title}` : ""}
        subtitle="Manage search engine indexing, social meta tags, and URL canonical slug"
        width="md"
      >
        {editingPage && (
          <form onSubmit={handleSavePageEdits} className="space-y-4 text-xs">
            <Input
              label="URL Route Slug *"
              value={editSlug}
              onChange={(e) => setEditSlug(e.target.value)}
              placeholder="e.g. initiatives/amazon-wishlist"
              required
              hint={`Public URL will be: https://jeevavatsalya.org/${editSlug}`}
            />

            <Input
              label="Meta Title (SEO) *"
              value={editSeoTitle}
              onChange={(e) => setEditSeoTitle(e.target.value)}
              required
              hint={`${editSeoTitle.length}/60 characters recommended`}
            />

            <Textarea
              label="Meta Description (Search Snippet) *"
              value={editSeoDesc}
              onChange={(e) => setEditSeoDesc(e.target.value)}
              rows={3}
              required
              hint={`${editSeoDesc.length}/160 characters recommended`}
            />

            {/* Google Search Snippet Preview */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/8 space-y-1">
              <span className="text-[10px] font-semibold text-[#8C8478] uppercase">
                Google Search Result Preview
              </span>
              <div className="text-xs text-blue-800 dark:text-blue-400 font-medium truncate">
                {editSeoTitle || editingPage.title}
              </div>
              <div className="text-[11px] text-[#2D6A4F] font-mono">
                https://jeevavatsalya.org/{editSlug}
              </div>
              <div className="text-[11px] text-[#5C564E] line-clamp-2">
                {editSeoDesc || "Jeeva Vatsalya Rescue & Rehabilitation Centre, Bachupally..."}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                variant="outline"
                type="button"
                onClick={() => setEditingPage(null)}
              >
                Cancel
              </Button>
              <Button variant="brand" type="submit">
                Save Page Settings
              </Button>
            </div>
          </form>
        )}
      </Drawer>
    </div>
  );
};
