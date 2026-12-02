import type { Metadata } from "next";
import { PlayerCard } from "@/components/elenco/PlayerCard";
import { PageHead, SectionTitle, Vazio } from "@/components/ui/SectionTitle";
import { getElenco } from "@/lib/data/elenco";

export const revalidate = 300;
export const metadata: Metadata = { title: "Elenco", description: "Os jogadores e a comissão técnica do Prado FC." };

const contagem = (titulo: string, n: number) =>
  titulo === "Comissão técnica" ? `${n} ${n === 1 ? "integrante" : "integrantes"}` : `${n} ${n === 1 ? "atleta" : "atletas"}`;

export default async function ElencoPage() {
  const grupos = await getElenco();
  return (
    <>
      <PageHead titulo="Elenco" contexto={`Temporada ${new Date().getFullYear()}`} />
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-4 pt-10 pb-14 md:gap-18 md:px-20 md:pt-14 md:pb-24">
        {grupos.length ? (
          grupos.map((g) => {
            const id = `grupo-${g.titulo.normalize("NFD").replace(/\W/g, "").toLowerCase()}`;
            return (
              <section key={g.titulo} aria-labelledby={id} className="flex flex-col gap-4">
                <SectionTitle id={id} titulo={g.titulo} chapeu={contagem(g.titulo, g.jogadores.length)} />
                <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-4 md:gap-x-5 lg:grid-cols-5">
                  {g.jogadores.map((j) => (
                    <li key={j.id}>
                      <PlayerCard jogador={j} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })
        ) : (
          <Vazio>O elenco ainda não foi cadastrado.</Vazio>
        )}
      </div>
    </>
  );
}
