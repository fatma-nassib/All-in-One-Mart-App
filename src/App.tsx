import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BasketProvider } from "./context/BasketContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Index } from "./pages/Index";
import { Basket } from "./pages/Basket";
import { Offers } from "./pages/Offers";
import { SupermarketDetail } from "./pages/SupermarketDetail";
import { LearnMore } from "./pages/LearnMore";
import { NotFound } from "./pages/NotFound";

function App() {
  return (
    <BasketProvider>
      <FavoritesProvider>
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <div className="min-h-screen bg-background flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/basket" element={<Basket />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/learn-more" element={<LearnMore />} />
                <Route path="/supermarket/:id" element={<SupermarketDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </FavoritesProvider>
    </BasketProvider>
  );
}

export default App;
