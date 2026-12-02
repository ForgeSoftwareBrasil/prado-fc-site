"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Número que conta de 0 até o valor quando entra na tela.
 * Aceita texto como "58%", "+11" ou "10 × 1": só o primeiro inteiro anima.
 * O HTML do servidor já traz o valor final (sem JS ou com "reduzir movimento", nada muda).
 */
export function Contador({ valor }: { valor: string }) {
  const m = /^([+-]?)(\d+)(.*)$/.exec(valor);
  const alvo = m ? Number(m[2]) : 0;
  const [atual, setAtual] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el || alvo === 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAtual(0);
    let raf = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const inicio = performance.now();
        const passo = (t: number) => {
          const p = Math.min(1, (t - inicio) / 900);
          setAtual(Math.round(alvo * (1 - Math.pow(1 - p, 4))));
          if (p < 1) raf = requestAnimationFrame(passo);
        };
        raf = requestAnimationFrame(passo);
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor]);

  if (!m) return <>{valor}</>;
  return (
    <span ref={ref}>
      {m[1]}
      {atual ?? alvo}
      {m[3]}
    </span>
  );
}
