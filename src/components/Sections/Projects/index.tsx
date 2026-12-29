import { Language } from "../../../pages/Home";
import { myProjects } from "../../../data/MyProjects";
import { ProjectsCard } from "../../UI/ProjectsCard";
import { SplitWords } from "../../Effects/SplitWords";
import { HorizontalScroll } from "../../Effects/HorizontalScroll";
import { ProjectsContainer } from "./styles";

interface ProjectsProps { language: Language; }

export function Projects({ language }: ProjectsProps) {
  const featured = myProjects.filter((project) => project.featured);
  const archive = myProjects.filter((project) => !project.featured);

  const copy = language === "pt"
    ? {
        eyebrow: "Projetos selecionados",
        title: "Sistemas reais e o meu papel em cada um.",
        intro: "Trabalhos profissionais e de pesquisa. Sistemas internos não são exibidos. Quando mostro uma tela, ela é pública.",
        archive: "Outros estudos",
        archiveHint: "Projetos de estudo com foco em front-end. O código está no GitHub.",
        github: "Ver no GitHub",
        hint: "Role para o lado →",
      }
    : {
        eyebrow: "Selected work",
        title: "Real systems and my role in each one.",
        intro: "Professional and research work. Internal systems are not shown. When I show a screen, it is public.",
        archive: "Other studies",
        archiveHint: "Front-end study projects. The code is on GitHub.",
        github: "See on GitHub",
        hint: "Scroll sideways →",
      };

  return (
    <ProjectsContainer id="projects" className="section-shell">
      <div className="container">
        <header className="section-heading" data-reveal>
          <span className="section-eyebrow">{copy.eyebrow}</span>
          <SplitWords className="section-title" text={copy.title} accent={2} />
          <p className="section-intro">{copy.intro}</p>
          <p className="scroll-hint">{copy.hint}</p>
        </header>
      </div>

      <HorizontalScroll>
        {featured.map((project, index) => (
          <ProjectsCard key={project.id} myProjects={project} language={language} index={index} featured />
        ))}
      </HorizontalScroll>

      <div className="container">
        <div className="archive" data-reveal>
          <div className="archive-heading">
            <h3>{copy.archive}</h3>
            <span>{String(archive.length).padStart(2, "0")}</span>
          </div>
          <p className="archive-hint">{copy.archiveHint}</p>
          <ul className="archive-list">
            {archive.map((project) => (
              <li key={project.id}>
                <a href={project.link} target="_blank" rel="noreferrer">
                  <span className="archive-name">{project.translations[language].name}</span>
                  <span className="archive-tags">{project.tags.join(" · ")}</span>
                  <i className="bx bx-up-arrow-alt" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a className="archive-github" href="https://github.com/DJeanS03" target="_blank" rel="noreferrer">
            {copy.github} <i className="bx bxl-github" aria-hidden="true" />
          </a>
        </div>
      </div>
    </ProjectsContainer>
  );
}
