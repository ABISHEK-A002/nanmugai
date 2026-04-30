const contactLinks = [
  {
    label: "WhatsApp",
    value: "+91 70102 49949",
    href: `https://wa.me/917010249949?text=${encodeURIComponent("Hello! I'm interested in learning more about your services.")}`,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "nanmugai.nivetha@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=nanmugai.nivetha@gmail.com",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    value: "@nanmugai.nivetha",
    href: "https://www.instagram.com/nanmugai.nivetha?igsh=MTA2c2Y1eHdxdDhvbA%3D%3D&utm_source=qr",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    value: "@niviarjun7032",
    href: "https://www.youtube.com/@niviarjun7032",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
];

const CTASection = () => {
  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-secondary/8 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section heading */}
        <div className="text-center mb-14 animate-fade-in-up">
          <p className="text-secondary font-medium text-sm tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Whether you're preparing for your first child or looking for
            postpartum support — my inbox is always open. Let's connect.
          </p>
        </div>

        {/* Contact cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto mb-12 animate-fade-in-up animation-delay-200">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col items-center text-center p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-secondary/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-secondary mb-4 group-hover:bg-secondary/15 group-hover:scale-110 transition-all duration-300">
                  {link.icon}
                </div>

                {/* Label */}
                <h4 className="font-heading text-sm font-semibold text-foreground uppercase tracking-wider mb-1.5">
                  {link.label}
                </h4>

                {/* Value */}
                <p className="text-muted-foreground text-xs leading-relaxed group-hover:text-secondary transition-colors duration-300 break-all">
                  {link.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center animate-fade-in-up animation-delay-400">
          <a
            href={`https://wa.me/917010249949?text=${encodeURIComponent("Hello! I'm interested in learning more about your services.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-secondary text-secondary px-10 py-3.5 rounded-full font-medium text-base hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_hsl(259_49%_52%_/_0.25)]"
          >
            Say Hello →
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
