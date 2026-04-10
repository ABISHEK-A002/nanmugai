import logo from "@/assets/nanmugai-logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Nanmugai" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-heading text-xl font-semibold text-background">Nanmugai</span>
            </div>
            <p className="text-background/60 text-sm leading-relaxed">
              Empowering parents with knowledge, confidence, and calm guidance through pregnancy, birth, and beyond.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-background mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Home", "About", "Services", "Classes", "Testimonials"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-background/60 text-sm hover:text-primary transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-background mb-4">Get in Touch</h4>
            <div className="space-y-2 text-background/60 text-sm">
              <p>📧 hello@nanmugai.com</p>
              <p>📱 +91 98765 43210</p>
              <p>📍 Chennai, India</p>
            </div>
            <div className="flex gap-4 mt-4">
              {["Instagram", "Facebook", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-background/40 text-xs hover:text-primary transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 text-center">
          <p className="text-background/40 text-sm">
            © {new Date().getFullYear()} Nanmugai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
