import { auth } from "@/src/auth";
import { prisma } from "@/lib/prisma";
import { PlayerProfile } from "@/app/types";
import TargetProfile from "../components/profile/TargetProfile";

export default async function DiscoverPage() {
  const session = await auth();

  if (!session?.user?.id) {
    return <div className="p-4 text-white">Debes iniciar sesión.</div>;
  }

  const usuarios : PlayerProfile[] = await prisma.playerProfile.findMany({
    orderBy: { createdAt: "desc" },
  });

  return <section className="min-w-[calc(100vw-16rem)] h-[calc(100vh-3rem)] overflow-y-auto py-6 px-3 pl-0 gap-10 flex flex-wrap justify-center text-white">
    {usuarios.map((usuario: PlayerProfile) => (
      <TargetProfile key={usuario.userId} usuario={usuario} />
    ))}
  </section>;
}