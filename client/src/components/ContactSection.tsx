import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

export default function ContactSection() {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toLocaleString("ar-SA"),
        }),
      });

      const data = await response.json();
      if (response.ok) {
        toast({
          title: t("contact.success_title"),
          description: t("contact.success_desc"),
          duration: 5000,
        });
        setFormData({ name: "", phone: "", message: "" });
      } else {
        throw new Error(data.error || t("contact.error_desc"));
      }
    } catch (error) {
      console.error("Contact error:", error);
      toast({
        title: t("contact.error_title"),
        description: t("contact.error_desc"),
        variant: "destructive",
        duration: 4000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const contactItems = [
    {
      icon: "fab fa-tiktok",
      label: "TikTok",
      href: "https://tiktok.com/@hsg-new",
      gradient: "from-[#00f2ea] to-[#ff0050]",
    },
    {
      icon: "fab fa-youtube",
      label: "YouTube",
      href: "https://youtube.com/@hsgmohammed",
      gradient: "from-[#FF0000] to-[#FF5050]",
    },
    {
      icon: "fab fa-whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/972592311460",
      gradient: "from-[#25D366] to-[#128C7E]",
    },
    {
      icon: "fas fa-envelope",
      label: "Email",
      href: "mailto:hsg.mohammed1@gmail.com",
      gradient: "from-[#EA4335] to-[#FBBC05]",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent relative overflow-hidden"
      data-testid="contact-section"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center justify-center gap-3 px-6 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full">
              <i className="fas fa-envelope text-blue-500"></i>
              <span className="text-blue-500 font-medium">{t("contact.badge")}</span>
            </div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4 opacity-0 animate-fade-in-up" style={{ animationFillMode: "forwards" }}>
            {t("contact.heading")}
          </h2>
          <p className="text-xl text-muted-foreground mt-4 mb-8 max-w-2xl mx-auto">{t("contact.subtitle")}</p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-blue-900/5 via-card/60 to-card/40 backdrop-blur-xl border-2 border-blue-500/30 rounded-3xl p-10 md:p-16 mb-12 opacity-0 animate-fade-in-up shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-500"
            style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
            data-testid="contact-form"
          >
            <div className="space-y-8">
              <div className="group">
                <label className="block text-foreground font-bold mb-3 text-base flex items-center gap-2">
                  <i className="fas fa-user text-blue-500"></i>
                  {t("contact.name_label")}
                </label>
                <input
                  type="text"
                  placeholder={t("contact.name_placeholder")}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-6 py-4 bg-background/60 border-2 border-blue-500/20 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all group-focus-within:border-blue-500/60 group-focus-within:bg-background/80"
                  data-testid="input-name"
                />
              </div>
              
              <div className="group">
                <label className="block text-foreground font-bold mb-3 text-base flex items-center gap-2">
                  <i className="fas fa-phone text-blue-500"></i>
                  {t("contact.phone_label")}
                </label>
                <input
                  type="tel"
                  placeholder={t("contact.phone_placeholder")}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full px-6 py-4 bg-background/60 border-2 border-blue-500/20 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all group-focus-within:border-blue-500/60 group-focus-within:bg-background/80"
                  data-testid="input-phone"
                />
              </div>
              
              <div className="group">
                <label className="block text-foreground font-bold mb-3 text-base flex items-center gap-2">
                  <i className="fas fa-message text-blue-500"></i>
                  {t("contact.message_label")}
                </label>
                <textarea
                  placeholder={t("contact.message_placeholder")}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full px-6 py-4 bg-background/60 border-2 border-blue-500/20 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none group-focus-within:border-blue-500/60 group-focus-within:bg-background/80"
                  data-testid="input-message"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white rounded-xl font-bold text-lg transition-all hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:shadow-none flex items-center justify-center gap-3 mt-8 relative overflow-hidden group"
                data-testid="button-submit"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <i className={`fas ${isLoading ? "fa-spinner fa-spin" : "fa-paper-plane"} relative z-10`}></i>
                <span className="relative z-10">{isLoading ? t("contact.sending") : t("contact.send")}</span>
              </button>
            </div>
          </form>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {contactItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-5 bg-card/50 backdrop-blur-xl border border-border rounded-xl transition-all hover:-translate-y-1 hover:shadow-lg opacity-0 animate-fade-in-up group"
                style={{ animationDelay: `${0.2 + index * 0.1}s`, animationFillMode: "forwards" }}
                data-testid={`contact-${item.label.toLowerCase()}`}
              >
                <i className={`${item.icon} text-2xl text-foreground group-hover:bg-gradient-to-l group-hover:${item.gradient} group-hover:bg-clip-text group-hover:text-transparent transition-all`}></i>
                <span className="text-foreground font-medium">{item.label}</span>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
