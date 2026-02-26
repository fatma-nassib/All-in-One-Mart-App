import { Link } from "react-router-dom";
import { Supermarket } from "../types";
import { formatPrice } from "../lib/utils";

interface SupermarketCardProps {
  supermarket: Supermarket;
}

export function SupermarketCard({ supermarket }: SupermarketCardProps) {
  const storeTypeLabels: Record<string, string> = {
    supermarket: "🛒 Supermarket",
    clothing: "👕 Clothing",
    shoes: "👟 Shoes",
    mixed: "🛍️ Mixed",
  };

  return (
    <Link
      to={`/supermarket/${supermarket.id}`}
      className="block p-6 border-2 rounded-2xl hover:shadow-2xl transition-all duration-500 bg-card hover:border-primary/50 hover-lift animate-fade-in group"
    >
      <div className="flex items-start space-x-4">
        <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-primary/20 group-hover:to-blue-500/20 transition-all duration-500 shadow-lg group-hover:shadow-xl group-hover:scale-110">
          <img
            src={supermarket.logo}
            alt={supermarket.name}
            className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">{supermarket.name}</h3>
            {supermarket.storeType && (
              <span className="text-xs bg-gradient-to-r from-primary/20 to-blue-500/20 text-primary px-3 py-1.5 rounded-full whitespace-nowrap font-semibold border border-primary/30 group-hover:from-primary/30 group-hover:to-blue-500/30 transition-all duration-300">
                {storeTypeLabels[supermarket.storeType]}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {supermarket.description}
          </p>
          {supermarket.location && (
            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
              <span>📍</span>
              <span>{supermarket.location}</span>
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 text-sm mb-2">
            <span className="flex items-center gap-1">
              <span className="text-yellow-500">⭐</span>
              <span className="font-medium">{supermarket.rating}</span>
            </span>
            <span className="flex items-center gap-1">
              <span>🚚</span>
              <span>{supermarket.deliveryTime}</span>
            </span>
            <span className="flex items-center gap-1">
              <span>💰</span>
              <span>{formatPrice(supermarket.deliveryFee)}</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Min. order: {formatPrice(supermarket.minOrder)}
          </p>
          {supermarket.openingHours && (
            <p className="text-xs text-muted-foreground mt-1">
              🕐 {supermarket.openingHours}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
