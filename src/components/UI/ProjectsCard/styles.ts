import styled from "styled-components";

export const ProjectsCardContainer = styled.div<{ $featured: boolean }>`
  display: flex;

  .project-card {
    flex: 1 1 auto;
    min-width: 0;
    position: relative;
    display: grid;
    grid-template-columns: ${({ $featured }) => ($featured ? "minmax(0, 1.05fr) minmax(320px, .95fr)" : "1fr")};
    min-height: ${({ $featured }) => ($featured ? "430px" : "100%")};
    overflow: hidden;
    border: 1px solid rgba(255,255,255,.075);
    border-radius: 1.4rem;
    background: ${({ theme }) => theme.colors.containerColor};
    transition: transform .4s cubic-bezier(.2,.75,.2,1), border-color .35s ease;
  }

  .project-card:hover {
    transform: translateY(-5px);
    border-color: rgba(4,138,191,.4);
  }

  .project-visual {
    position: relative;
    overflow: hidden;
    min-height: ${({ $featured }) => ($featured ? "390px" : "220px")};
    background: linear-gradient(145deg, rgba(4,138,191,.18), rgba(255,255,255,.025));
  }

  .project-visual img {
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
    object-fit: cover;
    transition: transform .7s cubic-bezier(.2,.75,.2,1), filter .5s ease;
  }

  .project-card:hover .project-visual img { transform: scale(1.035); filter: saturate(1.06); }

  /* No desktop a área é quase quadrada: ancora a captura à esquerda para preservar o título da página. */
  .project-visual.has-device img:not(.shot-mobile) { object-position: left top; }

  /* Composição desktop + celular: o celular fica sobreposto no canto inferior direito. */
  .project-visual img.shot-mobile {
    inset: auto;
    right: 1rem;
    bottom: 1rem;
    width: auto;
    height: 64%;
    aspect-ratio: 390 / 844;
    object-position: top center;
    border-radius: 1rem;
    border: 3px solid rgba(12,12,14,.92);
    box-shadow: 0 18px 40px rgba(0,0,0,.45);
    z-index: 1;
  }
  .project-card:hover .project-visual img.shot-mobile { transform: translateY(-4px); filter: none; }

  .visual-note {
    position: absolute;
    left: 1rem;
    bottom: 1rem;
    z-index: 2;
    max-width: 52%;
    padding: .4rem .6rem;
    border-radius: .6rem;
    border: 1px solid rgba(255,255,255,.11);
    background: rgba(12,12,14,.78);
    backdrop-filter: blur(14px);
    color: rgba(255,255,255,.88);
    font-size: .68rem;
    line-height: 1.35;
  }

  .project-status {
    position: absolute;
    left: 1rem;
    top: 1rem;
    z-index: 2;
    padding: .48rem .7rem;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,.11);
    background: rgba(12,12,14,.72);
    backdrop-filter: blur(14px);
    color: white;
    font-size: .68rem;
  }

  .abstract-visual {
    container-type: inline-size;
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 2rem;
    background:
      radial-gradient(circle at 80% 20%, rgba(5,163,212,.25), transparent 38%),
      linear-gradient(135deg, #111419, #0d0d0f);
  }

  .abstract-name {
    margin-top: 2.2rem;
    color: transparent;
    -webkit-text-stroke: 1.2px rgba(242,242,242,.32);
    font-family: "Syne", "Poppins", sans-serif;
    /* Tamanho relativo à largura do cartão, para o nome nunca quebrar no meio. */
    font-size: min(10.5cqi, 5.2rem);
    font-weight: 800;
    line-height: .95;
    letter-spacing: -.03em;
    white-space: nowrap;
  }

  .abstract-facts { display: grid; gap: 0; }
  .abstract-facts li {
    display: flex;
    align-items: center;
    gap: .7rem;
    padding: .7rem 0;
    border-top: 1px solid rgba(255,255,255,.09);
    color: ${({ theme }) => theme.colors.titleColor};
    font-size: .95rem;
  }
  .abstract-facts li::before {
    content: "";
    flex: 0 0 .45rem;
    height: .45rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primaryColorLighter};
  }

  .project-content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.35rem;
    padding: ${({ $featured }) => ($featured ? "clamp(min(1.6rem, 6vw), 4vw, 3.2rem)" : "min(1.4rem, 5vw)")};
  }

  .project-eyebrow {
    color: ${({ theme }) => theme.colors.primaryColorLighter};
    font-size: .7rem;
    text-transform: uppercase;
    letter-spacing: .13em;
    margin-bottom: .65rem;
  }

  h3 {
    font-size: ${({ $featured }) => ($featured ? "clamp(1.7rem, 3vw, 3rem)" : "1.25rem")};
    letter-spacing: -.035em;
  }

  .project-description { color: ${({ theme }) => theme.colors.textLighter}; font-size: .92rem; }
  .project-meta { display: grid; gap: .9rem; color: ${({ theme }) => theme.colors.textLighter}; font-size: .78rem; }

  .project-tags { display: flex; flex-wrap: wrap; gap: .45rem; }
  .project-tags span {
    padding: .35rem .55rem;
    border-radius: .45rem;
    background: rgba(255,255,255,.04);
    border: 1px solid rgba(255,255,255,.055);
  }

  .project-link {
    width: fit-content;
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    color: ${({ theme }) => theme.colors.titleColor};
    font-weight: 600;
    font-size: .9rem;
  }

  .project-link i { font-size: 1.15rem; transform: rotate(45deg); transition: transform .25s ease; }
  .project-link:hover i { transform: rotate(45deg) translateY(-3px); }

  /* Link esticado: o cartão inteiro abre o projeto, mas o texto "Abrir projeto" continua sendo o link acessível. */
  .project-link::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 3;
    border-radius: 1.4rem;
  }
  .project-link:focus-visible { outline: none; }
  .project-link:focus-visible::after { outline: 2px solid ${({ theme }) => theme.colors.primaryColorLighter}; outline-offset: -3px; }

  @media (max-width: 860px) {
    .project-card { grid-template-columns: minmax(0, 1fr); }
    /* Opção A: a área da imagem segue a proporção da captura, sem cortar as laterais. */
    .project-visual { min-height: 0; aspect-ratio: ${({ $featured }) => ($featured ? "16 / 10" : "16 / 9")}; }
    .project-visual img { object-position: left top; }
    .project-visual img.shot-mobile { object-position: top center; height: 66%; }
    .visual-note { font-size: .62rem; max-width: 50%; }
  }
`;
