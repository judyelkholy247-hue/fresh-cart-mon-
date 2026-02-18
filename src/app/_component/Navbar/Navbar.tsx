"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { LogOut } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const { count } = useCart(); 

  const firstName = session?.user?.name?.split(" ")[0] || "User";

  return (
    <nav className="bg-emerald-600 text-white shadow-md sticky top-0 z-50">
      <div className="container w-[90%] mx-auto p-3 flex flex-col lg:flex-row justify-between items-center gap-4">
        
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <Link href="/" className="text-2xl font-bold flex items-center gap-2 mr-2">
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="tracking-tighter">FreshCart</span>
          </Link>

          <ul className="flex items-center gap-5 text-sm font-medium">
            <li><Link href="/" className="hover:text-emerald-200 transition-colors">Home</Link></li>
            <li><Link href="/products" className="hover:text-emerald-200 transition-colors">Products</Link></li>
            <li><Link href="/categories" className="hover:text-emerald-200 transition-colors">Categories</Link></li>
            <li><Link href="/brands" className="hover:text-emerald-200 transition-colors">Brands</Link></li>
          </ul>
        </div>

        <div className="flex items-center gap-6">
          {session ? (
            <>
              <Link href="/wishlist" className="hover:text-emerald-200">
                <i className="fa-solid fa-heart text-xl text-red-100 hover:text-red-400 transition-colors"></i>
              </Link>

              <Link href="/cart" className="relative group">
                <i className="fa-solid fa-cart-plus text-xl text-emerald-100 group-hover:text-white transition-colors"></i>
                {count > 0 && (
                  <span className="absolute -top-2 -right-3 bg-white text-emerald-700 text-[10px] font-bold rounded-full size-5 flex items-center justify-center shadow-sm border border-emerald-100 animate-in fade-in zoom-in">
                    {count}
                  </span>
                )}
              </Link>

              <div className="flex items-center gap-4 border-l border-emerald-500 pl-4 ml-2">
                <span className="hidden md:inline text-sm font-semibold italic text-emerald-50">
                  Hi, {firstName}
                </span>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="bg-white text-emerald-700 hover:bg-red-50 hover:text-red-600 px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all"
                >
                  <LogOut size={14} />
                  Signout
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4 font-medium text-sm">
              <Link href="/login" className="hover:text-emerald-200">Login</Link>
              <Link href="/register" className="bg-emerald-700 hover:bg-emerald-800 px-4 py-2 rounded-lg transition-colors">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}