import ServiceCard from "./ServiceCard";
import { services } from "@/data/services";
import { getWhatsAppEnrollmentLink } from "@/lib/utils";

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-rotate-slow" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <p className="text-secondary font-medium text-sm tracking-widest uppercase mb-3">What I Offer</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Services</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div key={service.title} style={{ animationDelay: `${index * 0.1}s` }} className="animate-scale-in flex flex-col">
              <ServiceCard service={service} />
              <a
                href={getWhatsAppEnrollmentLink(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-center gradient-cta text-secondary-foreground px-6 py-2.5 rounded-full font-medium text-sm hover:opacity-90 transition-all duration-300 hover:scale-105"
              >
                Enroll Now →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
