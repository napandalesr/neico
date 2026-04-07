import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import jwt from "jsonwebtoken";

export const authOptions = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { user: any; token: any }) {
      const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET ?? "";
      if (user) {
        token.backendToken = jwt.sign(
          {
            sub: user.id,
            email: user.email,
          },
          NEXTAUTH_SECRET,
          { expiresIn: "1d" }
        );
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      session.accessToken = token.backendToken;
      return session;
    },
    async redirect({ url, baseUrl }: { url: any; baseUrl: string }) {
      return `${baseUrl}/descubrir`;
    },
  },
  pages: {
    signIn: "/auth",
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
