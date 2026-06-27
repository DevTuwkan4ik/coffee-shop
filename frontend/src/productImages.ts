// Изображения товаров импортируем как ассеты — Vite сам подставит хешированные пути
// и учтёт base (и для GitHub Pages, и для Docker). Ключ — id товара.
import img1 from "./assets/products/1.jpg";
import img2 from "./assets/products/2.jpg";
import img3 from "./assets/products/3.jpg";
import img4 from "./assets/products/4.jpg";
import img5 from "./assets/products/5.jpg";
import img6 from "./assets/products/6.jpg";
import img7 from "./assets/products/7.jpg";
import img8 from "./assets/products/8.jpg";

export const PRODUCT_IMAGES: Record<number, string> = {
  1: img1,
  2: img2,
  3: img3,
  4: img4,
  5: img5,
  6: img6,
  7: img7,
  8: img8,
};
