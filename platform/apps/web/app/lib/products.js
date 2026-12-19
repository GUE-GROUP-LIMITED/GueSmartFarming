export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export function normalizeProduct(product) {
  return {
    ...product,
    price: Number(product.price),
    stock: product.stock == null ? null : Number(product.stock),
    imageUrl: product.imageUrl || "/labels-optimized.jpg"
  };
}

export async function loadProducts() {
  const response = await fetch(`${API_BASE_URL}/api/ecommerce/products`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load the product catalog.");
  const products = await response.json();
  if (!Array.isArray(products)) throw new Error("The product catalog response was invalid.");
  return products.map(normalizeProduct);
}
