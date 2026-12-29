import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  trustHost: true,
  events: {
    async createUser({ user }) {
      if (!user.id) return;

      await prisma.playerProfile.upsert({
        where: { userId: user.id },
        update: {},
        create: {
          userId: user.id,
          gamertag: user.name ?? "Player",
          edition: "CROSSPLAY",
          mcVersion: ["Latest"],
          region: "LATAM",
          playStyles: ["vanilla"],
          timezone: "UTC-4",
          activeHours: [19, 20, 21, 22],
        },
      });
    },
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id ?? token.sub) as string;
      }
      return session;
    },
  },
});