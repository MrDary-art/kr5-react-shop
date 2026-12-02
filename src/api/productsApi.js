import { products } from "../data/products";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProducts() {
  await wait(320);
  return products;
}

export async function getProductById(productId) {
  await wait(220);
  return products.find((product) => product.id === Number(productId)) ?? null;
}
