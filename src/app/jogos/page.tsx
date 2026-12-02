import type { Metadata } from "next";
import Link from "next/link";
import { JogoCard } from "@/components/jogos/JogoCard";
import { PageHead, SectionTitle, Vazio } from "@/components/ui/SectionTitle";
import { getCompeticoes, getProximosJogos, getResultados } from "@/lib/data/jogos";

export const revalidate = 300;
export const metadata: Metadata = { title: "Jogos", description: "Próximos jogos e resultados do Prado FC." };

function Filtro({ href, ativo, children }: { href: string; ativo: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={ativo ? "page" : undefined}
      className={`block border-b-2 py-2 text-sm whitespace-nowrap font-extrabold transition-colors ${ativo ? "border-turquesa text-turquesa" : "border-transparent text-texto-2 hover:text-turquesa-claro"}`}
    >
      {children}
    </Link>
  );
}

const GRADE = "grid items-stretch gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3";

export default async function JogosPage({ searchParams }: { searchParams: Promise<{ competicao?: string }> }) {
  const { competicao } = await searchParams;
  const [competicoes, proximos, resultados] = await Promise.all([
    getCompeticoes(),
    getProximosJogos({ competicaoId: competicao }),
    getResultados({ competicaoId: competicao }),
  ]);
  // O mesmo nome pode existir em várias temporadas; o filtro é por competição (id)
  const filtro = competicoes.find((c) => c.id === competicao);
  const variasTemporadas = new Set(competicoes.map((c) => c.temporada)).size > 1;

  return (
    <>
      <PageHead titulo="Jogos" contexto={filtro ? `${filtro.nome} · ${filtro.temporada}` : `Temporada ${competicoes[0]?.temporada ?? new Date().getFullYear()}`} />
      {competicoes.length > 1 && (
        <nav aria-label="Filtrar por competição" className="mx-auto max-w-[1440px] px-4 pt-3 md:px-20">
          <ul className="-mx-4 flex gap-x-6 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0">
            <li>
              <Filtro href="/jogos" ativo={!filtro}>
                Todas
              </Filtro>
            </li>
            {competicoes.map((c) => (
              <li key={c.id}>
                <Filtro href={`/jogos?competicao=${c.id}`} ativo={c.id === filtro?.id}>
                  {c.nome}
                  {variasTemporadas && ` ${c.temporada}`}
                </Filtro>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <section aria-labelledby="proximos" className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 pt-10 pb-12 md:gap-6 md:px-20 md:pt-14 md:pb-16">
        <SectionTitle id="proximos" titulo="Próximos" />
        {proximos.length ? (
          <ul className={GRADE}>
            {proximos.map((j, i) => (
              <li key={j.id}>
                <JogoCard jogo={j} destaque={i === 0} detalhes />
              </li>
            ))}
          </ul>
        ) : (
          <Vazio>Nenhum jogo agendado{filtro ? " nessa competição" : ""}.</Vazio>
        )}
      </section>

      <section aria-labelledby="resultados" className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 pt-4 pb-14 md:gap-6 md:px-20 md:pb-20">
        <SectionTitle id="resultados" titulo="Resultados" />
        {resultados.length ? (
          <ul className={GRADE}>
            {resultados.map((j) => (
              <li key={j.id}>
                <JogoCard jogo={j} detalhes />
              </li>
            ))}
          </ul>
        ) : (
          <Vazio>Nenhum jogo encerrado{filtro ? " nessa competição" : ""}.</Vazio>
        )}
      </section>
    </>
  );
}
