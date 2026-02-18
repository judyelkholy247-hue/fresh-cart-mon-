"use client";
import { createContext, useEffect, useState, useContext, ReactNode, useCallback } from "react";
import { getUserCart } from "@/CartActions/getUserCart.action";

interface CartContextType {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
  getLoggedUserCart: () => Promise<void>;
}

export const CartContext = createContext<CartContextType | null>(null);

interface CartProviderProps {
  children: ReactNode;
}

export function CartContextProvider({ children }: CartProviderProps) {
  const [count, setCount] = useState<number>(0);
  const getLoggedUserCart = useCallback(async (): Promise<void> => {
    try {
      const res = await getUserCart();
      if (res?.status === "success") {
        setCount(res.numOfCartItems || 0);
      }
    } catch (error) {
      console.error("Cart Context Error:", error);
    }
  }, []);

  useEffect(() => {
    getLoggedUserCart();
  }, [getLoggedUserCart]);

  return (
    <CartContext.Provider value={{ count, setCount, getLoggedUserCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartContextProvider");
  }
  return context;
};