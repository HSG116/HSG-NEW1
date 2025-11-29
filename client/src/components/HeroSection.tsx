import logoDark from "@assets/880o868973_1764355143132.png";
import { useTranslation } from "react-i18next";

export default function HeroSection() {
  const { t } = useTranslation();

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-16 relative overflow-hidden"
      data-testid="hero-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-right space-y-6">
            <p
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
            >
              {t("hero.subtitle")}
              <br className="hidden md:block" />
              {t("hero.description1")}
              <br className="hidden md:block" />
              {t("hero.description2")}
            </p>
            
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
            >
              <button
                onClick={() => handleScrollTo("#projects")}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30"
                data-testid="cta-services"
              >
                <i className="fas fa-laptop-code"></i>
                <span>{t("hero.cta_projects")}</span>
              </button>
              
              <button
                onClick={() => handleScrollTo("#contact")}
                className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold transition-all duration-300 hover:scale-105 border border-border"
                data-testid="cta-contact"
              >
                <i className="fas fa-paper-plane"></i>
                <span>{t("hero.cta_contact")}</span>
              </button>
            </div>
          </div>

          <div
            className="flex-1 flex items-center justify-center opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-blue-800/20 to-blue-900/20 blur-3xl scale-110 rounded-3xl" />
              
              <h2 className="relative text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none">
                <span className="bg-gradient-to-b from-blue-400 via-blue-600 to-blue-900 bg-clip-text text-transparent drop-shadow-2xl">
                  HSG
                </span>
              </h2>
              
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-800/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={() => handleScrollTo("#services")}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          data-testid="scroll-down"
        >
          <i className="fas fa-chevron-down"></i>
        </button>
      </div>
    </section>
  );
}
