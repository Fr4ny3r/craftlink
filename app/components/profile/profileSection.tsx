import { auth, signIn, signOut } from "@/src/auth" // O la ruta donde exportaste auth, signIn y signOut
import { prisma } from "@/lib/prisma"
import { colorProfile, EDITION_COLORS } from "../../types"
// import { useState } from "react"

import { Session } from "../../types"
import AddPost from "../Post/AddPost"
import CargarPost from "../Post/CargarPost"
import { SteveDiamondSprite } from "../SteveCanva"

export default async function ProfileSection() {
  const session = await auth()
  const usuario = await prisma.playerProfile.findUnique({
    where: { userId: session?.user?.id },
  })
  // const [isOnline, setIsOnline] = useState(usuario?.online || false)

  const toggleOnlineStatus = async () => {
              "use server"

              await prisma.playerProfile.update({
                where: { userId: session?.user?.id },
                data: { online: !usuario.online },
              })

    }
      const toggleHasMicStatus = async () => {
              "use server"

              await prisma.playerProfile.update({
                where: { userId: session?.user?.id },
                data: { hasMic: !usuario.hasMic },
              })

    }


  return (
    <div className="w-full">
      {session?.user ? (
        <>
        <div className="flex justify-between md:justify-between items-center gap-2 py-2 px-8 rounded-md w-full h-10 md:h-fit bg-[var(--surface)] border-2 border-[var(--surface2)]/30 rounded-2xl card-border p-4 gap-3 transition group">
          <p className="flex md:hidden gap-2 items-end"><span className="font-bold text-2xl">Hola, </span> {session.user.name?.split(" ")[0].toLocaleUpperCase()}</p>
          <div className="flex gap-4 items-center">
            <span className={`bg-${colorProfile[Math.floor(Math.random() * colorProfile.length)]}/10 border-1 border-gray-700 rounded-xl  flex items-center justify-center font-semibold text-white w-16 h-16 rounded-xl`}> {usuario.gamertag.slice(0, 2).toUpperCase()} </span>
          <span className="hidden md:flex flex-col gap-1">
            {session.user.name?.toLocaleUpperCase()}
            <p className="text-[12px] text-gray-400 flex items-center gap-2">
                <span className={`${usuario.hasMic ? 'bg-green-500/10 text-green-500 border-1 border-green-500' : 'bg-red-500/10 text-red-500 border-1 border-red-500'} rounded px-1.5 py-1.5`}>
                  <svg className="w-3.5 h-3.5 text-brand shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
                  </svg>
                </span>
                <span className={`${usuario.online ? 'bg-green-500/10 text-green-500 border-1 border-green-500 ' : 'bg-red-500/10 text-red-500 border-1 border-red-500'} font-semibold rounded px-1.5 py-0.5`}>{usuario?.online ? 'Online' : 'Offline'}</span>
                <span className={`${EDITION_COLORS[usuario?.edition || "CROSSPLAY"]} rounded px-1.5 py-0.5`}>{usuario?.edition}</span> 
            </p>
          </span>
          </div>
          <div className="scale-600 -translate-y-2 -translate-x-5 hidden lg:flex">
            <SteveDiamondSprite />
          </div>
        <div className="hidden md:flex flex-col text-[12px] gap-1 items-center">
          <form className=""
            action={async () => {
              "use server"
              await signOut()
            }}
          >
            <button type="submit" className="hidden md:flex bg-red-500/10 border-2 border-red-400 text-red-500 py-1.5 px-2 rounded-md font-semibold">Cerrar sesión</button>
          </form>
          <form className=""
            action={toggleOnlineStatus}
          >
            <button type="submit" className="hidden md:flex py-1 px-2 rounded-md font-bold" >Online</button>
          </form>
          <form className=""
            action={toggleHasMicStatus}
          >
            <button type="submit" className="hidden md:flex py-1.5 px-2 rounded-md font-bold" >Mic</button>
          </form>
        </div>
        </div>
        </>
      ) : (
        <div className="flex flex-col gap-2 p-4 rounded-md w-full">
        <form
          action={async () => {
            "use server"
            await signIn("google")
          }}
        >
            <p>Inicia sesión con Google para poder entrar</p>
          <button type="submit">Iniciar sesión con Google</button>
        </form>
        </div>
      )}
    </div>
  )
}