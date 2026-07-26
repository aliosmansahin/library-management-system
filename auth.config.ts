import type { NextAuthConfig } from "next-auth";

// Edge-safe kısım (middleware burada kullanılır) — Prisma/bcrypt gibi
// Node.js'e özel bağımlılıklar burada YOK, tam config `auth.ts` içinde.
export const authConfig: NextAuthConfig = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role: string }).role;
        token.id = user.id as string;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
};
