import { SERVICES } from "@/data/services";
import ServiceCard from "./ServiceCard";
import { useTranslation } from "react-i18next";

export default function ServicesSection() {
  const { t } = useTranslation();

  return (
    <section
      id="services"
      className="py-20 md:py-28 relative"
      data-testid="services-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 opacity-0 animate-fade-in-up" style={{ animationFillMode: "forwards" }}>
            <i className="fas fa-cogs ml-2 text-primary"></i>
            {t("services.title")}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-l from-primary to-accent mx-auto mb-6" />
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg opacity-0 animate-fade-in-up" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            {t("services.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
