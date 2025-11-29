import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/data/services";
import logoLight from "@assets/9709798_1764355143195.png";
import { useTranslation } from "react-i18next";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = document.querySelectorAll("section[id]");
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute("id") || "";
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLang;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-lg"
            : "bg-transparent"
        }`}
        data-testid="header"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <button
              onClick={toggleLanguage}
              className="group flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 hover:from-blue-500 hover:via-blue-400 hover:to-blue-600 text-white rounded-full font-semibold text-sm transition-all duration-500 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105 relative overflow-hidden"
              data-testid="language-toggle"
              title={i18n.language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <i className={`fas ${i18n.language === "ar" ? "fa-globe" : "fa-language"} relative z-10`}></i>
              <span className="relative z-10">{i18n.language === "ar" ? "English" : "العربية"}</span>
            </button>

            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeSection === link.href.slice(1)
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground/80 hover:text-foreground hover:bg-secondary"
                  }`}
                  data-testid={`nav-link-${link.href.slice(1)}`}
                >
                  <i className={link.icon}></i>
                  <span>{t(`nav.${link.key || link.href.slice(1)}`)}</span>
                </button>
              ))}
            </nav>

            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-secondary text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              <i className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"} text-lg`}></i>
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden pt-20"
          data-testid="mobile-menu"
        >
          <nav className="flex flex-col items-center gap-4 p-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl text-lg font-medium transition-all duration-300 w-full max-w-xs ${
                  activeSection === link.href.slice(1)
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/80 hover:text-foreground bg-secondary/50"
                }`}
                data-testid={`mobile-nav-link-${link.href.slice(1)}`}
              >
                <i className={link.icon}></i>
                <span>{t(`nav.${link.key || link.href.slice(1)}`)}</span>
              </button>
            ))}
          </nav>
        </div>
      )}

      <div
        className={`fixed inset-0 z-30 bg-black/50 md:hidden transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
