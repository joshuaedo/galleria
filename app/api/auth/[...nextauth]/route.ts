import type { NextAuthOptions } from "next-auth/index"
import NextAuth from "next-auth/next"
import GoogleProvider from "next-auth/providers/google"

// Google only knows this site by its old address, which now forwards here.
// Vercel would make NextAuth use the new one, and Google would refuse the sign-in.
if (process.env.VERCEL) {
  delete process.env.VERCEL
  process.env.NEXTAUTH_URL = "https://galleria.joshuaedo.com"
}

const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ token, session }: any) {
      if (token) {
        session.user.id = token.id
        session.user.name = token.name
        session.user.email = token.email
        session.user.username = token.username
        session.user.image = token?.picture
      }

      return session
    },
    redirect() {
      return "/"
    },
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
