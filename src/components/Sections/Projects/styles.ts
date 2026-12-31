import styled from "styled-components";

export const ProjectsContainer = styled.section`
  .section-heading { margin-bottom: 0; }

  .scroll-hint {
    margin-top: 1.4rem;
    color: ${({ theme }) => theme.colors.textLighter};
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: .72rem;
    letter-spacing: .14em;
    text-transform: uppercase;
  }

  @media (max-width: 900px) {
    .section-heading { margin-bottom: 2.2rem; }
    .scroll-hint { display: none; }
  }

  .archive {
    margin-top: clamp(4rem, 8vw, 7rem);
    padding-top: 2rem;
    border-top: 1px solid rgba(255,255,255,.08);
  }

  .archive-heading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .archive-heading h3 { font-size: clamp(1.4rem, 3vw, 2rem); }
  .archive-heading span { color: ${({ theme }) => theme.colors.textLighter}; font-size: .78rem; }

  .archive-hint { color: ${({ theme }) => theme.colors.textLighter}; font-size: .9rem; margin-bottom: 1rem; }

  .archive-list { display: grid; grid-template-columns: minmax(0, 1fr); gap: .5rem; }
  .archive-list a {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
    min-height: 44px;
    padding: .8rem 1rem;
    border: 1px solid rgba(255,255,255,.075);
    border-radius: .9rem;
    background: ${({ theme }) => theme.colors.containerColor};
    transition: border-color .3s ease, transform .3s ease;
  }
  .archive-list a:hover { border-color: rgba(4,138,191,.4); transform: translateX(4px); }
  .archive-name { color: ${({ theme }) => theme.colors.titleColor}; font-weight: 600; }
  .archive-tags { margin-left: auto; color: ${({ theme }) => theme.colors.textLighter}; font-size: .78rem; }
  .archive-list i { font-size: 1.15rem; transform: rotate(45deg); }

  .archive-github {
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    min-height: 44px;
    margin-top: 1rem;
    color: ${({ theme }) => theme.colors.titleColor};
    font-weight: 600;
    font-size: .9rem;
  }
  .archive-github i { font-size: 1.2rem; }

  @media (prefers-reduced-motion: reduce) {
    .archive-list a { transition: none; }
    .archive-list a:hover { transform: none; }
  }
`;
