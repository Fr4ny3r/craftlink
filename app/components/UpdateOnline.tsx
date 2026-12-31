import { auth } from "@/src/auth";
import { prisma } from "@/lib/prisma";



export const UpdateOnline = async () => {
  const session = await auth();

  const usuario = await prisma.playerProfile.findUnique({
    where: { userId: session?.user?.id },
    update: { online: true },
  });

    return (
        {usuario}
    )   

}