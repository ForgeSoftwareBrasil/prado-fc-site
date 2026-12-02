import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DivisaFaixa, RECORTE_DIVISA } from "@/components/ui/Chevron";
import { MASCOTE_ATIVA } from "@/lib/site";

export const metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <section className="mx-auto grid max-w-[1440px] lg:min-h-[640px] lg:grid-cols-2">
      {/* Pose: os olhos da harpia (ou o escudo), recortada em divisas */}
      <div className="relative h-[300px] [--altura-divisa:40px] lg:h-auto lg:[--altura-divisa:64px]">
        <div className="anim-revelar absolute inset-0">
          <div className="absolute inset-0 bg-roxo" style={{ clipPath: RECORTE_DIVISA }}>
            {MASCOTE_ATIVA ? (
              // A imagem tem a frase da campanha embaixo: o recorte mostra só os olhos
              <Image src="/mascote/harpia-olhos-teaser.webp" alt="Os olhos turquesa da harpia" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_8%]" />
            ) : (
              <Image src="/brand/escudo-prado.png" alt="" width={160} height={204} className="absolute top-1/2 left-1/2 h-[180px] w-auto -translate-1/2 lg:h-[260px]" />
            )}
          </div>
        </div>
        <DivisaFaixa />
      </div>
      <div className="relative flex flex-col gap-5 px-4 pt-14 pb-18 lg:justify-center lg:px-16 lg:py-20">
        <div aria-hidden className="anim-fio-v absolute inset-y-0 left-0 hidden w-px bg-turquesa lg:block" />
        <h1 className="titulo text-6xl leading-[0.9] text-balance lg:text-8xl">Essa bola foi pra fora.</h1>
        <p className="leading-6 text-texto-2 lg:text-lg">Erro 404: a página que você procurou não existe ou mudou de lugar.</p>
        <Button href="/" className="w-full lg:w-auto lg:self-start">
          Voltar para a home
        </Button>
      </div>
    </section>
  );
}
