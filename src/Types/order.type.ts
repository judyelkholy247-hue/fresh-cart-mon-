
import { Product } from "./product.type";

export interface Order {
  _id: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  cartItems: {
    _id: string;
    count: number;
    price: number;
    product: Product;
  }[];
  shippingAddress: {
    details: string;
    phone: string;
    city: string;
  };
}

export interface TokenPayload {
  id: string;
  name: string;
  iat: number;
}