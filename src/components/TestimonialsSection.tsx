const testimonials = [
  {
    quote: "The labor pain management workshop was incredibly useful. As first-time parents, we had many doubts, but I have cleared them all. The session gave us confidence about the birthing process and the partner's role.",
    name: "Mr. Vignesh",
  },
  {
    quote: "I'm so glad I attended Nivetha's class. It was informative and engaging, and I feel much more prepared for my journey. Thank you!",
    name: "Dr. M. Jeyalakshmi",
  },
  {
    quote: "Nivetha's calm and supportive approach made all the difference. She patiently answered all my questions and made me feel so comfortable. I truly appreciate her dedication.",
    name: "Mrs. Nandhana",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute top-10 right-10 w-72 h-72 bg-primary/15 rounded-full blur-3xl animate-rotate-slow" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <p className="text-secondary font-medium text-sm tracking-widest uppercase mb-3">Kind Words</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">What Parents Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={i}
              style={{ animationDelay: `${i * 0.15}s` }}
              className="bg-card rounded-xl p-8 shadow-card border border-border/50 hover:shadow-soft transition-all duration-500 hover:-translate-y-1 animate-slide-in-up"
            >
              <div className="text-primary text-4xl mb-4 font-heading">"</div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{t.quote}</p>
              <p className="font-heading font-semibold text-foreground">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
