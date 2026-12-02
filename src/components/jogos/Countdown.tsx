"use client";

import { useEffect, useState } from "react";

function partes(alvo: number, agora: number) {
  const s = Math.max(0, Math.floor((alvo - agora) / 1000));
  return { dias: Math.floor(s / 86400), horas: Math.floor((s % 86400) / 3600), minutos: Math.floor((s % 3600) / 60), segundos: s % 60, acabou: alvo <= agora };
}

const dois = (n: number) => String(n).padStart(2, "0");

/** Contagem regressiva até o apito inicial; ao zerar, "Em andamento". */
export function Countdown({ dataHora, className = "" }: { dataHora: string; className?: string }) {
  const alvo = new Date(dataHora).getTime();
  // null no primeiro render para o HTML do servidor e do cliente baterem
  const [agora, setAgora] = useState<number | null>(null);

  useEffect(() => {
    setAgora(Date.now());
    const id = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const p = agora === null ? null : partes(alvo, agora);
  if (p?.acabou) return <p className={`titulo border-y border-fio py-4 text-4xl text-turquesa ${className}`}>Em andamento</p>;

  const blocos = [
    { valor: p?.dias, rotulo: "Dias" },
    { valor: p?.horas, rotulo: "Horas" },
    { valor: p?.minutos, rotulo: "Min" },
    { valor: p?.segundos, rotulo: "Seg" },
  ];
  return (
    <div className={`border-y border-fio py-3 ${className}`}>
      {/* O leitor de tela recebe só minutos; anunciar cada segundo seria ruído */}
      <p className="sr-only">{p ? `Faltam ${p.dias} dias, ${p.horas} horas e ${p.minutos} minutos` : "Contagem regressiva"}</p>
      <div aria-hidden className="grid grid-cols-4">
        {blocos.map((b, i) => (
          <div key={b.rotulo} className="flex flex-col gap-1">
            <span className={`titulo overflow-hidden text-[2.5rem] leading-none md:text-5xl ${i === 3 ? "text-turquesa" : ""}`}>
              {/* key troca a cada valor e reinicia o deslize curto */}
              <span key={b.valor ?? "x"} className="anim-deslize">
                {b.valor === undefined ? "--" : dois(b.valor)}
              </span>
            </span>
            <span className="rotulo text-texto-3">{b.rotulo}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
