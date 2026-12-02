// O template remonta a cada navegação: o fio turquesa varre a tela e a página entra.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="anim-varrer pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-turquesa motion-reduce:hidden" />
      <div className="anim-pagina">{children}</div>
    </>
  );
}
