import { Product } from "../types";
import { useBasket } from "../hooks/useBasket";
import { useFavorites } from "../context/FavoritesContext";
import { formatPrice, isOfferActive, formatDateShort, getProductImage } from "../lib/utils";
import { StarRating } from "./StarRating";
import { Heart, TrendingUp, Tag, Sparkles } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useBasket();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);
  const activeOffer = product.offer && isOfferActive(product.offer);
  const discount = activeOffer ? product.offer!.discount : product.discount || 0;
  const finalPrice = discount > 0
    ? product.price * (1 - discount / 100)
    : product.price;
  const originalPrice = product.originalPrice || product.price;
  const savings = activeOffer || discount > 0 ? originalPrice - finalPrice : 0;
  const productImage = product.image && product.image !== '/placeholder.svg' 
    ? product.image 
    : getProductImage(product.category, parseInt(product.id.slice(1)) || 0);

  const handleAddToBasket = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, quantity);
    setQuantity(1);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  return (
    <div className="group border rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500 bg-card hover:scale-[1.03] animate-fade-in hover-lift">
      <div className="relative aspect-square bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
        <img
          src={productImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-2">
          {activeOffer && (
            <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-lg">
              <Tag size={12} />
              {product.offer!.label || "SALE"}
            </span>
          )}
          {product.trending && (
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-lg">
              <TrendingUp size={12} />
              HOT
            </span>
          )}
          {product.featured && !activeOffer && !product.trending && (
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-2 py-1 rounded-md text-xs font-bold shadow-lg">
              FEATURED
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-2 right-2 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-all shadow-lg hover:scale-110"
          aria-label="Add to favorites"
        >
          <Heart
            size={18}
            className={isFavorite(product.id) ? "fill-red-500 text-red-500" : "text-gray-600"}
          />
        </button>

        {/* Stock Indicator */}
        {product.stock !== undefined && (
          <div className={`absolute bottom-2 right-2 px-2 py-1 rounded-md text-xs font-bold shadow-lg backdrop-blur-sm ${
            product.stock < 10
              ? "bg-red-500/90 text-white"
              : "bg-green-500/90 text-white"
          }`}>
            {product.stock < 10 ? `Only ${product.stock} left!` : `${product.stock} in stock`}
          </div>
        )}

        {/* Discount Badge */}
        {(discount > 0 || activeOffer) && (
          <span className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded-md text-xs font-bold shadow-lg z-0">
            -{discount}%
          </span>
        )}
      </div>

      <div className="p-4">
        {/* Category Badge */}
        <span className="inline-block bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-semibold mb-2">
          {product.category}
        </span>

        {product.brand && (
          <p className="text-xs text-muted-foreground mb-1 font-medium">{product.brand}</p>
        )}
        
        <h3 className="font-bold mb-1 text-foreground line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
        
        {product.subCategory && (
          <p className="text-xs text-muted-foreground mb-1">{product.subCategory}</p>
        )}

        {/* Star Rating */}
        {product.rating !== undefined && (
          <div className="mb-2">
            <StarRating rating={product.rating} size={14} showNumber={true} />
          </div>
        )}

        {product.unit && (
          <p className="text-xs text-muted-foreground mb-2">{product.unit}</p>
        )}

        {activeOffer && product.offer && (
          <div className="mb-2 p-2 bg-muted rounded-md text-xs">
            <p className="text-muted-foreground flex items-center gap-1">
              <Tag size={12} />
              Offer: {formatDateShort(product.offer.startDate)} - {formatDateShort(product.offer.endDate)}
            </p>
          </div>
        )}

        {/* Price Section */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold text-foreground">{formatPrice(finalPrice)}</span>
            {(discount > 0 || activeOffer) && originalPrice > finalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>
          {savings > 0 && (
            <div className="flex items-center gap-1 text-xs text-green-600 font-semibold">
              <Sparkles size={12} />
              Save {formatPrice(savings)}
            </div>
          )}
        </div>

        {/* Quantity and Add to Cart */}
        <div className="flex items-center gap-2">
          <div className="flex items-center border rounded-md overflow-hidden">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setQuantity(Math.max(1, quantity - 1));
              }}
              className="px-2 py-1 hover:bg-muted transition-colors"
              disabled={quantity <= 1}
            >
              −
            </button>
            <span className="px-3 py-1 min-w-[2rem] text-center font-semibold">{quantity}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setQuantity(quantity + 1);
              }}
              className="px-2 py-1 hover:bg-muted transition-colors"
            >
              +
            </button>
          </div>
          <button
            onClick={handleAddToBasket}
            disabled={!product.inStock}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold transition-colors"
          >
            {product.inStock ? `Add ${quantity > 1 ? `(${quantity})` : ''}` : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}
