"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { MediaItem } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { Play, Sparkles, Volume2, X, Instagram } from "lucide-react";

export const LifeAtCenterReels: React.FC = () => {
  const { media } = useAdmin();

  // Curated vertical reel videos
  const reelItems = media.filter(
    (m) => m.type === "video" || m.albumCategory === "life-at-center" || m.isFeaturedInReels
  );

  const [activeReel, setActiveReel] = useState<MediaItem | null>(null);

  return (
    <section id="reels" className="py-24 bg-white dark:bg-[#181716] border-y border-[#21201E]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-2">
              <Sparkles className="w-4 h-4 text-[#A22C2A]" />
              <span>Unscripted Moments of Joy</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Life at Jeeva Vatsalya.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] max-w-md leading-relaxed">
            Watch authentic vertical video stories of puppy socialization, cattery play, horse pasture gallops, and daily care sessions directly on-site.
          </p>
        </div>

        {/* Vertical Reel Cards Gallery (Instagram / TikTok aesthetic) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {reelItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveReel(item)}
              className="relative aspect-[9/16] rounded-3xl overflow-hidden bg-[#21201E] shadow-card cursor-pointer group border-2 border-transparent hover:border-[#A22C2A]/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Video Thumbnail */}
              <img
                src={
                  item.thumbnail ||
                  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80"
                }
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" />

              {/* Center Animated Play Pill */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/90 text-[#21201E] flex items-center justify-center shadow-2xl transform group-hover:scale-115 transition-transform">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>

              {/* Top Tag & Duration */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] text-white">
                <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md font-semibold">
                  Sanctuary Moment
                </span>
                {item.duration && (
                  <span className="px-1.5 py-0.5 rounded bg-black/60 font-mono">
                    {item.duration}
                  </span>
                )}
              </div>

              {/* Bottom Caption & Title */}
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs space-y-1">
                <h4 className="font-bold text-sm leading-snug line-clamp-2">
                  {item.title}
                </h4>
                <div className="flex flex-wrap gap-1 pt-1 opacity-80 text-[10px]">
                  {item.tags?.slice(0, 2).map((t, i) => (
                    <span key={i}>#{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Native Video Playback Modal */}
      {activeReel && (
        <Modal
          isOpen={!!activeReel}
          onClose={() => setActiveReel(null)}
          title={activeReel.title}
          size="md"
        >
          <div className="space-y-4">
            <div className="aspect-[9/16] max-h-[520px] mx-auto rounded-2xl overflow-hidden bg-black flex items-center justify-center shadow-2xl">
              <video
                src={activeReel.url}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>

            <div className="text-center text-xs text-[#5C564E] dark:text-[#B5AFA6]">
              Authentic on-site footage from Jeeva Vatsalya Rescue &amp; Rehabilitation Centre, Bachupally.
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
