import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { getWhatsAppEnrollmentLink } from "@/lib/utils";
import type { ServiceData } from "./ServiceCard";

interface Props {
  service: ServiceData;
  open: boolean;
  onClose: () => void;
}

const ServiceModal = ({ service, open, onClose }: Props) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg bg-card border-border/50 rounded-xl">
        <DialogHeader>
          <div className="w-14 h-14 rounded-xl bg-primary/30 flex items-center justify-center text-2xl mb-3">
            {service.icon}
          </div>
          <DialogTitle className="font-heading text-2xl text-foreground">{service.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-5 mt-2">
          <div>
            <h4 className="font-medium text-foreground mb-1">Who it's for</h4>
            <p className="text-muted-foreground text-sm">{service.details.whoFor}</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">What you'll learn</h4>
            <ul className="space-y-1.5">
              {service.details.whatYouLearn.map((item, i) => (
                <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="text-secondary mt-0.5">✦</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">Benefits</h4>
            <ul className="space-y-1.5">
              {service.details.benefits.map((item, i) => (
                <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="text-primary">♡</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-1">Session Format</h4>
            <p className="text-muted-foreground text-sm">{service.details.format}</p>
          </div>
          <a
            href={getWhatsAppEnrollmentLink(service.title)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-block gradient-cta text-secondary-foreground px-6 py-2.5 rounded-full font-medium text-sm hover:opacity-90 transition-all duration-300 hover:scale-105 mt-2"
          >
            Enroll Now on WhatsApp
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceModal;
