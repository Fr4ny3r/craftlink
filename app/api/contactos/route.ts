import { NextResponse } from "next/server"
import { auth } from "@/src/auth"
import type { Session } from "next-auth"
import { prisma } from "@/lib/prisma";
import { Content } from "next/font/google";


export async function GET() {
    try {
        const session = await auth()

        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "No autorizado. Debes iniciar sesión." },
                { status: 401 }
            )
        }

        const userId = session.user.id;
        const usuarios = await prisma.User.findMany({
            orderBy: { createdAt: "desc" },
        })

        return NextResponse.json({ usuarios }, { status: 200 })
    } catch (error) {
        console.error("Error al obtener los contactos:", error)
        return NextResponse.json(
            { error: "Error interno del servidor" },
            { status: 500 }
        )
    }
}
