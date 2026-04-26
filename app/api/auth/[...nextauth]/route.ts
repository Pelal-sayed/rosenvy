import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"

const handler = NextAuth({
  providers: [
    // جوجل للعملاء
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    
    // الإيميل والباسوورد للأدمن
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email
        const password = credentials?.password
        
        if (!email || !password) return null

        if (
          email === process.env.ADMIN_EMAIL &&
          password === process.env.ADMIN_PASSWORD
        ) {
          return {
            id: "1",
            name: "Admin",
            email,
            role: "ADMIN",
          } as any
        }
        
        return null
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user, account }) {
      // لو جاي من جوجل
      if (account?.provider === "google") {
        token.role = "USER"
      }
      // لو جاي من الأدمن
      if (user) {
        token.role = (user as any).role || "USER"
      }
      const adminEmail = process.env.ADMIN_EMAIL
      if (adminEmail && token?.email === adminEmail) {
        token.role = "ADMIN"
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        ;(session.user as any).role = (token as any).role
      }
      return session
    },
  },
  pages: {
    signIn: "/admin/login", // دي للأدمن بس
  },
  secret: process.env.NEXTAUTH_SECRET,
})

export { handler as GET, handler as POST }