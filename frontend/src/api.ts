import { Product } from "./types";
import { PRODUCTS } from "./data/products";

// Если задан VITE_API_URL (например, при запуске через Docker) — берём товары и
// отправляем заказы на бэкенд. Иначе работаем автономно на встроенных данных
// (режим витрины на GitHub Pages).
const API = import.meta.env.VITE_API_URL as string | undefined;

export async function fetchProducts(): Promise<Product[]> {
  if (API) {
    try {
      const res = await fetch(`${API}/products`);
      if (res.ok) return (await res.json()) as Product[];
    } catch {
      // бэкенд недоступен — тихо откатываемся на встроенные данные
    }
  }
  return PRODUCTS;
}

export interface OrderPayload {
  customer: string;
  address: string;
  items: { id: number; qty: number }[];
  total: number;
}

export async function submitOrder(order: OrderPayload): Promise<{ ok: boolean; id?: number }> {
  if (API) {
    try {
      const res = await fetch(`${API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      if (res.ok) {
        const data = await res.json();
        return { ok: true, id: data.id };
      }
    } catch {
      // нет бэкенда — имитируем успешное оформление в демо-режиме
    }
  }
  return { ok: true };
}

export const hasBackend = Boolean(API);
