import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { supermarkets } from "../data/supermarkets";
import { getProductsBySupermarket } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { CategoryFilter } from "../components/CategoryFilter";
import { formatPrice } from "../lib/utils";
import { ArrowLeft } from "lucide-react";

export function SupermarketDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const supermarket = supermarkets.find((m) => m.id === id);

  const products = useMemo(() => {
    if (!id) return [];
    return getProductsBySupermarket(id);
  }, [id]);

  const categories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return Array.from(cats).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  if (!supermarket) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">Supermarket Not Found</h1>
        <p className="text-muted-foreground">The supermarket you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Back to Stores</span>
      </button>

      <div className="mb-8">
        <div className="flex items-start space-x-6 mb-6">
          <img
            src={supermarket.logo}
            alt={supermarket.name}
            className="w-24 h-24 object-contain"
          />
          <div>
            <h1 className="text-4xl font-bold mb-2">{supermarket.name}</h1>
            <p className="text-muted-foreground mb-4">{supermarket.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <span className="text-yellow-500">⭐</span>
                <span className="font-medium">{supermarket.rating}</span>
              </span>
              {supermarket.location && (
                <span className="flex items-center gap-1">
                  <span>📍</span>
                  <span>{supermarket.location}</span>
                </span>
              )}
              <span className="flex items-center gap-1">
                <span>🚚</span>
                <span>{supermarket.deliveryTime}</span>
              </span>
              <span className="flex items-center gap-1">
                <span>💰</span>
                <span>{formatPrice(supermarket.deliveryFee)} delivery</span>
              </span>
              <span className="flex items-center gap-1">
                <span>📦</span>
                <span>Min. order: {formatPrice(supermarket.minOrder)}</span>
              </span>
              {supermarket.openingHours && (
                <span className="flex items-center gap-1">
                  <span>🕐</span>
                  <span>{supermarket.openingHours}</span>
                </span>
              )}
            </div>
            {supermarket.storeType && (
              <div className="mt-2">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                  {supermarket.storeType === 'supermarket' && '🛒 Supermarket'}
                  {supermarket.storeType === 'clothing' && '👕 Clothing Store'}
                  {supermarket.storeType === 'shoes' && '👟 Shoe Store'}
                  {supermarket.storeType === 'mixed' && '🛍️ Mixed Store'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {categories.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Filter by Category</h2>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>
      )}

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Products {selectedCategory && `- ${selectedCategory}`}
        </h2>
        <span className="text-sm text-muted-foreground">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
        </span>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <p className="text-muted-foreground text-lg">
            {selectedCategory 
              ? `No products found in ${selectedCategory} category.`
              : "No products available at this store."}
          </p>
        </div>
      )}
    </div>
  );
}
