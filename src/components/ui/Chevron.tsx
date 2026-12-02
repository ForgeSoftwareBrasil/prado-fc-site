// As duas divisas em V do escudo. Sempre decorativas e desenhadas como formas
// preenchidas dentro do próprio viewBox, para as pontas nunca serem cortadas.

/** Divisa pequena turquesa, usada nos rótulos de seção. */
export function ChevronMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 20" className={`h-3.5 w-4 shrink-0 text-turquesa ${className}`} fill="currentColor">
      <path d="M0 8.5 12 0l12 8.5v4.2L12 4.2 0 12.7Z" />
      <path d="M0 15.3 12 6.8l12 8.5V20l-12-8.5L0 20Z" />
    </svg>
  );
}

/** Seta de link, preenchida no mesmo peso da ChevronMark. Aponta para a direita; `esquerda` vira. */
export function Seta({ esquerda, className = "" }: { esquerda?: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 12" fill="currentColor" className={`inline-block h-[0.7em] w-[0.95em] shrink-0 align-[-0.02em] ${esquerda ? "rotate-180" : ""} ${className}`}>
      <path d="M0 4.6h11.2L7.6 1.5 9.2 0 16 6l-6.8 6-1.6-1.5 3.6-3.1H0Z" />
    </svg>
  );
}

/**
 * Recorte em divisas da borda de baixo de uma foto ("pose").
 * O pai precisa ser `relative`; a foto acima deve usar `clip-path: var(--recorte-divisa)`.
 */
export const RECORTE_DIVISA = "polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - var(--altura-divisa)), 0 100%)";

/**
 * Segunda divisa: faixa roxa paralela ao recorte, 8 px abaixo dele.
 * Espessura = 0,28 × --altura-divisa, então a caixa tem 1,28 × a altura e as bordas ficam paralelas.
 */
export function DivisaFaixa({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-[calc(-8px-var(--altura-divisa)*0.28)] h-[calc(var(--altura-divisa)*1.28)] w-full ${className}`}
    >
      <path d="M0 78 50 0l50 78v22L50 22 0 100Z" fill="var(--color-roxo)" />
    </svg>
  );
}
