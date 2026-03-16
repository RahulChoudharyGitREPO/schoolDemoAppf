"use client";

import { useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";

const videos = [
  {
    title: "School Campus Tour",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    poster: "",
    description: "Take a virtual tour of our beautiful campus and modern facilities.",
    gradient: "from-primary-500 to-blue-700",
  },
  {
    title: "Annual Day Celebration 2024",
    src: "https://www.w3schools.com/html/movie.mp4",
    poster: "",
    description: "Highlights from our grand Annual Day celebrations and performances.",
    gradient: "from-accent-500 to-orange-600",
  },
  {
    title: "Student Life at MLZS",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    poster: "",
    description: "A day in the life of our students — academics, sports & activities.",
    gradient: "from-emerald-500 to-teal-600",
  },
];

function VideoCard({
  video,
}: {
  video: (typeof videos)[0];
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-slate-100">
      <div className="relative aspect-video bg-slate-900 overflow-hidden cursor-pointer" onClick={togglePlay}>
        <video
          ref={videoRef}
          src={video.src}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Play/Pause overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
            {isPlaying ? (
              <svg className="w-5 h-5 text-slate-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-slate-800 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-primary-500 text-base mb-1.5 group-hover:text-accent-600 transition-colors">
          {video.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          {video.description}
        </p>
      </div>
    </div>
  );
}

export default function VideoSection() {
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
            <ScrollReveal key={video.title} direction="up" delay={index * 150}>
              <VideoCard video={video} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
