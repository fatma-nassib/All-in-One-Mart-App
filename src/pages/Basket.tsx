import { Link } from "react-router-dom";
import { useBasket } from "../hooks/useBasket";
import { BasketItem } from "../components/BasketItem";
import { formatPrice } from "../lib/utils";
import { Sparkles, ShoppingCart, Check } from "lucide-react";

export function Basket() {
  const { items, getTotal, clearBasket, getItemCount, getTotalSavings } = useBasket();
  const total = getTotal();
  const itemCount = getItemCount();
  const totalSavings = getTotalSavings();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Your Shopping Basket</h1>
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-muted-foreground text-lg mb-2">Your basket is empty</p>
          <p className="text-muted-foreground text-sm mb-6">
            Add products from supermarkets to your basket to buy later
          </p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 font-medium transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Your Shopping Basket</h1>
        <span className="text-sm text-muted-foreground">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <BasketItem key={item.product.id} item={item} />
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="sticky top-20 p-6 border rounded-xl bg-card shadow-lg">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <ShoppingCart className="w-6 h-6" />
              Order Summary
            </h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items ({itemCount})</span>
                <span className="font-semibold">{formatPrice(total)}</span>
              </div>
              {totalSavings > 0 && (
                <div className="p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-green-700 dark:text-green-400 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Total Savings
                    </span>
                    <span className="text-lg font-bold text-green-700 dark:text-green-400">
                      {formatPrice(totalSavings)}
                    </span>
                  </div>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="text-muted-foreground">Calculated at checkout</span>
              </div>
              <div className="border-t pt-4 flex justify-between items-center">
                <span className="font-bold text-lg">Grand Total:</span>
                <span className="text-2xl font-black text-primary">{formatPrice(total)}</span>
              </div>
            </div>
            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
                <Check className="w-5 h-5" />
                Proceed to Checkout
              </button>
              <button
                onClick={clearBasket}
                className="w-full px-4 py-2 border-2 border-destructive/30 text-destructive rounded-lg hover:bg-destructive/10 font-semibold transition-colors"
              >
                Clear Basket
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-6 text-center">
              💡 Save products to buy when you visit the store
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
