import ProfileSection from "../components/profile/profileSection";
import { EDITION_COLORS, STYLE_COLORS, colorProfile } from "../types";
import { auth } from "@/src/auth";
import { prisma } from "@/lib/prisma";
import { PlayerProfile } from "../types";
import TargetProfile from "../components/profile/TargetProfile";

export default async function ProfilePage() {
    const session = await auth();

    if (!session?.user?.id) {
        return <div className="p-4 text-white">Debes iniciar sesión.</div>;
    }

    const usuario = await prisma.playerProfile.findUnique({
        where: { userId: session.user.id },
    });

    
    return (
    <section className="relative flex flex-row flex-wrap items-start justify-start gap-4 p-4 w-full h-fit text-white">
        
        <ProfileSection />
        {usuario ? session.user?.id === usuario.userId && (
        <div className="w-full flex justify-between border border-[var(--surface)] rounded-lg px-12 py-8">
        <p className=" flex-1 mr-12">{usuario.bio ? usuario.bio : "Sin biografía"}</p>
            <span className="relative">
                <button className="absolute gap-2 text-2xl font-bold opacity-0 flex justify-center items-center z-10 left-0 top-0 w-full h-full rounded-2xl hover:bg-black/30 cursor-pointer hover:border-2 hover:opacity-100 hover:border-white hover:backdrop-blur-[2px] transition duration-200">
                <p>Editar</p>
                |
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-edit"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" /><path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415" /><path d="M16 5l3 3" /></svg>
                </button>
                <TargetProfile usuario={usuario as PlayerProfile} />                
            </span>
        </div>
        ) : null}
    </section>
    ) 
}