"use client";

import { Children, useEffect, useRef, useState } from "react";
import { Seta } from "@/components/ui/Chevron";

/** Faixa horizontal de cards de jogo; abre com o card em destaque (próximo jogo) no centro. */
export function FaixaJogos({ children, rotulo }: { children: React.ReactNode; rotulo: string }) {
  const lista = useRef<HTMLUListElement>(null);
  const [limites, setLimites] = useState({ inicio: true, fim: true });

  useEffect(() => {
    const ul = lista.current;
    if (!ul) return;
    const alvo = ul.querySelector<HTMLElement>("[data-destaque]")?.closest("li");
    if (alvo) ul.scrollLeft = alvo.offsetLeft - ul.offsetLeft - (ul.clientWidth - alvo.clientWidth) / 2;
    // As setas só ficam ativas para o lado em que ainda há jogos
    const medir = () => setLimites({ inicio: ul.scrollLeft <= 1, fim: ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 1 });
    medir();
    ul.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir);
    return () => {
      ul.removeEventListener("scroll", medir);
      window.removeEventListener("resize", medir);
    };
  }, []);

  const mover = (dir: 1 | -1) => {
    const ul = lista.current;
    if (!ul) return;
    const passo = ul.querySelector("li")?.clientWidth ?? 300;
    ul.scrollBy({ left: dir * (passo + 12), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const seta = "flex size-11 items-center justify-center border border-fio text-branco transition-colors hover:border-turquesa hover:text-turquesa disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="flex flex-col gap-4">
      <ul
        ref={lista}
        aria-label={rotulo}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0"
      >
        {Children.map(children, (c) => (
          <li className="w-[84%] max-w-[380px] shrink-0 snap-center sm:w-[380px]">{c}</li>
        ))}
      </ul>
      {!(limites.inicio && limites.fim) && (
        <div className="hidden justify-end gap-2 md:flex">
          <button type="button" onClick={() => mover(-1)} disabled={limites.inicio} className={seta}>
            <span className="sr-only">Jogos anteriores</span>
            <Seta esquerda />
          </button>
          <button type="button" onClick={() => mover(1)} disabled={limites.fim} className={seta}>
            <span className="sr-only">Próximos jogos</span>
            <Seta />
          </button>
        </div>
      )}
    </div>
  );
}
