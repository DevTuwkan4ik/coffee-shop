export type Category = "beans" | "ground" | "capsules" | "accessories";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number; // в рублях
  category: Category;
  emoji: string;
  accent: string; // цвет фона карточки
}

export interface CartItem {
  product: Product;
  qty: number;
}

export const CATEGORIES: { id: Category | "all"; title: string }[] = [
  { id: "all", title: "Все" },
  { id: "beans", title: "Зерно" },
  { id: "ground", title: "Молотый" },
  { id: "capsules", title: "Капсулы" },
  { id: "accessories", title: "Аксессуары" },
];
