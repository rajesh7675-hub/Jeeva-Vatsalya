"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { MediaItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import {
  Image,
  Video,
  Upload,
  Search,
  Sparkles,
  Trash2,
  Film,
  FolderOpen,
  Plus,
  Play,
  CheckCircle2,
  Tag,
} from "lucide-react";

export const MediaLibrary: React.FC = () => {
  const { media, addMedia, deleteMedia, toggleReelFeature } = useAdmin();

  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // New media upload form states
  const [uploadType, setUploadType] = useState<"image" | "video">("image");
  const [uploadUrl, setUploadUrl] = useState("");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState<
    "animals" | "campaigns" | "life-at-center" | "facilities" | "general"
  >("life-at-center");
  const [uploadTags, setUploadTags] = useState("");
  const [isFeaturedReel, setIsFeaturedReel] = useState(false);

  // Video playback preview modal
  const [previewingVideo, setPreviewingVideo] = useState<MediaItem | null>(null);

  const tabs = [
    { id: "all", label: "All Media", badge: media.length },
    { id: "images", label: "Images", badge: media.filter((m) => m.type === "image").length },
    { id: "videos", label: "Videos & Reels", badge: media.filter((m) => m.type === "video").length },
    { id: "reels", label: "Featured in 'Life at Center'", badge: media.filter((m) => m.isFeaturedInReels).length },
    { id: "animals", label: "Animal Albums", badge: media.filter((m) => m.albumCategory === "animals").length },
    { id: "campaigns", label: "Campaign Albums", badge: media.filter((m) => m.albumCategory === "campaigns").length },
  ];

  const filteredMedia = media.filter((item) => {
    if (activeTab === "images" && item.type !== "image") return false;
    if (activeTab === "videos" && item.type !== "video") return false;
    if (activeTab === "reels" && !item.isFeaturedInReels) return false;
    if (activeTab === "animals" && item.albumCategory !== "animals") return false;
    if (activeTab === "campaigns" && item.albumCategory !== "campaigns") return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchTag = item.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchTitle && !matchTag) return false;
    }
    return true;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadUrl.trim() || !uploadTitle.trim()) return;

    addMedia({
      type: uploadType,
      url: uploadUrl.trim(),
      title: uploadTitle.trim(),
      albumCategory: uploadCategory,
      tags: uploadTags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean),
      isFeaturedInReels: isFeaturedReel,
      fileSize: uploadType === "video" ? "12.4 MB" : "2.1 MB",
      thumbnail: uploadType === "video" ? uploadUrl : undefined,
    });

    setUploadUrl("");
    setUploadTitle("");
    setUploadTags("");
    setIsFeaturedReel(false);
    setIsUploadModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Media Library &amp; Video Showcase
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Central repository for verified sanctuary photography, clinical footage, and Instagram-style vertical reels
          </p>
        </div>

        <Button
          variant="brand"
          size="sm"
          onClick={() => setIsUploadModalOpen(true)}
          leftIcon={<Upload className="w-4 h-4" />}
        >
          Upload Media Asset
        </Button>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        variant="segmented"
        className="w-full overflow-x-auto no-scrollbar"
      />

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8478]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title, tag (e.g. dog, recovery, summer)..."
          className="w-full pl-9 pr-4 py-2 text-xs bg-white dark:bg-[#1C1B19] border border-[#21201E]/10 dark:border-white/10 rounded-xl outline-none"
        />
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredMedia.map((item) => (
          <div
            key={item.id}
            className="group relative bg-white dark:bg-[#1C1B19] rounded-2xl border border-[#21201E]/8 dark:border-white/10 overflow-hidden shadow-subtle hover:shadow-card transition-all flex flex-col"
          >
            {/* Visual Thumbnail */}
            <div className="relative aspect-square bg-[#21201E]/10 overflow-hidden">
              {item.type === "video" ? (
                <div
                  className="w-full h-full relative cursor-pointer"
                  onClick={() => setPreviewingVideo(item)}
                >
                  <img
                    src={
                      item.thumbnail ||
                      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80"
                    }
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white/90 text-[#21201E] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                  </div>
                  {item.duration && (
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-mono">
                      {item.duration}
                    </span>
                  )}
                </div>
              ) : (
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
              )}

              {/* Badges */}
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {item.isFeaturedInReels && (
                  <Badge variant="brand" size="sm">
                    <Sparkles className="w-3 h-3 inline mr-0.5" /> Reel
                  </Badge>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="p-3 flex-1 flex flex-col justify-between space-y-2">
              <div>
                <h4 className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2] line-clamp-1">
                  {item.title}
                </h4>
                <div className="flex items-center justify-between text-[10px] text-[#8C8478] mt-1">
                  <span className="capitalize">{item.albumCategory.replace("-", " ")}</span>
                  <span>{item.fileSize}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {item.tags.slice(0, 3).map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] px-1.5 py-0.5 rounded bg-[#21201E]/5 text-[#5C564E]"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-[#21201E]/6 flex items-center justify-between gap-1 text-[11px]">
                {item.type === "video" && (
                  <button
                    onClick={() => toggleReelFeature(item.id)}
                    className={`text-[10px] px-2 py-0.5 rounded-md border font-medium transition-colors ${
                      item.isFeaturedInReels
                        ? "bg-[#A22C2A]/10 text-[#A22C2A] border-[#A22C2A]/20"
                        : "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                  >
                    {item.isFeaturedInReels ? "Featured Reel" : "Feature on Home"}
                  </button>
                )}

                <button
                  onClick={() => deleteMedia(item.id)}
                  className="p-1 rounded text-[#8C8478] hover:text-red-600 ml-auto"
                  title="Remove asset"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Media Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Media Asset"
        description="Add high-res photos or vertical reel videos to Jeeva Vatsalya library"
        size="md"
      >
        <form onSubmit={handleUploadSubmit} className="space-y-4 pt-2 text-xs">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
              Asset Media Type
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setUploadType("image")}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-colors ${
                  uploadType === "image"
                    ? "bg-[#21201E] text-white border-[#21201E]"
                    : "bg-[#FAF8F5] border-[#21201E]/10"
                }`}
              >
                <Image className="w-3.5 h-3.5" />
                Photograph
              </button>
              <button
                type="button"
                onClick={() => setUploadType("video")}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-colors ${
                  uploadType === "video"
                    ? "bg-[#21201E] text-white border-[#21201E]"
                    : "bg-[#FAF8F5] border-[#21201E]/10"
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                Vertical Reel Video
              </button>
            </div>
          </div>

          <Input
            label="Media Asset URL *"
            value={uploadUrl}
            onChange={(e) => setUploadUrl(e.target.value)}
            placeholder={
              uploadType === "video"
                ? "https://assets.mixkit.co/...mp4"
                : "https://images.unsplash.com/..."
            }
            required
          />

          <Input
            label="Title / Caption *"
            value={uploadTitle}
            onChange={(e) => setUploadTitle(e.target.value)}
            placeholder="e.g. Kaala Hydrotherapy Session"
            required
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#4A453E]">
              Album Category *
            </label>
            <select
              value={uploadCategory}
              onChange={(e) => setUploadCategory(e.target.value as any)}
              className="w-full bg-[#FAF8F5] border border-[#21201E]/12 rounded-xl p-2.5 text-xs outline-none"
            >
              <option value="life-at-center">Life at Jeeva Vatsalya</option>
              <option value="animals">Animal Individual Album</option>
              <option value="campaigns">Campaign &amp; Drive Event</option>
              <option value="facilities">Sanctuary Facilities &amp; Barns</option>
              <option value="general">General Media</option>
            </select>
          </div>

          <Input
            label="Tags (comma-separated)"
            value={uploadTags}
            onChange={(e) => setUploadTags(e.target.value)}
            placeholder="dog, indie, hydrotherapy, recovery"
          />

          {uploadType === "video" && (
            <label className="flex items-center gap-2 p-3 rounded-xl bg-[#FAF8F5] border border-[#21201E]/10 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeaturedReel}
                onChange={(e) => setIsFeaturedReel(e.target.checked)}
                className="w-4 h-4 rounded text-[#A22C2A]"
              />
              <span className="text-xs font-semibold text-[#1C1B19]">
                Feature directly in public &quot;Life at Jeeva Vatsalya&quot; Reels Showcase
              </span>
            </label>
          )}

          <div className="flex justify-end gap-2 pt-4 border-t border-[#21201E]/8">
            <Button
              variant="outline"
              type="button"
              onClick={() => setIsUploadModalOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="brand" type="submit">
              Save Asset to Library
            </Button>
          </div>
        </form>
      </Modal>

      {/* Video Preview Modal */}
      {previewingVideo && (
        <Modal
          isOpen={!!previewingVideo}
          onClose={() => setPreviewingVideo(null)}
          title={previewingVideo.title}
          size="md"
        >
          <div className="space-y-3">
            <div className="aspect-[9/16] max-h-[500px] mx-auto rounded-2xl overflow-hidden bg-black flex items-center justify-center">
              <video
                src={previewingVideo.url}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#5C564E]">
              <span>File size: {previewingVideo.fileSize}</span>
              <Badge variant="brand">
                {previewingVideo.isFeaturedInReels ? "Live on Homepage Reels" : "Library Asset"}
              </Badge>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
