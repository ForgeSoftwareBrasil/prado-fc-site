import Image from "next/image";
import { formatarDataHora, formatarHora, seloData } from "@/lib/format";
import { autoresDosGols, resultado } from "@/lib/stats";
import type { Competicao, Jogo } from "@/types/database";
import { PRADO, TeamCrest } from "./Placar";

const ehAmistoso = (c: Competicao) => /amistoso/i.test(c.nome);

/** Faixa da competição à esquerda do card: turquesa com o logo; sem logo, o nome; amistoso, roxa. */
function FaixaCompeticao({ competicao }: { competicao: Competicao }) {
  const amistoso = ehAmistoso(competicao);
  return (
    <div
      className={`flex w-11 shrink-0 items-center justify-center ${amistoso ? "bg-roxo text-branco" : "bg-turquesa text-noite"}`}
    >
      {!amistoso && competicao.logo_url ? (
        <Image
          src={competicao.logo_url}
          alt={competicao.nome}
          width={36}
          height={36}
          className="size-9 object-contain"
        />
      ) : (
        <span className="rotulo max-h-28 rotate-180 truncate font-extrabold [writing-mode:vertical-rl]">
          {amistoso ? "Amistoso" : competicao.nome}
        </span>
      )}
    </div>
  );
}

const NOME_RESULTADO = {
  V: ["Vitória", "text-turquesa"],
  E: ["Empate", "text-texto-3"],
  D: ["Derrota", "text-roxo-claro"],
} as const;

type Props = {
  jogo: Jogo;
  destaque?: boolean;
  /** Mostra data completa, local e autores dos gols (página Jogos). */
  detalhes?: boolean;
};

/** Card da faixa de jogos (estilo "matchday strip"): resultado ou jogo marcado. */
export function JogoCard({ jogo, destaque, detalhes }: Props) {
  const encerrado = jogo.status === "encerrado";
  const gp = jogo.gols_prado ?? 0;
  const ga = jogo.gols_adversario ?? 0;
  const r = encerrado ? NOME_RESULTADO[resultado(gp, ga)] : null;
  const autores = detalhes && encerrado ? autoresDosGols(jogo) : "";
  const contexto = jogo.rodada ?? (ehAmistoso(jogo.competicao) ? "Amistoso" : jogo.competicao.nome);

  return (
    <article
      data-destaque={destaque || undefined}
      className={`relative flex h-full min-h-34 border bg-noite ${destaque ? "anim-pulso border-turquesa" : "border-fio"}`}
    >
      <FaixaCompeticao competicao={jogo.competicao} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-1 items-center justify-between gap-2 px-4 py-4">
          <TeamCrest {...PRADO} tamanho={48} />
          <div className="flex min-w-0 flex-col items-center gap-1 text-center">
            <p
              className={`rotulo truncate ${destaque ? "text-turquesa" : "text-texto-3"}`}
            >
              {contexto}
            </p>
            <h3 className="sr-only">Prado FC contra {jogo.adversario.nome}</h3>
            {encerrado ? (
              <>
                <p className="titulo text-[2rem]">
                  <span className="sr-only">
                    Placar: Prado {gp} a {ga}
                  </span>
                  <span aria-hidden>
                    {gp}
                    <span className="mx-1.5 text-turquesa">:</span>
                    {ga}
                  </span>
                </p>
                <p className={`rotulo ${r![1]}`}>{r![0]}</p>
              </>
            ) : jogo.status === "adiado" ? (
              <p className="titulo text-2xl text-turquesa-claro">Adiado</p>
            ) : (
              <>
                <time dateTime={jogo.data_hora} className="titulo text-2xl">
                  {seloData(jogo.data_hora)}
                </time>
                <p className="text-sm text-texto-2">
                  {formatarHora(jogo.data_hora)}
                </p>
              </>
            )}
          </div>
          <TeamCrest
            nome={jogo.adversario.nome}
            escudoUrl={jogo.adversario.escudo_url}
            sigla={jogo.adversario.sigla}
            tamanho={48}
          />
        </div>
        {detalhes && (
          <div className="flex flex-col gap-1.5 border-t border-fio px-4 py-3 text-xs leading-5 text-texto-3">
            <p className="text-sm font-extrabold text-branco">
              {jogo.adversario.nome}
            </p>
            {autores && (
              <p>
                <span className="rotulo mr-2 text-turquesa">Gols</span>
                <span className="text-texto-2">{autores}</span>
              </p>
            )}
            <p>
              <time dateTime={jogo.data_hora}>
                {formatarDataHora(jogo.data_hora)}
              </time>{" "}
              · {jogo.local}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
