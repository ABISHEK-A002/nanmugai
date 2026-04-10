const CTASection = () => {
  const whatsappLink = `https://wa.me/919342093851?text=${encodeURIComponent("Hello! I'm interested in learning more about your services. Could you please provide more details?")}`;

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="gradient-cta rounded-2xl p-12 md:p-16 text-center relative overflow-hidden animate-scale-in">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(323_58%_82%_/_0.3),_transparent_50%)]" />
          <div className="relative z-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-secondary-foreground mb-4 animate-slide-in-down">
              Start Your Journey with Confidence
            </h2>
            <p className="text-secondary-foreground/80 max-w-lg mx-auto mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
              Whether you're expecting your first child or preparing for a new chapter, I'm here to guide you every step of the way.
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-400">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card text-foreground px-8 py-3 rounded-full font-medium hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-soft"
              >
                Book via WhatsApp
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-secondary-foreground/30 text-secondary-foreground px-8 py-3 rounded-full font-medium hover:bg-secondary-foreground/10 transition-all duration-300"
              >
                Contact Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
