/*eslint-diable*/
import { User } from './../../node_modules/next-auth/core/types.d';
import NextAuth from "next-auth"

declare module "next-auth" {
 interface User {
  user: {
    role: string,
    email: string,
    name: string
  },
  token: string
}
  interface Session {
    user: {
      role: string,
    email: string,
    name: string
    
    }
    
  }
}
declare module "next-auth/jwt" {
  interface JWT extends User {
    idToken?: string
  }
}