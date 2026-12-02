import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatarDataNoticia } from "@/lib/format";
import type { Noticia } from "@/types/database";

/** Capa sobre fundo roxo: funciona tanto para fotos quanto para logos com fundo transparente. */
export function Capa({ noticia, sizes, priority, className = "" }: { noticia: Noticia; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-roxo ${className}`}>
      <Image
        src={noticia.capa_url ?? "/brand/escudo-prado.png"}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        className={`object-contain p-3 ${noticia.capa_url ? "" : "opacity-15 grayscale"}`}
      />
    </div>
  );
}

/** Linha do sumário de notícias: data, capa e título (resumo no desktop). */
export function NoticiaLinha({ noticia: n }: { noticia: Noticia }) {
  return (
    <li className="group relative grid grid-cols-[96px_1fr] gap-4 py-5 md:grid-cols-[160px_220px_1fr] md:items-center md:gap-10 md:py-7">
      <Capa noticia={n} sizes="220px" className="aspect-[4/3] md:order-2" />
      <div className="flex flex-col gap-2 md:contents">
        {n.publicado_em && (
          <time dateTime={n.publicado_em} className="rotulo text-texto-3 md:order-1">
            {formatarDataNoticia(n.publicado_em)}
          </time>
        )}
        <div className="flex flex-col gap-2 md:order-3">
          <h3 className="titulo text-2xl leading-[1.05] md:text-4xl">
            <Link href={`/noticias/${n.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-turquesa-claro">
              {n.titulo}
            </Link>
          </h3>
          {n.resumo && <p className="hidden max-w-[62ch] leading-6 text-texto-2 md:block">{n.resumo}</p>}
        </div>
      </div>
    </li>
  );
}

const externo = (href?: string) => !!href && /^https?:\/\//.test(href);

export function MarkdownContent({ conteudo }: { conteudo: string }) {
  return (
    <div className="flex flex-col gap-5 text-base leading-6">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h2 className="titulo mt-2 text-[26px] md:text-[32px]">{children}</h2>,
          h2: ({ children }) => <h2 className="titulo mt-2 text-[26px] md:text-[32px]">{children}</h2>,
          h3: ({ children }) => <h3 className="titulo mt-1 text-xl">{children}</h3>,
          ul: ({ children }) => (
            <ul className="flex flex-col gap-2.5 pl-5 [&>li]:relative [&>li]:before:absolute [&>li]:before:top-2 [&>li]:before:-left-5 [&>li]:before:size-2 [&>li]:before:rotate-45 [&>li]:before:bg-turquesa">
              {children}
            </ul>
          ),
          ol: ({ children }) => <ol className="flex list-decimal flex-col gap-2.5 pl-5 marker:font-extrabold marker:text-turquesa">{children}</ol>,
          a: ({ href, children }) => (
            <a href={href} {...(externo(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-semibold text-turquesa underline underline-offset-2 hover:text-turquesa-claro">
              {children}
            </a>
          ),
          strong: ({ children }) => <strong className="font-extrabold">{children}</strong>,
          img: ({ src, alt }) => (
            // Imagens do Markdown têm tamanho desconhecido: <img> simples, com lazy loading
            // eslint-disable-next-line @next/next/no-img-element
            <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" className="w-full" />
          ),
          blockquote: ({ children }) => <blockquote className="border-l-4 border-turquesa pl-4 text-texto-2">{children}</blockquote>,
        }}
      >
        {conteudo}
      </Markdown>
    </div>
  );
}
