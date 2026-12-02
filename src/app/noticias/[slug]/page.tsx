import { Seta } from "@/components/ui/Chevron";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Capa, MarkdownContent, NoticiaLinha } from "@/components/noticias/Noticias";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getNoticia, getNoticias } from "@/lib/data/noticias";
import { formatarDataNoticia } from "@/lib/format";

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getNoticias()).map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const n = await getNoticia((await params).slug);
  if (!n) return { title: "Notícia não encontrada" };
  return {
    title: n.titulo,
    description: n.resumo ?? undefined,
    openGraph: { type: "article", title: n.titulo, description: n.resumo ?? undefined, publishedTime: n.publicado_em ?? undefined, ...(n.capa_url && { images: [n.capa_url] }) },
  };
}

export default async function NoticiaPage({ params }: Params) {
  const { slug } = await params;
  const [noticia, outras] = await Promise.all([getNoticia(slug), getNoticias({ limite: 3, excetoSlug: slug })]);
  if (!noticia) notFound();

  return (
    <>
      <article className="mx-auto flex max-w-[1100px] flex-col gap-6 px-4 pt-7 pb-14 md:px-10 md:pt-12 md:pb-20">
        <Link href="/noticias" className="text-sm font-extrabold text-turquesa hover:text-turquesa-claro">
          <Seta esquerda /> Todas as notícias
        </Link>
        <header className="flex flex-col gap-5">
          <h1 className="titulo text-[2.75rem] leading-[0.92] text-balance md:text-7xl">{noticia.titulo}</h1>
          <div className="flex flex-col gap-3 border-t border-turquesa pt-4 md:flex-row md:items-start md:justify-between md:gap-10">
            {noticia.publicado_em && (
              <time dateTime={noticia.publicado_em} className="rotulo shrink-0 text-texto-3">
                {formatarDataNoticia(noticia.publicado_em)}
              </time>
            )}
            {noticia.resumo && <p className="max-w-[56ch] text-lg leading-7 text-texto-2">{noticia.resumo}</p>}
          </div>
        </header>
        <Capa noticia={noticia} sizes="(min-width: 1100px) 1020px, 100vw" priority className="aspect-video" />
        <div className="mx-auto w-full max-w-[68ch] pt-4">
          <MarkdownContent conteudo={noticia.conteudo_md} />
        </div>
      </article>

      <section aria-labelledby="mais" className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 pb-14 md:px-20 md:pb-22">
        <SectionTitle id="mais" titulo="Mais notícias" />
        {outras.length ? (
          <ul className="divide-y divide-fio">
            {outras.map((n) => (
              <NoticiaLinha key={n.id} noticia={n} />
            ))}
          </ul>
        ) : (
          <p className="py-6 text-texto-2">As próximas notícias aparecem aqui. Enquanto isso, acompanhe o Prado no Instagram @pradofcbh.</p>
        )}
      </section>
    </>
  );
}
