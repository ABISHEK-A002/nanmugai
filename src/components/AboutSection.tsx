import nivethaImg from "@/assets/nivetha.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 animate-rotate-slow" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <p className="text-secondary font-medium text-sm tracking-widest uppercase mb-3">Get to Know</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">About Nivetha</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="flex justify-center animate-slide-in-left">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/30 rounded-full blur-2xl" />
              <img
                src={nivethaImg}
                alt="Nivetha - Childbirth Educator"
                className="relative w-72 h-72 md:w-80 md:h-80 rounded-full object-cover shadow-card border-4 border-primary/30 hover:shadow-soft transition-all duration-500"
              />
            </div>
          </div>

          {/* Text */}
          <div className="space-y-6 animate-slide-in-right">
            <p className="text-muted-foreground leading-relaxed">
              Hi, I'm Nivetha — an internationally certified childbirth educator passionate about helping families approach birth with knowledge, confidence, and calm. I've supported hundreds of families through classes, workshops, and private coaching, offering evidence-based guidance and emotional support.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Inspired by my own birth experience, I'm here to empower you with the tools and information you need for a positive, informed journey. Feel free to explore my offerings or reach out with any questions — I'd be honored to support you.
            </p>
          </div>
        </div>

        {/* Platform card */}
        <div className="mt-20 max-w-3xl mx-auto animate-scale-in">
          <div className="bg-card rounded-xl p-8 md:p-10 shadow-card border border-border/50 hover:shadow-soft transition-all duration-500">
            <h3 className="font-heading text-2xl font-semibold text-foreground mb-4 text-center">Our Platform</h3>
            <p className="text-muted-foreground leading-relaxed text-center">
              Our platform is dedicated to empowering expectant mothers with evidence-based knowledge and a supportive community. Through interactive webinars, we provide comprehensive guidance on every stage of pregnancy, from prenatal care to postpartum recovery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
