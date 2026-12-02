import Image from "next/image";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import type { Jogador } from "@/types/database";

function iniciais(nome: string) {
  return nome
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

/** Retrato de revista: foto em duotone com o número gigante sobreposto na base. */
export function PlayerCard({ jogador }: { jogador: Jogador }) {
  const apelido = jogador.apelido ?? jogador.nome;
  const detalhes = [jogador.posicao, jogador.pe && `Pé ${jogador.pe.toLowerCase()}`].filter(Boolean).join(" · ");
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-roxo">
        {jogador.foto_url ? (
          <DuotoneImage
            src={jogador.foto_url}
            alt={`Foto de ${apelido}`}
            sizes="(min-width: 1024px) 240px, 50vw"
            className="absolute inset-0 transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
          />
        ) : (
          <Image src="/brand/escudo-prado.png" alt="" fill sizes="240px" className="object-contain p-4 opacity-15 grayscale" />
        )}
        {/* Sem número (ex.: técnico), as iniciais ocupam o lugar para o card nunca parecer imagem quebrada */}
        <span aria-hidden className="titulo absolute -bottom-[0.12em] left-2 text-[7.5rem] leading-none text-branco md:text-[9rem]">
          {jogador.numero ?? iniciais(apelido)}
        </span>
        {jogador.numero !== null && <span className="sr-only">Camisa {jogador.numero}</span>}
      </div>
      <div className="flex flex-col gap-1.5 border-t border-turquesa pt-3">
        <h3 className="titulo text-[1.75rem]">{apelido}</h3>
        {jogador.nome !== apelido && <p className="text-xs text-texto-3">{jogador.nome}</p>}
        {detalhes && <p className="rotulo text-turquesa">{detalhes}</p>}
      </div>
    </article>
  );
}
