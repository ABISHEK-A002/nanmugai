import { useState } from "react";
import ServiceModal from "./ServiceModal";

export interface ServiceData {
  title: string;
  description: string;
  icon: string;
  details: {
    whoFor: string;
    whatYouLearn: string[];
    benefits: string[];
    format: string;
  };
  category: string;
}

const ServiceCard = ({ service }: { service: ServiceData }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="group bg-card rounded-xl p-6 md:p-8 shadow-card border border-border/50 hover:shadow-soft transition-all duration-500 hover:-translate-y-1 cursor-pointer">
        <div className="w-14 h-14 rounded-xl bg-primary/30 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300">
          {service.icon}
        </div>
        <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{service.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.description}</p>
        <button
          onClick={() => setOpen(true)}
          className="text-secondary font-medium text-sm hover:underline underline-offset-4 transition-all"
        >
          Learn More →
        </button>
      </div>
      <ServiceModal service={service} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default ServiceCard;
