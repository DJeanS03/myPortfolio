import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Logo from "../../../assets/Logo.svg";
import { LanguageButton } from "../../UI/LanguageButton";
import { Language } from "../../../pages/Home";
import { HeaderContainer } from "./styles";

interface Props {
  Catch: boolean;
  language: Language;
  onLanguageChange: (selectedLanguage: Language) => void;
}

export function Header({ Catch, language, onLanguageChange }: Props) {
  const items = language === "pt"
    ? [
        ["about", "Sobre", "bx-user"],
        ["projects", "Projetos", "bx-grid-alt"],
        ["experience", "Experiência", "bx-briefcase-alt-2"],
        ["skills", "Stack", "bx-code-alt"],
        ["contact", "Contato", "bx-message-square-dots"],
      ]
    : [
        ["about", "About", "bx-user"],
        ["projects", "Projects", "bx-grid-alt"],
        ["experience", "Experience", "bx-briefcase-alt-2"],
        ["skills", "Stack", "bx-code-alt"],
        ["contact", "Contact", "bx-message-square-dots"],
      ];

  const [active, setActive] = useState<string>("");
  const listRef = useRef<HTMLUListElement>(null);
  const ids = items.map(([id]) => id).join(",");

  // Scroll-spy: a seção que cruza a faixa central da tela vira a ativa.
  useEffect(() => {
    const sections = ids.split(",").map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    const onScroll = () => { if (window.scrollY < 80) setActive(""); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [ids]);

  // Posição do indicador deslizante (só via CSS variables + transform).
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const place = () => {
      const current = list.querySelector<HTMLElement>('a[aria-current="true"]')?.parentElement;
      if (!current) { list.style.setProperty("--ind-o", "0"); return; }
      list.style.setProperty("--ind-x", `${current.offsetLeft}px`);
      list.style.setProperty("--ind-w", `${current.offsetWidth}px`);
      list.style.setProperty("--ind-o", "1");
    };
    place();
    const resizeObserver = new ResizeObserver(place);
    resizeObserver.observe(list);
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => { resizeObserver.disconnect(); window.removeEventListener("resize", place); };
  }, [active, language]);

  return (
    <HeaderContainer className={Catch ? "is-scrolled" : ""}>
      <nav className="container nav" aria-label="Main navigation">
        <a href="#home" className="brand" aria-label="Jean Victor - Home">
          <img src={Logo} alt="" width={30} height={30} />
          <span>Jean Victor</span>
        </a>

        <ul className="nav-list" ref={listRef}>
          <li className="nav-indicator" aria-hidden="true" />
          {items.map(([id, label, icon]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined}>
                <i className={`bx ${icon}`} aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <LanguageButton language={language} onLanguageChange={onLanguageChange} />
      </nav>
    </HeaderContainer>
  );
}
