import Image from "next/image";
import type { Resultado } from "@/lib/stats";

// TeamCrest e ResultBadge: as peças pequenas dos cards de jogo.

export function TeamCrest({ nome, escudoUrl, sigla, tamanho }: { nome: string; escudoUrl?: string | null; sigla?: string | null; tamanho: number }) {
  if (escudoUrl) {
    return <Image src={escudoUrl} alt={`Escudo do ${nome}`} width={tamanho} height={tamanho} className="object-contain" style={{ width: tamanho, height: tamanho }} />;
  }
  // Sem escudo: a sigla num escudo de papel roxo-claro
  return (
    <span role="img" aria-label={`Escudo do ${nome}`} className="relative inline-flex shrink-0 items-center justify-center" style={{ width: tamanho, height: tamanho }}>
      <svg aria-hidden viewBox="0 0 80 96" className="absolute inset-0 h-full w-full" fill="var(--color-roxo-claro)">
        <path d="M4 4h72v52c0 20-17 31-36 38C21 87 4 76 4 56Z" />
      </svg>
      <span className="titulo relative -mt-[8%] text-noite" style={{ fontSize: tamanho * 0.28 }}>
        {sigla ?? nome.slice(0, 3)}
      </span>
    </span>
  );
}

export const PRADO = { nome: "Prado FC", escudoUrl: "/brand/escudo-prado.png" };

const SELO: Record<Resultado, { cls: string; nome: string }> = {
  V: { cls: "bg-turquesa", nome: "Vitória" },
  E: { cls: "bg-texto-3", nome: "Empate" },
  D: { cls: "bg-roxo-claro", nome: "Derrota" },
};

export function ResultBadge({ resultado }: { resultado: Resultado }) {
  return (
    <span title={SELO[resultado].nome} className={`titulo inline-flex size-8 items-center justify-center text-lg text-noite ${SELO[resultado].cls}`}>
      <span aria-hidden>{resultado}</span>
      <span className="sr-only">{SELO[resultado].nome}</span>
    </span>
  );
}

