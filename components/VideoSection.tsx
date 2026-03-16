"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const videos = [
  {
    title: "School Campus Tour",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    videoId: "dQw4w9WgXcQ",
    description: "Take a virtual tour of our beautiful campus and modern facilities.",
  },
  {
    title: "Annual Day Celebration 2024",
    thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg",
    videoId: "9bZkp7q19f0",
    description: "Highlights from our grand Annual Day celebrations and performances.",
  },
  {
    title: "Student Life at MLZS",
    thumbnail: "https://img.youtube.com/vi/kJQP7kiw5Fk/maxresdefault.jpg",
    videoId: "kJQP7kiw5Fk",
    description: "A day in the life of our students — academics, sports & activities.",
  },
];

export default function VideoSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
              Watch & Explore
            </span>
            <h2 className="section-heading mt-3">Life at Our School</h2>
            <p className="section-subheading">
              Get a glimpse of our vibrant campus, events, and student
              experiences through these videos.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {videos.map((video, index) => (
            <ScrollReveal key={video.videoId} direction="up" delay={index * 150}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-slate-100">
                {/* Video / Thumbnail */}
                <div className="relative aspect-video bg-slate-200 overflow-hidden">
                  {activeVideo === video.videoId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  ) : (
                    <button
                      onClick={() => setActiveVideo(video.videoId)}
                      className="w-full h-full relative"
                      aria-label={`Play ${video.title}`}
                    >
                      {/* Gradient placeholder as thumbnail background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700" />

                      {/* Play overlay */}
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
                          <svg
                            className="w-7 h-7 text-primary-500 ml-1"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>

                      {/* Duration badge */}
                      <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-medium px-2 py-0.5 rounded">
                        3:45
                      </span>
                    </button>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-bold text-primary-500 text-base mb-1.5 group-hover:text-accent-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
