'use server';
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyToken() {
    const cookieStore = await cookies();
    
    const decodeToken = cookieStore.get("next-auth.session-token")?.value || 
                        cookieStore.get("__Secure-next-auth.session-token")?.value;

    if (!decodeToken) return null;

    try {
        const tokenData = await decode({
            token: decodeToken,
            secret: process.env.AUTH_SECRET as string,
        });

        return tokenData?.token; 
    } catch (error) {
        console.error("Token decoding failed:", error);
        return null;
    }
}