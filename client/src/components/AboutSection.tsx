import { useTranslation } from "react-i18next";

export default function AboutSection() {
  const { t, i18n } = useTranslation();

  const cvLinks = {
    ar: "https://drive.google.com/file/d/10L3xsCx2epacHSq54N24N5B7h5CdRg5w/view?usp=drivesdk",
    en: "https://drive.google.com/file/d/1ncj5bcuZ_fsSX_u8ljta27EPk-rkgqpE/view?usp=drivesdk",
  };

  const cvUrl = i18n.language === "ar" ? cvLinks.ar : cvLinks.en;

  return (
    <section
      id="about"
      className="py-20 md:py-28"
      data-testid="about-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 opacity-0 animate-fade-in-up" style={{ animationFillMode: "forwards" }}>
            HSG من أنا
          </h2>
          <div className="w-20 h-1 bg-gradient-to-l from-primary to-accent mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className="bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-6 md:p-10 shadow-xl opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
          >
            <h3 className="text-2xl font-bold text-primary mb-6 text-center">
              <span className="bg-gradient-to-l from-blue-500 to-blue-700 bg-clip-text text-transparent">
                HSG
              </span>
            </h3>

            <p className="text-foreground/90 text-lg leading-relaxed mb-8 text-center">
              {t("about.intro")}
            </p>

            <div className="bg-gradient-to-l from-primary/10 to-accent/5 border border-primary/20 rounded-xl p-6 mb-8">
              <h4 className="text-primary font-bold mb-4 text-center">{t("about.quick_experiences")}</h4>
              <ul className="space-y-3 text-foreground/90 text-lg">
                <li className="flex items-start gap-3 text-right">
                  <span className="text-primary font-bold">•</span>
                  <span>{t("about.exp1")}</span>
                </li>
                <li className="flex items-start gap-3 text-right">
                  <span className="text-primary font-bold">•</span>
                  <span>{t("about.exp2")}</span>
                </li>
                <li className="flex items-start gap-3 text-right">
                  <span className="text-primary font-bold">•</span>
                  <span>{t("about.exp3")}</span>
                </li>
                <li className="flex items-start gap-3 text-right">
                  <span className="text-primary font-bold">•</span>
                  <span>{t("about.exp4")}</span>
                </li>
                <li className="flex items-start gap-3 text-right">
                  <span className="text-primary font-bold">•</span>
                  <span>{t("about.exp5")}</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center gap-4 mb-8">
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105"
                data-testid="download-cv-current"
              >
                <i className="fas fa-external-link-alt"></i>
                <span>{t("about.download_cv")}</span>
              </a>
              <p className="text-sm text-muted-foreground text-center">
                {i18n.language === "ar" 
                  ? "متوفر أيضاً نسخة باللغة الإنجليزية - تحويل اللغة أعلى الصفحة"
                  : "Also available in Arabic - Change language at the top of the page"}
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-primary font-bold mb-4 text-lg">{t("about.technologies_title")}</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { name: "HTML", icon: "fab fa-html5" },
                    { name: "CSS", icon: "fab fa-css3" },
                    { name: "JavaScript", icon: "fab fa-js" },
                    { name: "React.js", icon: "fab fa-react" },
                    { name: "Node.js", icon: "fab fa-node" },
                    { name: "MongoDB", icon: "fas fa-database" },
                    { name: "Git", icon: "fab fa-git" },
                    { name: "GitHub", icon: "fab fa-github" },
                  ].map((tech) => (
                    <div
                      key={tech.name}
                      className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-blue-500/20 to-blue-700/20 border border-blue-500/30 rounded-xl hover:border-blue-500/60 transition-all hover:shadow-lg hover:shadow-blue-500/20 group"
                    >
                      <i className={`${tech.icon} text-xl text-blue-500 mb-2 group-hover:text-blue-400 transition-colors`}></i>
                      <span className="text-sm font-semibold text-foreground text-center">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
