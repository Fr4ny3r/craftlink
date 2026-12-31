import ProfileSection from "./components/profile/profileSection";
import SidebarList from "./components/BarNav/SidebarList";
import BarMenu from "./components/BarNav/BarMenu";


export default function page() {
  return (
    <section className="justify-between -translate-x-1 w-full h-[calc(100dvh-3rem)]">
<div className="relative w-full h-72 md:h-80 overflow-hidden border-4 border-[#16181c] scale-102 bg-gradient-to-b from-[#16181c] via-[#451a03] to-amber-600 flex items-center justify-center">
      
      {/* Nubes cuadradas estilo Minecraft */}
      <div className="pointer-events-none absolute top-10 left-8 flex flex-col gap-1 opacity-25">
        <div className="w-20 h-4 bg-amber-100" />
        <div className="w-12 h-4 bg-amber-200 ml-6" />
      </div>
      <div className="pointer-events-none absolute top-16 right-12 flex flex-col gap-1 opacity-20">
        <div className="w-24 h-4 bg-amber-100" />
        <div className="w-16 h-4 bg-amber-200 ml-2" />
      </div>
      <div className="pointer-events-none absolute top-6 left-1/3 w-16 h-3 bg-amber-100/20" />

      {/* Sol cuadrado (tu base mejorada con capas de brillo amber) */}
<div className="relative flex items-center justify-center w-64 h-64 select-none">
      {/* Resplandor atmosférico exterior */}
      <div className="absolute w-72 h-72 rounded-sm bg-amber-500/20 blur-3xl pointer-events-none" />

      {/* Rayos / destellos cardinales (estilo bloque/pixel) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {/* Vertical */}
        <div className="absolute w-10 h-60 bg-gradient-to-b from-transparent via-amber-300/25 to-transparent" />
        {/* Horizontal */}
        <div className="absolute h-10 w-60 bg-gradient-to-r from-transparent via-amber-300/25 to-transparent" />
        {/* Diagonales suaves */}
        <div className="absolute w-48 h-2 bg-amber-200/15 rotate-45 blur-[1px]" />
        <div className="absolute w-48 h-2 bg-amber-200/15 -rotate-45 blur-[1px]" />
      </div>

      {/* Corona escalonada (borde exterior en amber oscuro/medio) */}
      <div className="relative p-2 bg-amber-500/35 border border-amber-300/30 shadow-[0_0_70px_rgba(245,158,11,0.5)]">
        {/* Micro-esquinas tipo pixel */}
        <span className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-amber-300/70" />
        <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-amber-300/70" />
        <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-amber-300/70" />
        <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-amber-300/70" />

        {/* Tu bloque base evolucionado */}
        <span className="relative block w-44 h-44 bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 p-6 shadow-[0_0_50px_rgba(251,191,36,0.55)] overflow-hidden">
          {/* Textura sutil de píxeles/cuadrícula en el borde */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,251,235,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,251,235,0.45) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />

          {/* Capa translúcida con tu blur */}
          <div className="absolute z-10 inset-0 bg-yellow-100/40 backdrop-blur-[7px] w-full h-full" />

          {/* Anillo intermedio de calor */}
          <div className="relative z-20 w-full h-full p-3 bg-amber-100/80 shadow-[inset_0_0_24px_rgba(251,191,36,0.55)]">
            {/* Núcleo brillante */}
            <div className="relative w-full h-full bg-amber-50 shadow-[inset_0_0_20px_rgba(253,230,138,0.95)] flex items-center justify-center">
              {/* Punto blanco incandescente */}
              <div className="w-10 h-10 bg-white/90 blur-[2px] shadow-[0_0_18px_rgba(255,255,255,0.9)]" />
            </div>
          </div>
        </span>
      </div>
    </div>

      {/* Resplandor del horizonte */}
      <div className="pointer-events-none absolute bottom-10 inset-x-0 h-20 bg-gradient-to-t from-amber-500/40 to-transparent" />

      {/* Silueta de terreno de bloques (foreground oscuro estilo Modrinth) */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 flex items-end justify-between z-30">
        {/* Montaña izquierda */}
        <div className="flex items-end">
          <div className="w-14 h-24 bg-[#16181c] border-4 border-[#16181c]" />
          <div className="w-16 h-20 bg-[#16181c] border-4 border-[#16181c]" />
          <div className="w-20 h-14 bg-[#16181c] border-4 border-[#16181c]" />
          <div className="w-16 h-10 bg-[#16181c] border-4 border-[#16181c]" />
        </div>

        {/* Valle central */}
        <div className="flex-1 h-8 bg-[#16181c] border-4 border-[#16181c]" />

        {/* Montaña derecha */}
        <div className="flex items-end">
          <div className="w-14 h-12 bg-[#16181c] border-4 border-[#16181c]" />
          <div className="w-20 h-16 bg-[#16181c] border-4 border-[#16181c]" />
          <div className="w-16 h-24 bg-[#16181c] border-4 border-[#16181c]" />
          <div className="w-12 h-28 bg-[#16181c] border-4 border-[#16181c]" />
        </div>
      </div>

      {/* Contenido encima (opcional para el hero de CraftLink) */}
      <div className="relative z-40 text-center px-4 -mt-12">
        <span className="inline-block px-3 py-1 mb-3 text-xs font-mono tracking-wider uppercase rounded-full bg-[#16181c]/70 border border-amber-400/30 text-amber-300 backdrop-blur-sm">
          CraftLink · Encuentra tu comunidad
        </span>
        <h1 className="text-3xl lg:text-4xl font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          Tu próximo mundo empieza aquí
        </h1>
      </div>
    </div>
            {/* <ProfileSection /> */}
    </section>

  );
}
