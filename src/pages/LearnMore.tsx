import { useState } from "react";
import { supermarkets } from "../data/supermarkets";
import { formatPrice } from "../lib/utils";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Globe, 
  Facebook, 
  Instagram, 
  Twitter,
  Store,
  CreditCard,
  Truck,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

export function LearnMore() {
  const [selectedStore, setSelectedStore] = useState<string | null>(null);

  const storeTypeLabels: Record<string, string> = {
    supermarket: "🛒 Supermarket",
    clothing: "👕 Clothing Store",
    shoes: "👟 Shoe Store",
    mixed: "🛍️ Mixed Store",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-primary via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Store Information
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive information about all our partner stores and supermarkets in Tanzania
          </p>
        </div>

        {/* Store Selection */}
        <div className="mb-8">
          <label className="block text-sm font-semibold mb-3 text-foreground">
            Select a Store to View Details
          </label>
          <select
            value={selectedStore || ""}
            onChange={(e) => setSelectedStore(e.target.value || null)}
            className="w-full md:w-96 px-4 py-3 rounded-xl border-2 border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
          >
            <option value="">All Stores</option>
            {supermarkets.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name} - {store.location || "Dar es Salaam"}
              </option>
            ))}
          </select>
        </div>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {supermarkets
            .filter((store) => !selectedStore || store.id === selectedStore)
            .map((store, idx) => (
              <div
                key={store.id}
                className="bg-card border-2 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover-lift animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Store Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <img
                      src={store.logo}
                      alt={store.name}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h2 className="text-2xl font-bold text-foreground">{store.name}</h2>
                      {store.storeType && (
                        <span className="text-xs bg-gradient-to-r from-primary/20 to-blue-500/20 text-primary px-3 py-1.5 rounded-full font-semibold border border-primary/30">
                          {storeTypeLabels[store.storeType]}
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground mb-3">{store.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-yellow-500">
                        <span>⭐</span>
                        <span className="font-bold text-foreground">{store.rating}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Basic Information */}
                <div className="space-y-4 mb-6">
                  {store.location && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-muted-foreground mb-1">Location</p>
                        <p className="text-foreground">{store.location}</p>
                        {store.address && (
                          <p className="text-sm text-muted-foreground mt-1">{store.address}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {store.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-muted-foreground mb-1">Phone</p>
                        <a
                          href={`tel:${store.phone}`}
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          {store.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {store.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-muted-foreground mb-1">Email</p>
                        <a
                          href={`mailto:${store.email}`}
                          className="text-foreground hover:text-primary transition-colors break-all"
                        >
                          {store.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {store.openingHours && (
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-muted-foreground mb-1">Opening Hours</p>
                        <p className="text-foreground">{store.openingHours}</p>
                      </div>
                    </div>
                  )}

                  {store.website && (
                    <div className="flex items-start gap-3">
                      <Globe className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-muted-foreground mb-1">Website</p>
                        <a
                          href={store.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground hover:text-primary transition-colors break-all"
                        >
                          {store.website}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Branches */}
                {store.branches && store.branches.length > 0 && (
                  <Accordion type="single" collapsible className="mb-6">
                    <AccordionItem value="branches" className="border-0">
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex items-center gap-2">
                          <Store className="w-5 h-5 text-primary" />
                          <span className="font-semibold">Branches ({store.branches.length})</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-4">
                          {store.branches.map((branch, idx) => (
                            <div
                              key={idx}
                              className="bg-muted/50 rounded-xl p-4 border border-border"
                            >
                              <h4 className="font-bold text-foreground mb-3">{branch.name}</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex items-start gap-2">
                                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                  <span className="text-muted-foreground">{branch.address}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                                  <a
                                    href={`tel:${branch.phone}`}
                                    className="text-foreground hover:text-primary transition-colors"
                                  >
                                    {branch.phone}
                                  </a>
                                </div>
                                {branch.email && (
                                  <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                                    <a
                                      href={`mailto:${branch.email}`}
                                      className="text-foreground hover:text-primary transition-colors break-all"
                                    >
                                      {branch.email}
                                    </a>
                                  </div>
                                )}
                                {branch.openingHours && (
                                  <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                                    <span className="text-muted-foreground">{branch.openingHours}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                )}

                {/* Delivery & Order Info */}
                <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-muted/30 rounded-xl">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Delivery Time</p>
                    <p className="text-foreground font-medium">{store.deliveryTime}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Delivery Fee</p>
                    <p className="text-foreground font-medium">{formatPrice(store.deliveryFee)}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Minimum Order</p>
                    <p className="text-foreground font-medium">{formatPrice(store.minOrder)}</p>
                  </div>
                </div>

                {/* Social Media */}
                {store.socialMedia && (
                  <div className="flex items-center gap-3 mb-6">
                    <p className="text-sm font-semibold text-muted-foreground">Follow us:</p>
                    <div className="flex gap-2">
                      {store.socialMedia.facebook && (
                        <a
                          href={store.socialMedia.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 flex items-center justify-center text-blue-500 transition-colors"
                        >
                          <Facebook className="w-5 h-5" />
                        </a>
                      )}
                      {store.socialMedia.instagram && (
                        <a
                          href={store.socialMedia.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-pink-500/10 hover:bg-pink-500/20 flex items-center justify-center text-pink-500 transition-colors"
                        >
                          <Instagram className="w-5 h-5" />
                        </a>
                      )}
                      {store.socialMedia.twitter && (
                        <a
                          href={store.socialMedia.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 flex items-center justify-center text-sky-500 transition-colors"
                        >
                          <Twitter className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Payment Methods */}
                {store.paymentMethods && store.paymentMethods.length > 0 && (
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Payment Methods
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {store.paymentMethods.map((method, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-xs font-medium"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Policies */}
                {(store.returnPolicy || store.shippingPolicy) && (
                  <Accordion type="single" collapsible>
                    {store.returnPolicy && (
                      <AccordionItem value="return" className="border-0">
                        <AccordionTrigger className="hover:no-underline text-sm">
                          Return Policy
                        </AccordionTrigger>
                        <AccordionContent className="text-sm text-muted-foreground">
                          {store.returnPolicy}
                        </AccordionContent>
                      </AccordionItem>
                    )}
                    {store.shippingPolicy && (
                      <AccordionItem value="shipping" className="border-0">
                        <AccordionTrigger className="hover:no-underline text-sm">
                          <div className="flex items-center gap-2">
                            <Truck className="w-4 h-4" />
                            Shipping Policy
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="text-sm text-muted-foreground">
                          {store.shippingPolicy}
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  </Accordion>
                )}

                {/* View Products Button */}
                <Link
                  to={`/supermarket/${store.id}`}
                  className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl font-bold text-center hover:from-primary/90 hover:to-blue-600/90 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl block"
                >
                  View Products
                </Link>
              </div>
            ))}
        </div>

        {/* Info Section */}
        <div className="bg-card border-2 rounded-2xl p-8 mb-8 animate-fade-in">
          <h2 className="text-3xl font-bold mb-6 text-foreground">About All-In-One Mart</h2>
          <div className="prose prose-sm max-w-none text-muted-foreground space-y-4">
            <p>
              All-In-One Mart is Tanzania's premier shopping platform, connecting you with the best stores and supermarkets across Dar es Salaam and beyond. We make it easy to compare prices, find the best deals, and shop from your favorite stores all in one place.
            </p>
            <p>
              Our platform features a wide range of stores including supermarkets, clothing stores, shoe shops, and specialty retailers. Each store provides detailed information about their products, pricing, delivery options, and store locations.
            </p>
            <p>
              For any inquiries or support, please contact us through the store's direct contact information provided above, or reach out to our customer service team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
