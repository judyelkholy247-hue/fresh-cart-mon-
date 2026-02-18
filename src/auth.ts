import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      role?: string;
    };
    token?: string;
  }
  interface User {
    token: string;
    user: {
      name: string;
      email: string;
      role: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    token?: string;
    user?: {
      name: string;
      email: string;
      role: string;
    };
  }
}

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login", 
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.user = user.user;
        token.token = user.token;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.user) {
        session.user = token.user;
        session.token = token.token; 
      }
      return session;
    },
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        try {
          const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
          });

          const data = await response.json();

      
          if (response.ok && data.message === "success") {
             const decoded = jwtDecode<{ id: string }>(data.token);
             return {
                id: decoded.id || "1",
                token: data.token,
                user: data.user,
             };
          }
          
          
          return null; 
        } catch (error) {
          console.error("Auth Error:", error);
          return null;
        }
      },
    }),
  ],
};