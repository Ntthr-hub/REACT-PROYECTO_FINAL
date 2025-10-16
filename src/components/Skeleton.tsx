import React from 'react';

export const CategorySkeleton: React.FC = () => {
  return (
    <div className="category-skeleton">
      <div className="skeleton-image"></div>
      <div className="skeleton-text"></div>
    </div>
  );
};

export const ProductSkeleton: React.FC = () => {
  return (
    <div className="product-skeleton">
      <div className="skeleton-image"></div>
      <div className="skeleton-text"></div>
      <div className="skeleton-text short"></div>
    </div>
  );
};