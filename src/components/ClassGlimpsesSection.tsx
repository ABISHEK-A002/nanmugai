import { useRef, useState, useEffect, useCallback } from "react";

// ── Video data ──────────────────────────────────────────────────────────
import clip1 from "@/assets/IMG_5930_opt.mp4";
import clip2 from "@/assets/VID_20251115_110901980 2_opt.mp4";
import clip3 from "@/assets/IMG_4015 2_opt.mp4";

interface VideoEntry {
  src: string;
  title: string;
  description: string;
}

const videos: VideoEntry[] = [
  {
    src: clip1,
    title: "Live Class Session",
    description: "A glimpse into our interactive childbirth education class.",
  },
  {
    src: clip2,
    title: "Workshop Highlights",
    description: "Hands-on techniques and guided exercises for expectant parents.",
  },
  {
    src: clip3,
    title: "Birth Preparation Demo",
    description: "Breathing and relaxation techniques demonstrated live.",
  },
];

// ── Lazy Video Card ─────────────────────────────────────────────────────
const VideoCard = ({
  video,
  index,
}: {
  video: VideoEntry;
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer — only set `isVisible` once (lazy load trigger)
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // stop observing after first trigger
        }
      },
      { rootMargin: "200px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      style={{ animationDelay: `${index * 0.15}s` }}
      className="animate-slide-in-up group min-w-[280px] w-full max-w-[320px] shrink-0 snap-center"
    >
      <div className="relative rounded-2xl overflow-hidden border border-border/50 bg-card shadow-card hover:shadow-soft transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
        {/* ── Video area ────────────────────────────────────── */}
        <div className="relative aspect-[9/16] bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
          {isVisible ? (
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              preload="auto"
              autoPlay
              loop
              muted
              playsInline
              controlsList="nodownload"
            >
              <source src={video.src} type="video/mp4" />
            </video>
          ) : (
            /* Skeleton placeholder while off-screen */
            <div className="w-full h-full animate-pulse bg-gradient-to-br from-primary/15 to-secondary/10" />
          )}
        </div>

        {/* ── Card body ─────────────────────────────────────── */}
        <div className="p-5 flex-1 flex flex-col justify-end bg-gradient-to-t from-card to-card/90">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-1.5">
            {video.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
            {video.description}
          </p>
        </div>
      </div>
    </div>
  );
};

// ── Section ─────────────────────────────────────────────────────────────
const ClassGlimpsesSection = () => {
  return (
    <section
      id="glimpses"
      className="py-24 gradient-primary relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-secondary/8 rounded-full blur-3xl animate-rotate-slow" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-primary/15 rounded-full blur-3xl animate-blob animation-delay-2000" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <div className="text-center mb-14 animate-fade-in-up">
          <p className="text-secondary font-medium text-sm tracking-widest uppercase mb-3">
            See It In Action
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Class Glimpses
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Watch short clips from our live sessions to get a feel for how we
            learn, connect, and grow together. Swipe to explore!
          </p>
        </div>

        {/* Video Horizontal Carousel */}
        <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0 flex justify-center">
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 pt-4 hide-scrollbar justify-start md:justify-center w-full max-w-fit">
            {videos.map((video, i) => (
              <VideoCard key={video.title} video={video} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClassGlimpsesSection;
