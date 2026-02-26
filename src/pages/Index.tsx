import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { SupermarketCard } from "../components/SupermarketCard";
import { supermarkets } from "../data/supermarkets";
import { products } from "../data/products";
import { Store, Package, Users, Award } from "lucide-react";

export function Index() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";
  const [selectedStoreType, setSelectedStoreType] = useState<string | null>(null);

  const storeTypes = useMemo(() => {
    const types = new Set(supermarkets.map((s) => s.storeType));
    return Array.from(types);
  }, []);

  const filteredSupermarkets = useMemo(() => {
    let filtered = supermarkets;

    // Filter by store type
    if (selectedStoreType) {
      filtered = filtered.filter((market) => market.storeType === selectedStoreType);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (market) =>
          market.name.toLowerCase().includes(searchQuery) ||
          market.description.toLowerCase().includes(searchQuery) ||
          market.categories.some((cat) => cat.toLowerCase().includes(searchQuery)) ||
          market.location?.toLowerCase().includes(searchQuery)
      );
    }

    return filtered;
  }, [searchQuery, selectedStoreType]);

  const storeTypeLabels: Record<string, string> = {
    supermarket: "🛒 Supermarkets & Grocery",
    clothing: "👕 Clothing Stores",
    shoes: "👟 Shoe Stores",
    mixed: "🛍️ Mixed Stores",
  };

  const totalProducts = products.length;
  const totalStores = supermarkets.length;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div 
        className="relative py-24 md:py-32 mb-16 overflow-hidden animate-fade-in"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1400&h=500&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-blue-600/90 to-purple-600/85 animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-slide-up">
            <div className="inline-block mb-6 px-6 py-3 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold text-white shadow-lg animate-float">
              ✨ Welcome to the Future of Shopping
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 text-white leading-tight drop-shadow-2xl animate-scale-in">
              Shop Smarter Today
            </h1>
            <p className="text-xl md:text-2xl text-white/95 mb-10 leading-relaxed max-w-2xl mx-auto animate-slide-up">
              Discover the best deals on everything you need from all Tanzania supermarkets. Compare, save, and shop smarter.
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-slide-up">
              <Link
                to="/"
                className="px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl font-bold text-lg shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-110 hover:-translate-y-1 animate-bounce-subtle"
              >
                SHOP NOW
              </Link>
              <Link
                to="/learn-more"
                className="px-10 py-5 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-2 border-white/30 rounded-xl font-bold text-lg transition-all transform hover:scale-110 hover:-translate-y-1 shadow-lg"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { 
              icon: <Store className="w-10 h-10" />, 
              number: `${totalStores}+`, 
              label: 'Supermarkets',
              gradient: 'from-blue-500 to-indigo-600',
              delay: '0ms'
            },
            { 
              icon: <Package className="w-10 h-10" />, 
              number: `${totalProducts}+`, 
              label: 'Products',
              gradient: 'from-pink-500 to-rose-600',
              delay: '100ms'
            },
            { 
              icon: <Users className="w-10 h-10" />, 
              number: '50K+', 
              label: 'Happy Shoppers',
              gradient: 'from-cyan-500 to-blue-600',
              delay: '200ms'
            },
            { 
              icon: <Award className="w-10 h-10" />, 
              number: '24/7', 
              label: 'Support',
              gradient: 'from-green-500 to-emerald-600',
              delay: '300ms'
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-card border-2 rounded-2xl p-8 text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 animate-slide-up hover-lift"
              style={{ animationDelay: stat.delay }}
            >
              <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-r ${stat.gradient} text-white mb-5 shadow-xl animate-float`} style={{ animationDelay: `${idx * 0.2}s` }}>
                {stat.icon}
              </div>
              <div className="text-5xl font-black mb-3 bg-gradient-to-r from-primary via-blue-600 to-purple-600 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 pb-8">

      {/* Store Type Filter */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Filter by Store Type</h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedStoreType(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedStoreType === null
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            All Stores
          </button>
          {storeTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedStoreType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedStoreType === type
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {storeTypeLabels[type] || type}
            </button>
          ))}
        </div>
      </div>

      {searchQuery && (
        <p className="mb-4 text-sm text-muted-foreground">
          Found {filteredSupermarkets.length} {filteredSupermarkets.length === 1 ? 'store' : 'stores'} for "{searchQuery}"
        </p>
      )}

      {selectedStoreType && (
        <p className="mb-4 text-sm text-muted-foreground">
          Showing {filteredSupermarkets.length} {storeTypeLabels[selectedStoreType]?.toLowerCase() || selectedStoreType}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredSupermarkets.map((supermarket, idx) => (
          <div 
            key={supermarket.id}
            className="animate-slide-up"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <SupermarketCard supermarket={supermarket} />
          </div>
        ))}
      </div>

      {filteredSupermarkets.length === 0 && (
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <p className="text-muted-foreground text-lg">No stores found.</p>
          <p className="text-muted-foreground text-sm mt-2">
            Try adjusting your search or filters.
          </p>
        </div>
      )}
      </div>
    </div>
  );
}
