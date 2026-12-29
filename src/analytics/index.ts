// Métricas com Umami (sem cookies, sem aviso de consentimento).
// Se o script for bloqueado ou estiver fora do domínio de produção, tudo aqui vira no-op.

type EventData = Record<string, string | number>;

declare global {
  interface Window {
    umami?: { track: (name: string, data?: EventData) => void };
  }
}

export function track(name: string, data?: EventData) {
  try {
    window.umami?.track(name, data);
  } catch {
    // métricas nunca devem quebrar a página
  }
}

const SECTIONS = ["about", "projects", "experience", "skills", "education", "contact"];
const DEPTHS = [25, 50, 75, 100];

function linkTarget(anchor: HTMLAnchorElement): string | null {
  const href = anchor.href || "";
  if (href.includes("linkedin.com")) return "linkedin";
  if (href.includes("github.com")) return "github";
  if (href.includes("wa.me")) return "whatsapp";
  if (anchor.hasAttribute("download")) return "download";
  return null;
}

export function startAnalytics() {
  // Cliques: cartões de projeto e links externos importantes.
  const onClick = (event: MouseEvent) => {
    const anchor = (event.target as Element | null)?.closest?.("a");
    if (!anchor) return;

    const card = anchor.closest("article.project-card");
    if (card && anchor.classList.contains("project-link")) {
      track("project_open", { project: card.querySelector("h3")?.textContent?.trim() || "?" });
      return;
    }

    const target = linkTarget(anchor as HTMLAnchorElement);
    if (target) {
      const section = anchor.closest("section, footer")?.id || (anchor.closest("footer") ? "footer" : "home");
      track("link_click", { target, section });
    }
  };
  document.addEventListener("click", onClick);

  // Seção vista = cruzou a faixa central da tela (funciona também para seções altas ou fixadas), uma vez por visita.
  const seen = new Set<string>();
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !seen.has(entry.target.id)) {
          seen.add(entry.target.id);
          track("section_view", { section: entry.target.id });
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );
  SECTIONS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  // Profundidade de rolagem, uma vez por marco.
  const reached = new Set<number>();
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const percent = (window.scrollY / max) * 100;
    DEPTHS.forEach((mark) => {
      if (percent >= mark - 1 && !reached.has(mark)) {
        reached.add(mark);
        track("scroll_depth", { percent: mark });
      }
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    document.removeEventListener("click", onClick);
    window.removeEventListener("scroll", onScroll);
    sectionObserver.disconnect();
  };
}
