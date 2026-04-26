import { withAuth } from "next-auth/middleware"

export default withAuth(
  function middleware(req) {
    console.log("PROXY TOKEN:", req.nextauth.token)
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        console.log("PROXY TOKEN:", {
          hasToken: !!token,
          role: (token as any)?.role,
          email: (token as any)?.email,
        })
        
        const { pathname } = req.nextUrl
        
        if (pathname === "/admin/login") return true
        if (pathname.startsWith("/admin")) {
          return (token as any)?.role === "ADMIN"
        }
        return !!token
      },
    },
    pages: {
      signIn: "/admin/login",
    },
  }
)

export const config = {
  matcher: ["/admin/:path*"]
}