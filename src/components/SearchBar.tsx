import { useState, useMemo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { products } from "../data/products";
import { supermarkets } from "../data/supermarkets";
import { getProductImage, formatPrice } from "../lib/utils";
import { Product } from "../types";

export function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    
    const query = searchQuery.toLowerCase();
    const matchingProducts = products
      .filter((product) => {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesBrand = product.brand?.toLowerCase().includes(query);
        const matchesSubCategory = product.subCategory?.toLowerCase().includes(query);
        return matchesName || matchesCategory || matchesBrand || matchesSubCategory;
      })
      .slice(0, 8)
      .map((product) => {
        const supermarket = supermarkets.find((s) => s.id === product.supermarketId);
        return { product, supermarket };
      });

    return matchingProducts;
  }, [searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsOpen(false);
    }
  };

  const handleProductClick = (product: Product) => {
    navigate(`/supermarket/${product.supermarketId}`);
    setSearchQuery("");
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="flex-1 max-w-md relative">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search across all supermarkets..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsOpen(e.target.value.length >= 2);
            }}
            onFocus={() => {
              if (searchQuery.length >= 2) setIsOpen(true);
            }}
            className="w-full px-4 py-2 pl-10 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </form>

      {/* Search Results Dropdown */}
      {isOpen && searchResults.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          <div className="p-2 border-b">
            <p className="text-xs font-semibold text-primary uppercase tracking-wide">
              Found {searchResults.length} product{searchResults.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="divide-y">
            {searchResults.map(({ product, supermarket }) => (
              <div
                key={product.id}
                onClick={() => handleProductClick(product)}
                className="p-3 hover:bg-accent cursor-pointer transition-colors flex gap-3 items-center"
              >
                <img
                  src={getProductImage(product.category, parseInt(product.id.slice(1)) || 0)}
                  alt={product.name}
                  className="w-16 h-16 rounded-md object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{product.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {supermarket && (
                      <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium">
                        {supermarket.name}
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">{product.category}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">{formatPrice(product.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
