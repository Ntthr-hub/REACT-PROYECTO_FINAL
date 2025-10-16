import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductSkeleton } from '../components/Skeleton';
import { Pagination } from '../components/Pagination';
import { fetchProductsByCategory } from '../services/api';
import { Product } from '../types';

export const ProductsByCategory: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  
  const itemsPerPage = 12;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  useEffect(() => {
    const loadProducts = async () => {
      if (!slug) return;
      
      try {
        setLoading(true);
        const skip = (currentPage - 1) * itemsPerPage;
        const data = await fetchProductsByCategory(slug, itemsPerPage, skip);
        setProducts(data.products);
        setTotalProducts(data.total);
      } catch (err) {
        setError('Error al cargar los productos');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [slug, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="container">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Volver a categorías
      </button>
      
      <h1 className="page-title">
        {slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : 'Productos'}
      </h1>
      
      <div className="products-grid">
        {loading
          ? Array.from({ length: 12 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          : products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>

      {!loading && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};