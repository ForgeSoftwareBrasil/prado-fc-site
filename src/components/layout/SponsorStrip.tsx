import Image from "next/image";
import type { Patrocinador } from "@/types/database";

const linkDe = (p: Patrocinador) => (p.instagram ? `https://instagram.com/${p.instagram}` : p.site_url);

function Logo({ p, altura }: { p: Patrocinador; altura: string }) {
  const img = <Image src={p.logo_url} alt={p.nome} width={160} height={96} className={`${altura} w-auto object-contain`} />;
  const href = linkDe(p);
  if (!href) return img;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block transition-transform duration-200 ease-out motion-safe:hover:scale-130 motion-safe:focus-visible:scale-130">
      {img}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

/** Patrocinadores como os créditos de uma revista: fios finos e logos brancas com espaço. */
export function SponsorStrip({ patrocinadores }: { patrocinadores: Patrocinador[] }) {
  if (!patrocinadores.length) return null;
  return (
    <section aria-labelledby="patrocinadores" className="mx-auto max-w-[1440px] px-4 pt-14 pb-4 md:px-20 md:pt-20">
      <h2 id="patrocinadores" className="rotulo border-t border-fio pt-4 text-texto-3">
        Quem joga com a gente
      </h2>
      <ul className="grid grid-cols-1 divide-y divide-fio sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {patrocinadores.map((p) => (
          <li key={p.id} className="flex items-center justify-center py-8 sm:py-10">
            <Logo p={p} altura="h-16 md:h-22" />
          </li>
        ))}
      </ul>
    </section>
  );
}
