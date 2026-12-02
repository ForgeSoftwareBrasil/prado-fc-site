import { DuotoneImage } from "@/components/ui/DuotoneImage";
import type { Artilheiro } from "@/lib/stats";
import { Contador } from "./Contador";

/** Módulo de número: vive numa grade de fios (ver a página de Estatísticas). */
export function StatTile({ valor, rotulo, destaque, className = "" }: { valor: string; rotulo: string; destaque?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col gap-2 border-r border-b border-fio p-4 md:p-6 ${className}`}>
      <dt className="rotulo order-2 text-texto-2">{rotulo}</dt>
      <dd className={`titulo order-1 ${destaque ? "text-7xl text-turquesa md:text-8xl" : "text-5xl md:text-6xl"}`}>
        <Contador valor={valor} />
      </dd>
    </div>
  );
}

export function TopScorersTable({ artilharia, golsContra }: { artilharia: Artilheiro[]; golsContra: number }) {
  return (
    <div className="md:max-w-180">
      <table className="w-full">
        <caption className="sr-only">Artilharia do Prado</caption>
        <thead>
          <tr className="rotulo border-b border-fio text-left text-texto-3">
            <th scope="col" className="w-12 py-3">#</th>
            <th scope="col" className="py-3">Jogador</th>
            <th scope="col" className="py-3 text-right">Gols</th>
          </tr>
        </thead>
        <tbody>
          {artilharia.map((a) => (
            <tr key={a.jogador.id} className="border-b border-fio">
              <td className="titulo py-3 text-[22px] text-turquesa">{a.posicao}</td>
              <th scope="row" className="py-3 text-left font-medium">
                <span className="flex items-center gap-3">
                  {a.jogador.foto_url ? (
                    <DuotoneImage src={a.jogador.foto_url} alt="" sizes="40px" className="relative size-10 shrink-0" />
                  ) : (
                    <span aria-hidden className="titulo flex size-10 shrink-0 items-center justify-center bg-roxo text-base">
                      {a.jogador.numero ?? "–"}
                    </span>
                  )}
                  <span className="flex flex-col">
                    <span className="text-lg font-extrabold">{a.jogador.apelido ?? a.jogador.nome}</span>
                    {a.jogador.numero !== null && <span className="text-xs text-texto-3">Camisa {a.jogador.numero}</span>}
                  </span>
                </span>
              </th>
              <td className="titulo py-3 text-right text-[32px]">{a.gols}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {golsContra > 0 && <p className="pt-3.5 text-sm text-texto-3">Gols contra a favor: {golsContra}</p>}
    </div>
  );
}
