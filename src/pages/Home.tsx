import React, { useEffect, useState } from 'react';
import { CategoryCard } from '../components/CategoryCard';
import { CategorySkeleton } from '../components/Skeleton';
import { fetchCategories } from '../services/api';
import { Category } from '../types';

export const Home: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoading(true);
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        setError('Error al cargar las categorías');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="container">
      <h1 className="page-title">Categorías de Productos</h1>
      
      <div className="categories-grid">
        {loading
          ? Array.from({ length: 8 }).map((_, index) => (
              <CategorySkeleton key={index} />
            ))
          : categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
      </div>
    </div>
  );
};