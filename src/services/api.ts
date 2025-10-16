import { Category, ProductsResponse } from '../types';

const BASE_URL = 'https://dummyjson.com';

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) throw new Error('Error al cargar categorías');
  return response.json();
};

export const fetchProductsByCategory = async (
  slug: string,
  limit: number = 12,
  skip: number = 0
): Promise<ProductsResponse> => {
  const response = await fetch(
    `${BASE_URL}/products/category/${slug}?limit=${limit}&skip=${skip}`
  );
  if (!response.ok) throw new Error('Error al cargar productos');
  return response.json();
};