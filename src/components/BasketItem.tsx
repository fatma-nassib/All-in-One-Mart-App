import { BasketItem as BasketItemType } from "../types";
import { useBasket } from "../hooks/useBasket";
import { formatPrice, isOfferActive, getProductImage } from "../lib/utils";
import { Trash2, Plus, Minus, Sparkles } from "lucide-react";

interface BasketItemProps {
  item: BasketItemType;
}

export function BasketItem({ item }: BasketItemProps) {
  const { updateQuantity, removeItem } = useBasket();
  
  const activeOffer = item.product.offer && isOfferActive(item.product.offer);
  const discount = activeOffer 
    ? item.product.offer!.discount 
    : item.product.discount || 0;
  
  const finalPrice = discount > 0
    ? item.product.price * (1 - discount / 100)
    : item.product.price;
  
  const originalPrice = item.product.originalPrice || item.product.price;
  const itemTotal = finalPrice * item.quantity;
  const originalTotal = originalPrice * item.quantity;
  const savings = originalTotal - itemTotal;

  const productImage = item.product.image && item.product.image !== '/placeholder.svg'
    ? item.product.image
    : getProductImage(item.product.category, parseInt(item.product.id.slice(1)) || 0);

  return (
    <div className="flex items-center gap-4 p-4 border rounded-xl bg-card hover:shadow-lg transition-all group">
      <div className="w-20 h-20 bg-muted rounded-xl flex-shrink-0 overflow-hidden">
        <img
          src={productImage}
          alt={item.product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-foreground mb-1 line-clamp-1">{item.product.name}</h3>
        {item.product.brand && (
          <p className="text-xs text-muted-foreground mb-1">{item.product.brand}</p>
        )}
        {item.product.unit && (
          <p className="text-xs text-muted-foreground mb-2">{item.product.unit}</p>
        )}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-foreground">
            {formatPrice(finalPrice)} each
          </span>
          {discount > 0 && originalPrice > finalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(originalPrice)}
            </span>
          )}
          {activeOffer && (
            <span className="text-xs bg-sale/20 text-sale px-2 py-0.5 rounded-md font-semibold">
              {item.product.offer!.label || "Sale"}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center border rounded-lg overflow-hidden">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            className="w-9 h-9 flex items-center justify-center hover:bg-accent transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-12 text-center font-bold">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            className="w-9 h-9 flex items-center justify-center hover:bg-accent transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="text-right min-w-[140px]">
          <p className="font-bold text-lg text-foreground">{formatPrice(itemTotal)}</p>
          {savings > 0 && (
            <p className="text-xs text-green-600 font-semibold flex items-center gap-1 justify-end">
              <Sparkles className="w-3 h-3" />
              Save {formatPrice(savings)}
            </p>
          )}
        </div>
        <button
          onClick={() => removeItem(item.product.id)}
          className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
          aria-label="Remove item"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
