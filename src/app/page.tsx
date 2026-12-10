import Image from "next/image";
import Link from "next/link";
import { Countdown } from "@/components/jogos/Countdown";
import { FaixaJogos } from "@/components/jogos/FaixaJogos";
import { JogoCard } from "@/components/jogos/JogoCard";
import { PRADO, TeamCrest } from "@/components/jogos/Placar";
import { NoticiaLinha } from "@/components/noticias/Noticias";
import { Button } from "@/components/ui/Button";
import { DivisaFaixa, RECORTE_DIVISA } from "@/components/ui/Chevron";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { SectionTitle, Vazio } from "@/components/ui/SectionTitle";
import { getProximosJogos, getResultados } from "@/lib/data/jogos";
import { getNoticias } from "@/lib/data/noticias";
import { formatarDiaExtenso, formatarHora } from "@/lib/format";
import { MASCOTE_ATIVA, WHATSAPP_URL } from "@/lib/site";
import type { Jogo } from "@/types/database";

export const revalidate = 300;

// Escudos do confronto: 80 px no celular, 128 px no desktop (o TeamCrest fixa o tamanho inline)
const CREST = "flex size-20 items-center justify-center lg:size-32 [&>*]:!size-full";

/** PRA / DO entrando letra por letra. */
function Letreiro() {
  let i = 0;
  return (
    <span aria-hidden className="titulo block text-[6.5rem] leading-[0.9] lg:text-[11rem]">
      {["PRA", "DO"].map((linha) => (
        <span key={linha} className="block">
          {[...linha].map((l) => (
            <span key={i} className="anim-letra inline-block" style={{ "--i": i++ } as React.CSSProperties}>
              {l}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

/** A "pose": foto do elenco (ou a harpia) recortada em divisas na base. */
function Pose() {
  return (
    <div className="relative h-[38svh] min-h-[290px] [--altura-divisa:44px] lg:sticky lg:top-21 lg:h-[calc(100svh-84px)] lg:min-h-[640px] lg:[--altura-divisa:72px]">
      {/* Revelação de baixo para cima por fora; o recorte em divisas por dentro */}
      <div className="anim-revelar absolute inset-0">
        <div className="absolute inset-0" style={{ clipPath: RECORTE_DIVISA }}>
          {MASCOTE_ATIVA ? (
            <Image src="/mascote/harpia.webp" alt="A harpia, mascote do Prado, pousada no travessão de um gol" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_20%]" />
          ) : (
            <DuotoneImage src="/fotos/galeria/time-oficial.webp" alt="Time oficial do Prado FC posado no campo" sizes="(min-width: 1024px) 50vw, 100vw" priority className="absolute inset-0" />
          )}
        </div>
      </div>
      <DivisaFaixa />
      {!MASCOTE_ATIVA && (
        <p className="absolute bottom-[calc(var(--altura-divisa)+20px)] left-4 lg:bottom-[calc(var(--altura-divisa)+48px)] lg:left-12">
          <Letreiro />
        </p>
      )}
    </div>
  );
}

const NOTICIA_MASCOTE = "/noticias/a-area-tem-dona-harpia-mascote-prado-fc";

/**
 * A frase da campanha: "A ÁREA TEM" sobe palavra por palavra de dentro de uma máscara,
 * "DONA." pousa por último (as letras se fecham como asas) e a garra turquesa risca embaixo.
 */
function Campanha() {
  const palavras = ["A", "área", "tem"];
  return (
    <div className="flex flex-col gap-3 lg:gap-4">
      <p className="font-cinzel text-[28px] leading-[1.15] font-semibold tracking-[0.12em] text-[#D9DCE2] uppercase lg:text-5xl">
        {palavras.map((p, i) => (
          <span key={p} className="mascara-palavra">
            <span className="anim-palavra inline-block" style={{ "--i": i } as React.CSSProperties}>
              {p}
            </span>
            {i < palavras.length - 1 && " "}
          </span>
        ))}
        <br />
        <span className="relative inline-block text-turquesa">
          <span className="anim-pouso inline-block">Dona.</span>
          <span aria-hidden className="anim-garra absolute right-[0.3em] -bottom-1 left-0 h-0.5 bg-turquesa lg:-bottom-1.5" />
        </span>
      </p>
      <p className="anim-resposta text-sm leading-5 text-prata lg:text-base" style={{ "--i": 6 } as React.CSSProperties}>
        <Link
          href={NOTICIA_MASCOTE}
          className="group underline decoration-transparent decoration-1 underline-offset-4 hover:text-[#D9DCE2] hover:decoration-turquesa focus-visible:decoration-turquesa motion-safe:transition-colors motion-safe:duration-200"
        >
          Conheça a harpia, a nova mascote do Prado{" "}
          {/* A seta fica presa à última palavra para não sobrar sozinha numa linha */}
          <span className="whitespace-nowrap">
            FC.
            <span aria-hidden className="ml-1.5 inline-block text-turquesa motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>
      </p>
    </div>
  );
}

/** A "resposta": o próximo jogo (ou o último resultado, se não houver jogo marcado). */
function Resposta({ proximo, ultimo }: { proximo?: Jogo; ultimo?: Jogo }) {
  const jogo = proximo ?? ultimo;
  const passo = (i: number) => ({ "--i": i }) as React.CSSProperties;
  return (
    <div className="flex flex-1 flex-col gap-5 px-4 pt-9 pb-14 lg:justify-center lg:gap-9 lg:px-16 lg:py-20">
      {MASCOTE_ATIVA && <Campanha />}

      <div aria-hidden className="anim-fio h-px bg-turquesa" />

      {jogo ? (
        <>
          {!proximo && ultimo?.status === "encerrado" && (
            <p className="anim-resposta rotulo text-turquesa" style={passo(0)}>
              Nosso último resultado
            </p>
          )}
          <div className="anim-resposta flex items-center justify-between" style={passo(1)}>
            <span className={CREST}>
              <TeamCrest {...PRADO} tamanho={128} />
            </span>
            {proximo ? (
              <span aria-hidden className="titulo text-5xl text-turquesa lg:text-7xl">×</span>
            ) : (
              <p className="titulo text-6xl">
                {ultimo!.gols_prado}
                <span className="mx-2 text-turquesa">:</span>
                {ultimo!.gols_adversario}
              </p>
            )}
            <span className={CREST}>
              <TeamCrest nome={jogo.adversario.nome} escudoUrl={jogo.adversario.escudo_url} sigla={jogo.adversario.sigla} tamanho={128} />
            </span>
          </div>

          <h2 className="anim-resposta titulo text-[2.75rem] leading-[0.92] text-balance lg:text-7xl" style={passo(2)}>
            Prado <span className="text-turquesa">×</span> {jogo.adversario.nome}
          </h2>

          <p className="anim-resposta text-base leading-6 text-texto-2 lg:text-lg" style={passo(3)}>
            <time dateTime={jogo.data_hora}>
              {formatarDiaExtenso(jogo.data_hora)} · {formatarHora(jogo.data_hora)}
            </time>
            <br />
            {jogo.local}
            <span className="text-texto-3">
              {" · "}
              {jogo.rodada ? `${jogo.rodada} · ${jogo.competicao.nome}` : jogo.competicao.nome}
            </span>
          </p>

          {proximo && (
            <div className="anim-resposta" style={passo(4)}>
              {proximo.status === "adiado" ? <p className="titulo border-y border-fio py-4 text-4xl text-turquesa-claro">Jogo adiado</p> : <Countdown dataHora={proximo.data_hora} />}
            </div>
          )}
        </>
      ) : (
        <Vazio>Nenhum jogo agendado.</Vazio>
      )}
    </div>
  );
}

export default async function Home() {
  const [proximos, resultados, noticias] = await Promise.all([getProximosJogos({ limite: 4 }), getResultados({ limite: 8 }), getNoticias({ limite: 3 })]);
  const proximo = proximos[0];
  const faixa = [...resultados].reverse().concat(proximos);

  return (
    <>
      <section aria-labelledby="destaque" className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <h1 id="destaque" className="sr-only">
          Prado FC{proximo ? ` · próximo jogo contra ${proximo.adversario.nome}` : ""}
        </h1>
        <Pose />
        {/* A dobra da página dupla, só no desktop */}
        <div className="relative flex min-w-0 flex-col">
          <div aria-hidden className="anim-fio-v absolute inset-y-0 left-0 hidden w-px bg-turquesa lg:block" />
          <Resposta proximo={proximo} ultimo={resultados[0]} />
        </div>
      </section>

      <section aria-labelledby="agenda" className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 pt-6 pb-14 md:px-20 md:pt-14">
        <SectionTitle id="agenda" titulo="Agenda" link={{ href: "/jogos", texto: "Todos os jogos" }} />
        {faixa.length ? (
          <FaixaJogos rotulo="Últimos resultados e próximos jogos">
            {faixa.map((j) => (
              <JogoCard key={j.id} jogo={j} destaque={j.id === proximo?.id} />
            ))}
          </FaixaJogos>
        ) : (
          <Vazio>Nenhum jogo cadastrado ainda.</Vazio>
        )}
      </section>

      <section aria-labelledby="noticias" className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 pt-6 pb-6 md:px-20 md:pt-10">
        <SectionTitle id="noticias" titulo="Notícias" link={{ href: "/noticias", texto: "Ver todas" }} />
        {noticias.length ? (
          <ul className="divide-y divide-fio">
            {noticias.map((n) => (
              <NoticiaLinha key={n.id} noticia={n} />
            ))}
          </ul>
        ) : (
          <Vazio>Nenhuma notícia publicada ainda.</Vazio>
        )}
      </section>

      <section aria-labelledby="jogue" className="mx-auto max-w-[1440px] px-4 pt-8 md:px-20 md:pt-14">
        <div className="flex flex-col gap-5 border-t border-fio pt-8 pb-4 md:flex-row md:items-end md:justify-between md:pt-10">
          <div className="flex max-w-[720px] flex-col gap-3">
            <h2 id="jogue" className="titulo text-6xl leading-[0.9] lg:text-8xl">
              Jogue com
              <br />a gente
            </h2>
            <p className="leading-6 text-texto-2 lg:text-lg">Quer vestir a camisa do Prado? Chama no WhatsApp e cola no próximo treino.</p>
          </div>
          <Button href={WHATSAPP_URL} externo className="shrink-0">
            Chamar no WhatsApp
          </Button>
        </div>
      </section>
    </>
  );
}
