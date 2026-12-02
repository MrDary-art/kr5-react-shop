import { products as legacyProducts } from "../../js/data.js";

const ratings = [4.9, 4.8, 5, 4.7, 4.8, 4.9, 4.6, 4.7, 4.9, 4.8, 5, 4.7];
const stock = [7, 3, 6, 0, 9, 2, 4, 8, 5, 10, 1, 6];

export const products = legacyProducts.map((product, index) => ({
  ...product,
  rating: ratings[index],
  stock: stock[index],
  available: stock[index] > 0
}));

export const categories = [
  { value: "all", label: "Все категории" },
  { value: "author", label: "Авторские" },
  { value: "mono", label: "Монобукеты" },
  { value: "composition", label: "Композиции" }
];

export const getProductStatus = (product) => {
  if (!product.available) return "Нет в наличии";
  if (product.stock < 5) return "Заканчивается";
  return "В наличии";
};
