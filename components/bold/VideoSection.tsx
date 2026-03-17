"use client";

import { useRef, useState } from "react";
import ScrollReveal from "../ScrollReveal";

const videos = [
  { title: "School Campus Tour", src: "https://www.w3schools.com/html/mov_bbb.mp4", description: "Take a virtual tour of our beautiful campus and modern facilities." },
  { title: "Annual Day Celebration 2024", src: "https://www.w3schools.com/html/movie.mp4", description: "Highlights from our grand Annual Day celebrations and performances." },
  { title: "Student Life at MLZS", src: "https://www.w3schools.com/html/mov_bbb.mp4", description: "A day in the life of our students — academics, sports & activities." },
];

function VideoCard({ video, index }: { video: (typeof videos)[0]; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) { videoRef.current.play(); setIsPlaying(true); }
    else { videoRef.current.pause(); setIsPlaying(false); }
  };

  return (
    <div className={`group flex flex-col md:flex-row gap-6 items-center ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
      <div className="w-full md:w-1/2 relative aspect-video bg-slate-900 overflow-hidden cursor-pointer" onClick={togglePlay}>
        <video ref={videoRef} src={video.src} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="w-14 h-14 bg-[#d4a853] flex items-center justify-center">
            {isPlaying ? (
              <svg className="w-6 h-6 text-[#052e2b]" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" /></svg>
            ) : (
              <svg className="w-6 h-6 text-[#052e2b] ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            )}
          </div>
        </div>
      </div>
      <div className="w-full md:w-1/2">
        <span className="text-[#d4a853] text-xs font-medium tracking-[0.3em] uppercase">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="font-bold text-[#052e2b] text-xl mt-2 mb-3" style={{ fontFamily: "var(--font-display), sans-serif" }}>{video.title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{video.description}</p>
      </div>
    </div>
  );
}

export default function BoldVideoSection() {
  return (
    <section className="py-24 md:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#d4a853]" />
              Watch & Explore
              <span className="w-8 h-px bg-[#d4a853]" />
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#052e2b] mb-4" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              Life at Our School
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-12">
          {videos.map((video, index) => (
            <ScrollReveal key={video.title} direction="up" delay={index * 150}>
              <VideoCard video={video} index={index} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
