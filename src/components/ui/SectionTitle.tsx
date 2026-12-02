import Link from "next/link";
import { ChevronMark, Seta } from "./Chevron";

type Props = {
  titulo: string;
  /** Contexto curto ao lado do título (ex.: "2 jogadores"). */
  chapeu?: string;
  link?: { href: string; texto: string };
  id?: string;
};

/** Título de seção da "revista": fio fino em cima, divisa pequena e Anton. */
export function SectionTitle({ titulo, chapeu, link, id }: Props) {
  return (
    <div className="flex items-end justify-between gap-4 border-t border-fio pt-4">
      <h2 id={id} className="titulo flex flex-wrap items-center gap-x-3 text-[2rem] md:text-5xl">
        <ChevronMark className="md:h-5 md:w-6" />
        {titulo}
        {chapeu && <span className="rotulo self-end pb-1.5 font-sans whitespace-nowrap text-texto-3">{chapeu}</span>}
      </h2>
      {link && (
        <Link href={link.href} className="shrink-0 pb-1 text-sm font-extrabold text-turquesa transition-colors hover:text-turquesa-claro">
          {link.texto} <Seta />
        </Link>
      )}
    </div>
  );
}

/** Topo das páginas internas: título gigante, contexto à direita e o fio turquesa que se desenha. */
export function PageHead({ titulo, contexto }: { titulo: string; contexto?: string }) {
  return (
    <header className="mx-auto w-full max-w-[1440px] px-4 pt-10 md:px-20 md:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 pb-4">
        <h1 className="titulo text-7xl leading-[0.85] md:text-9xl">{titulo}</h1>
        {contexto && <p className="rotulo pb-1 text-texto-2">{contexto}</p>}
      </div>
      <div aria-hidden className="anim-fio h-px bg-turquesa" />
    </header>
  );
}

/** Estado vazio: uma linha entre fios. */
export function Vazio({ children }: { children: React.ReactNode }) {
  return <p className="border-y border-fio py-8 text-center text-texto-2">{children}</p>;
}
