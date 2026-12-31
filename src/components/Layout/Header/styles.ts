import styled from "styled-components";

export const HeaderContainer = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;

  /* O fundo/blur fica num pseudo-elemento: backdrop-filter no próprio header
     criaria um containing block e faria a barra inferior (position: fixed)
     ficar presa ao topo ao rolar. */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: rgba(16,16,18,.9);
    border-bottom: 1px solid rgba(255,255,255,.06);
    backdrop-filter: blur(10px);
    opacity: 0;
    transition: opacity .3s ease;
    pointer-events: none;
  }

  &.is-scrolled::before { opacity: 1; }

  .nav {
    min-height: 4.5rem;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 1.5rem;
  }

  .brand { display: inline-flex; align-items: center; gap: .65rem; color: white; font-size: .86rem; font-weight: 600; }
  .brand img { width: 1.8rem; height: 1.8rem; }

  .nav-list { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: clamp(.6rem, 2vw, 1.6rem); }
  .nav-list a {
    display: inline-flex;
    align-items: center;
    gap: .4rem;
    padding: .5rem;
    color: ${({ theme }) => theme.colors.textLighter};
    font-size: .76rem;
    transition: color .25s ease;
  }
  .nav-list a:hover { color: white; }
  .nav-list a[aria-current="true"] { color: white; }
  .nav-list a:focus-visible { outline: 2px solid ${({ theme }) => theme.colors.primaryColorLighter}; outline-offset: 2px; border-radius: 9999px; }
  .nav-list i { display: none; font-size: 1.2rem; }
  .nav-list { position: relative; }
  .nav-indicator { display: none; }

  @media (max-width: 760px) {
    .nav { min-height: 4.1rem; grid-template-columns: 1fr auto; transition: min-height .3s ease; }
    &.is-scrolled .nav { min-height: 3.2rem; }
    .brand img { transition: transform .3s ease; transform-origin: left center; }
    &.is-scrolled .brand img { transform: scale(.82); }
    .brand span { display: none; }
    .nav-list {
      position: fixed;
      left: 50%;
      bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
      transform: translateX(-50%);
      z-index: 200;
      width: min(92vw, 420px);
      justify-content: space-around;
      gap: .1rem;
      padding: .4rem;
      border-radius: 9999px;
      background: rgba(18,18,20,.84);
      border: 1px solid rgba(255,255,255,.1);
      backdrop-filter: blur(22px);
      box-shadow: 0 12px 36px rgba(0,0,0,.35);
    }
    .nav-list li:not(.nav-indicator) { position: relative; z-index: 1; flex: 1 1 0; min-width: 0; display: flex; }
    .nav-list a {
      flex: 1;
      min-width: 0;
      flex-direction: column;
      justify-content: center;
      gap: .12rem;
      min-height: 44px;
      padding: .35rem .2rem;
      /* Teto em vw: com fonte ampliada os rótulos se sobrepunham. */
      font-size: min(.6rem, 2.9vw);
      line-height: 1.1;
      text-align: center;
      border-radius: 9999px;
    }
    .nav-list i { display: block; transition: transform .3s cubic-bezier(.3,1.6,.5,1); }
    .nav-list a[aria-current="true"] i { transform: translateY(-1px) scale(1.2); color: ${({ theme }) => theme.colors.primaryColorLighter}; }
    .nav-list a:active i { transform: scale(.85); }
    .nav-list a span { transition: opacity .25s ease; opacity: .75; }
    .nav-list a[aria-current="true"] span { opacity: 1; }
    .nav-indicator {
      display: block;
      position: absolute;
      top: .4rem;
      bottom: .4rem;
      left: 0;
      width: var(--ind-w, 0);
      flex: none;
      border-radius: 9999px;
      background: rgba(4,138,191,.22);
      opacity: var(--ind-o, 0);
      transform: translateX(var(--ind-x, 0));
      transition: transform .35s cubic-bezier(.3,1.3,.5,1), width .35s ease, opacity .2s ease;
      z-index: 0;
      pointer-events: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nav, .brand img, .nav-list i, .nav-list a span, .nav-indicator { transition: none !important; }
    .nav-list a[aria-current="true"] i { transform: none; }
  }
`;
