import { useState, useMemo } from "react";
import { ProductCard } from "../components/ProductCard";
import { CategoryFilter } from "../components/CategoryFilter";
import { getProductsWithOffers, products } from "../data/products";
import { isOfferActive } from "../lib/utils";
import { supermarkets } from "../data/supermarkets";

export function Offers() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get all products with active offers
  const productsWithOffers = useMemo(() => {
    return products.filter((p) => {
      if (p.offer) {
        return isOfferActive(p.offer);
      }
      return p.discount && p.discount > 0;
    });
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(productsWithOffers.map((p) => p.category));
    return Array.from(cats).sort();
  }, [productsWithOffers]);

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return productsWithOffers;
    return productsWithOffers.filter((p) => p.category === selectedCategory);
  }, [productsWithOffers, selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Special Offers & Sales</h1>
        <p className="text-muted-foreground">
          Don't miss out on these great deals! Limited time offers from our stores.
        </p>
      </div>

      {categories.length > 0 && (
        <div className="mb-6">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>
      )}

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          {selectedCategory ? `${selectedCategory} Offers` : "All Active Offers"}
        </h2>
        <span className="text-sm text-muted-foreground">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'offer' : 'offers'} available
        </span>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const supermarket = supermarkets.find((s) => s.id === product.supermarketId);
            return (
              <div key={product.id} className="relative">
                <ProductCard product={product} />
                {supermarket && (
                  <div className="mt-2 text-xs text-muted-foreground">
                    From: <span className="font-medium">{supermarket.name}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <div className="text-4xl mb-4">🎉</div>
          <p className="text-muted-foreground text-lg">
            {selectedCategory 
              ? `No active offers in ${selectedCategory} category.`
              : "No active offers at the moment."}
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            Check back soon for new deals!
          </p>
        </div>
      )}
    </div>
  );
}
