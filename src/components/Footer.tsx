import logo from "@/assets/nanmugai-logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground py-12 sm:py-16 lg:py-20 animate-slide-in-up">
      <div className="container mx-auto px-4">
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mb-8 sm:mb-10 lg:mb-12">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Nanmugai" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover flex-shrink-0" />
              <span className="font-heading text-lg sm:text-xl font-semibold text-background">Nanmugai</span>
            </div>
            <p className="text-background/60 text-xs sm:text-sm leading-relaxed max-w-xs">
              Empowering parents with knowledge, confidence, and calm guidance through pregnancy, birth, and beyond.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-start">
            <h4 className="font-heading text-base sm:text-lg font-semibold text-background mb-3 sm:mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2 w-full">
              {["Home", "About", "Services", "Testimonials"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-background/60 text-xs sm:text-sm hover:text-primary transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-start sm:col-span-2 lg:col-span-1">
            <h4 className="font-heading text-base sm:text-lg font-semibold text-background mb-3 sm:mb-4">Get in Touch</h4>
            <div className="space-y-2 text-background/60 text-xs sm:text-sm mb-4">
              <p>📧 hello@nanmugai.com</p>
              <p>📱 +91 9342093851</p>
              <p>📍 Chennai, India</p>
            </div>
            <div className="flex gap-3 sm:gap-4 flex-wrap">
              {["Instagram", "Facebook", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-background/40 text-xs hover:text-primary transition-colors duration-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/10 pt-6 sm:pt-8 text-center">
          <p className="text-background/40 text-xs sm:text-sm">
            © {new Date().getFullYear()} Nanmugai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
