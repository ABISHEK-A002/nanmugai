import { useState } from "react";
import { services } from "@/data/services";

const tabs = ["All Classes", "Pregnancy", "Birth Preparation", "Postpartum", "Parenting"];

const ClassesSection = () => {
  const [active, setActive] = useState("All Classes");

  const filtered = active === "All Classes" ? services : services.filter((s) => s.category === active);

  return (
    <section id="classes" className="py-24 gradient-primary relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-secondary font-medium text-sm tracking-widest uppercase mb-3">Browse</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Classes</h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === tab
                  ? "gradient-cta text-secondary-foreground shadow-soft"
                  : "bg-card text-muted-foreground hover:text-foreground border border-border/50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {filtered.map((service) => (
            <div
              key={service.title}
              className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover:shadow-soft transition-all duration-500 hover:-translate-y-1"
            >
              <span className="inline-block text-xs font-medium text-secondary bg-secondary/10 px-3 py-1 rounded-full mb-4">
                {service.category}
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
              <a href="#contact" className="text-secondary font-medium text-sm hover:underline underline-offset-4">
                Enroll Now →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassesSection;
