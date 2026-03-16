"use client";

import { useState } from "react";

const announcements = [
  "Admission going on in classes Nursery to IX and XI — Apply Now!",
  "Scheduled PT / Pre-Board Exam Date Sheet available — Check Downloads",
  "Congratulations to our Class X & XII Board Toppers 2024-25!",
  "Annual Day Celebration coming soon — Stay tuned for updates",
];

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed top-[calc(theme(spacing.16)+28px)] md:top-[calc(theme(spacing.20)+28px)] left-0 right-0 z-40 bg-accent-500 text-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex items-center">
        {/* Scrolling text */}
        <div className="flex-1 overflow-hidden py-2">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 hover:[animation-play-state:paused]">
            {[...announcements, ...announcements].map((text, i) => (
              <span key={i} className="inline-flex items-center gap-2 text-sm font-medium">
                <span className="w-1.5 h-1.5 bg-black/60 rounded-full shrink-0" />
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* Dismiss button */}
        <button
          onClick={() => setDismissed(true)}
          className="shrink-0 ml-3 p-1 rounded hover:bg-white/20 transition-colors"
          aria-label="Dismiss announcements"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
