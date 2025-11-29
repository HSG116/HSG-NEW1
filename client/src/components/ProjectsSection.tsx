import { useState, useMemo } from "react";
import { PROJECTS, CATEGORIES } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import type { Project } from "@/data/projects";
import { useTranslation } from "react-i18next";

export default function ProjectsSection() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.categoryKey === activeFilter);
  }, [activeFilter]);

  const getCategoryCount = (key: string) => {
    if (key === "all") return PROJECTS.length;
    return PROJECTS.filter((p) => p.categoryKey === key).length;
  };

  const handleScrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-card/30"
      data-testid="projects-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground opacity-0 animate-fade-in-up" style={{ animationFillMode: "forwards" }}>
              {t("projects.title")}
            </h2>
            <button
              onClick={handleScrollToAbout}
              className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-primary"
              data-testid="skip-section"
            >
              {t("projects.skip")}
              <i className="fas fa-arrow-left"></i>
            </button>
          </div>
          <div className="w-20 h-1 bg-gradient-to-l from-primary to-accent mx-auto mb-6" />
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg opacity-0 animate-fade-in-up" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            {t("projects.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveFilter(category.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category.key
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
              }`}
              data-testid={`filter-${category.key}`}
            >
              <i className={category.icon}></i>
              <span>{category.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeFilter === category.key
                  ? "bg-white/20"
                  : "bg-muted"
              }`}>
                {getCategoryCount(category.key)}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="opacity-0 animate-fade-in-up"
              style={{
                animationDelay: `${0.05 * (index % 6)}s`,
                animationFillMode: "forwards",
              }}
            >
              <ProjectCard
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <i className="fas fa-folder-open text-4xl text-muted-foreground mb-4"></i>
            <p className="text-muted-foreground">لا توجد مشاريع في هذه الفئة</p>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
