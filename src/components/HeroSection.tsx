import heroImage from "@/assets/hero-illustration.png";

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

          {/* Image */}
          <div className="flex justify-center animate-fade-in-up animation-delay-200">
            <div className="relative">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-primary/20 absolute -inset-4 blur-2xl animate-float" />
              <img
                src={heroImage}
                alt="Nurturing motherhood illustration"
                className="relative w-80 h-80 md:w-96 md:h-96 object-contain animate-float animation-delay-2000"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
