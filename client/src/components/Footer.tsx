import { useTranslation } from "react-i18next";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer
      className="py-10 bg-card/50 border-t border-border"
      data-testid="footer"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-foreground font-bold text-lg">HSG</span>
          <p className="text-muted-foreground text-sm">
            © {currentYear} HSG. {t("footer.copyright")} {t("footer.love")} ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
