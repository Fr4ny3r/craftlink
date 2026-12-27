"use client"

import Image from "next/image"
import Contactos from "./Contactos"
import { useState } from "react"
import { signIn, signOut } from "next-auth/react"
import type { Session } from "next-auth"

export default function SidebarClient({ session }: { session: Session | null }) {
  const [section, setSection] = useState<"explorar" | "grupos" | "perfil" | "denuncias">("explorar")
  // const Estilo = session?.user?.EstiloJuego || "ALL"
  const Estilo = ["Todo", "Vanilla", "PVP", "Multiplayer", "Mods", "Construccion", "Roleplay", ]



  return (
    <div className="flex  flex-1 relative text-gray-500">
      {session?.user ? (
    <aside className="fixed lg:sticky left-0 z-30 h-[calc(100vh-3rem)] w-65 bg-[var(--surface)] border-r border-white/[0.06] flex flex-col overflow-y-auto transition-transform duration-200 -translate-x-full lg:translate-x-0 p-4 gap-6">
      <nav className="flex flex-col gap-1.5">
        <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1">Explorar</p>

        <button onClick={() => setSection("explorar")} data-nav="discover" className={section === "explorar" ? "nav-btn flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition bg-[var(--brand)]/15 text-[var(--brand)] outline outline-[var(--brand)]/30" : " nav-btn flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-normal transition"}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/>
          </svg>
          Descubrir
        </button>

        <button onClick={() => setSection("grupos")} data-nav="groups" className={section === "grupos" ? "nav-btn flex justify-between gap-3 px-3 py-2 rounded-xl text-sm font-medium transition bg-[var(--brand)]/15 text-[var(--brand)] outline outline-[var(--brand)]/30" : " nav-btn flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-normal transition"}>
          <span className="flex items-center gap-3">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            Escuadrones
          </span>
          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-brand/15 text-brand">2</span>
        </button>

        <button onClick={() => setSection("perfil")} data-nav="profile" className={section === "perfil" ? "nav-btn flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition bg-[var(--brand)]/15 text-[var(--brand)] outline outline-[var(--brand)]/30" : " nav-btn flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-normal transition"}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
          Mi Perfil
        </button>

        <button onClick={() => setSection("denuncias")} data-nav="reports" className={section === "denuncias" ? "nav-btn flex justify-between gap-3 px-3 py-2 rounded-xl text-sm font-medium transition bg-[var(--brand)]/15 text-[var(--brand)] outline outline-[var(--brand)]/30" : " nav-btn flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-normal transition"}>
          <span className="flex items-center gap-3">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"/>
            </svg>
            Denuncias
          </span>
          <span id="sidebarReportCount" className="text-[11px] font-mono px-1.5 py-0.5 rounded text-red-500 font-semibold">1</span>
        </button>
      </nav>

      <div className="border-t border-white/[0.06]"></div>


      <div id="filtersSection" className="flex flex-col gap-4">
        <div className="flex items-center justify-between px-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Filtros de Match</p>
          <button className="text-[11px] text-[var(--brand)] hover:underline">
            Limpiar
          </button>
        </div>

        {/* <!-- Estilo de juego --> */}
        <div className="flex flex-col max-h-22 overflow-y-none gap-2">
          <label className="text-xs text-gray-400 block mb-2">Estilo de juego</label>
          <div id="styleFilterPills" className="flex flex-wrap">
            {Estilo.map((estilo) => (
              <button key={estilo} data-style-pill={estilo} className="style-pill px-2 py-1 rounded-xl text-[11px] font-mono text-gray-400 bg-[var(--background)] border border-white/[0.08] hover:bg-[var(--brand)]/15 hover:border-[var(--brand)] hover:text-[var(--brand)] transition">
                {estilo}
              </button>
            ))}
          </div>
          </div>

        {/* <!-- Versión de Minecraft --> */}
        <div>
          <label htmlFor="versionFilter" className="text-xs text-gray-400 block mb-1.5">Versión</label>
          <select id="versionFilter"  className="w-full bg-[var(--background)] border border-white/[0.08] rounded-xl px-3 py-2 text-xs font-mono text-gray-200 focus:outline-none focus:border-[var(--brand)]">
            <option value="ALL">Todas las versiones</option>
            <option value="1.21.4">1.21.4</option>
            <option value="1.20.1">1.20.1</option>
          </select>
        </div>

        {/* <!-- Región --> */}
        <div>
          <label htmlFor="regionFilter" className="text-xs text-gray-400 block mb-1.5">Región</label>
          <select id="regionFilter"  className="w-full bg-[var(--background)] border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-gray-200 focus:outline-none focus:border-[var(--brand)]">
            <option value="ALL">Todas las regiones</option>
            <option value="LATAM">LATAM</option>
            <option value="NA">NA (Norteamérica)</option>
            <option value="EU">EU (Europa)</option>
          </select>
        </div>

        {/* <!-- Toggle Solo con Micrófono --> */}
        <label className="flex items-center justify-between cursor-pointer bg-[var(--background)]/70 px-3 py-2.5 rounded-xl border border-white/[0.06]">
          <span className="text-xs font-medium text-gray-300 flex items-center gap-2">
            <svg className="w-4 h-4 text-[var(--brand)]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
            </svg>
            Solo con micrófono
          </span>
          <input id="micFilter" type="checkbox"  className="sr-only peer" />
          <div className="w-9 h-5 bg-surface2 rounded-full peer peer-checked:bg-[var(--brand)] relative transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4"></div>
        </label>

        {/* <!-- Trust Score mínimo --> */}
        <div>
          <label htmlFor="trustFilter" className="text-xs text-gray-400 flex items-center justify-between mb-1.5">
            <span>Trust Score mínimo</span>
            <span id="trustFilterValue" className="font-mono text-[var(--brand)] font-semibold">0+</span>
          </label>
          <select id="trustFilter"  className="w-full bg-[var(--background)] border border-white/[0.08] rounded-xl px-3 py-2 text-xs font-mono text-gray-200 focus:outline-none focus:border-[var(--brand)]">
            <option value="0">Cualquiera (0+)</option>
            <option value="85">Confiable (85+)</option>
            <option value="90">Muy confiable (90+)</option>
            <option value="95">Verificado (95+)</option>
          </select>
        </div>
      </div>

    </aside>

      ) : (
        <div className="relative text-white font-bold flex justify-center items-center w-fit h-30">
          <button
            type="button"
            className="bg-blue-500 cursor-pointer active:bg-blue-600 text-xl p-4 px-6 relative rounded-md"
            onClick={() => signIn("google")}
          >
            Iniciar con Google
          </button>
        </div>
      )}
    </div>
  )
}