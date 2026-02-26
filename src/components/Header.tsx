import { Link } from "react-router-dom";
import { useBasket } from "../hooks/useBasket";
import { NavLink } from "./NavLink";
import { SearchBar } from "./SearchBar";

export function Header() {
  const { getItemCount } = useBasket();
  const itemCount = getItemCount();

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 shadow-sm">
      <div className="container flex h-18 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
            <span className="text-2xl">🛒</span>
          </div>
          <div>
            <span className="text-2xl font-black bg-gradient-to-r from-primary via-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-primary group-hover:via-blue-500 group-hover:to-purple-500 transition-all duration-300">
              All-In-One Mart
            </span>
            <span className="text-xs text-muted-foreground hidden sm:inline block">Tanzania</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center space-x-4">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/offers">Offers & Sales</NavLink>
        </nav>

        <div className="flex items-center space-x-4">
          <SearchBar />
          <Link
            to="/basket"
            className="relative flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-blue-600 text-white font-semibold hover:from-primary/90 hover:to-blue-600/90 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span>Basket</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white shadow-lg animate-bounce-subtle">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
