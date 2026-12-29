import { NextResponse } from "next/server";
import { auth } from "@/src/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado. Debes iniciar sesión." },
        { status: 401 }
      );
    }

    const usuarios = await prisma.playerProfile.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ usuarios }, { status: 200 });
  } catch (error) {
    console.error("Error al obtener los contactos:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}