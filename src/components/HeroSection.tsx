import heroImage from "@/assets/h.png";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center gradient-hero overflow-hidden pt-20">
      {/* Floating blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/15 rounded-full blur-3xl animate-blob animation-delay-4000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="animate-fade-in-up">
            <p className="text-secondary font-medium text-sm tracking-widest uppercase mb-4">
              Embrace Your Strength
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Hi, I'm <span className="text-secondary">Nivetha</span>
            </h1>
            <p className="text-lg text-muted-foreground font-medium mb-2">
              Certified Childbirth Educator · Doula · New Parent Educator
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 max-w-lg">
              I help parents feel prepared, empowered, and supported through every stage—from pregnancy to postpartum.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Pregnancy, birth, and early motherhood are powerful journeys — and you don't have to walk them alone. I'm here to support you with knowledge, care, and calm guidance.
            </p>
            <a
              href="#services"
              className="inline-block gradient-cta text-secondary-foreground px-8 py-3.5 rounded-full font-medium text-base hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-soft"
            >
              Explore Services
            </a>
          </div>

          {/* Image with enchanting animations */}
          <div className="flex justify-center animate-fade-in-up animation-delay-200">
            <div className="relative w-96 h-96 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem]">

              {/* Outer orbit ring (dashed, spinning) */}
              <div
                className="absolute top-1/2 left-1/2 w-[110%] h-[110%] rounded-full border-2 border-dashed border-primary/25 animate-ring-spin"
                style={{ transformOrigin: 'center center' }}
              />

              {/* Inner orbit ring (reverse spin) */}
              <div
                className="absolute top-1/2 left-1/2 w-[90%] h-[90%] rounded-full border border-dashed border-secondary/15 animate-ring-spin-reverse"
                style={{ transformOrigin: 'center center' }}
              />

              {/* Soft pulsing glow behind image */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/20 via-secondary/10 to-primary/15 blur-2xl animate-gentle-breathe" />

              {/* Orbiting particles */}
              {/* Particle 1 — Heart */}
              <div
                className="absolute top-1/2 left-1/2 animate-orbit"
                style={{ '--orbit-radius': '55%', '--orbit-duration': '10s' } as React.CSSProperties}
              >
                <span className="text-2xl drop-shadow-md">💜</span>
              </div>

              {/* Particle 2 — Star */}
              <div
                className="absolute top-1/2 left-1/2 animate-orbit animation-delay-2000"
                style={{ '--orbit-radius': '52%', '--orbit-duration': '14s' } as React.CSSProperties}
              >
                <span className="text-xl drop-shadow-md">⭐</span>
              </div>

              {/* Particle 3 — Sparkle */}
              <div
                className="absolute top-1/2 left-1/2 animate-orbit animation-delay-4000"
                style={{ '--orbit-radius': '58%', '--orbit-duration': '18s' } as React.CSSProperties}
              >
                <span className="text-lg drop-shadow-md">✨</span>
              </div>

              {/* Particle 4 — Pink Heart */}
              <div
                className="absolute top-1/2 left-1/2 animate-orbit animation-delay-1000"
                style={{ '--orbit-radius': '50%', '--orbit-duration': '22s' } as React.CSSProperties}
              >
                <span className="text-xl drop-shadow-md">💗</span>
              </div>

              {/* Sparkle bursts at fixed positions */}
              <div className="absolute top-4 right-8 animate-sparkle" style={{ '--sparkle-duration': '3s' } as React.CSSProperties}>
                <span className="text-primary text-2xl">✦</span>
              </div>
              <div className="absolute bottom-8 left-4 animate-sparkle animation-delay-1500" style={{ '--sparkle-duration': '4s' } as React.CSSProperties}>
                <span className="text-secondary text-xl">✦</span>
              </div>
              <div className="absolute top-1/3 -right-2 animate-sparkle animation-delay-2500" style={{ '--sparkle-duration': '3.5s' } as React.CSSProperties}>
                <span className="text-primary/70 text-lg">✧</span>
              </div>

              {/* Twinkling dots */}
              <div className="absolute top-2 left-1/4 w-2 h-2 rounded-full bg-primary/60 animate-twinkle" style={{ '--twinkle-duration': '2s' } as React.CSSProperties} />
              <div className="absolute bottom-12 right-12 w-1.5 h-1.5 rounded-full bg-secondary/50 animate-twinkle animation-delay-800" style={{ '--twinkle-duration': '2.5s' } as React.CSSProperties} />
              <div className="absolute top-1/2 -left-3 w-2 h-2 rounded-full bg-primary/40 animate-twinkle animation-delay-1500" style={{ '--twinkle-duration': '3s' } as React.CSSProperties} />
              <div className="absolute top-16 right-4 w-1 h-1 rounded-full bg-secondary/60 animate-twinkle animation-delay-600" style={{ '--twinkle-duration': '1.8s' } as React.CSSProperties} />
              <div className="absolute bottom-4 left-1/3 w-1.5 h-1.5 rounded-full bg-primary/50 animate-twinkle animation-delay-3000" style={{ '--twinkle-duration': '2.2s' } as React.CSSProperties} />

              {/* Floating small clouds/bubbles */}
              <div className="absolute -top-2 left-1/2 w-8 h-8 rounded-full bg-primary/10 blur-sm animate-drift" />
              <div className="absolute bottom-0 -right-4 w-6 h-6 rounded-full bg-secondary/10 blur-sm animate-drift animation-delay-2000" />

              {/* The hero image itself with gentle breathing animation */}
              <img
                src={heroImage}
                alt="Mother and child illustration"
                className="relative z-10 w-full h-full object-contain animate-gentle-breathe drop-shadow-xl transition-all duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
