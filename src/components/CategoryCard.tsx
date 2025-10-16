import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/productos/categoria/${category.slug}`);
  };

  // Imagen placeholder basada en la categoría
  const imageUrl = `https://cdn.dummyjson.com/products/images/${category.slug}/1.png`;

  return (
    <div className="category-card" onClick={handleClick}>
      <div className="category-image">
        <img 
          src={imageUrl} 
          alt={category.name}
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/300x200?text=' + category.name;
          }}
        />
      </div>
      <h3>{category.name}</h3>
    </div>
  );
};