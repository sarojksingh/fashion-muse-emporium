import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingBag, Search, User, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm">
      <div className="fashion-section flex items-center justify-between h-16 md:h-20">
        {/* Mobile menu */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 -ml-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Left links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#women" className="fashion-link">Women</a>
          <a href="#men" className="fashion-link">Men</a>
          <a href="#accessories" className="fashion-link">Accessories</a>
        </div>

        {/* Logo */}
        <Link to="/" className="font-serif text-xl md:text-2xl font-semibold tracking-tight absolute left-1/2 -translate-x-1/2">
          MAISON
        </Link>

        {/* Right icons */}
        <div className="flex items-center gap-3">
          <button className="p-2 transition-opacity hover:opacity-60" aria-label="Search">
            <Search size={18} />
          </button>
          <button className="p-2 transition-opacity hover:opacity-60" aria-label="Cart">
            <ShoppingBag size={18} />
          </button>
          {user ? (
            <button
              onClick={signOut}
              className="p-2 transition-opacity hover:opacity-60"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={18} />
            </button>
          ) : (
            <Link
              to="/auth"
              className="p-2 transition-opacity hover:opacity-60"
              aria-label="Sign in"
            >
              <User size={18} />
            </Link>
          )}
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden fashion-section pb-6 flex flex-col gap-4 bg-background border-t border-border">
          <a href="#women" className="fashion-link py-2" onClick={() => setOpen(false)}>Women</a>
          <a href="#men" className="fashion-link py-2" onClick={() => setOpen(false)}>Men</a>
          <a href="#accessories" className="fashion-link py-2" onClick={() => setOpen(false)}>Accessories</a>
          {user ? (
            <button onClick={() => { signOut(); setOpen(false); }} className="fashion-link py-2 text-left">
              Sign Out
            </button>
          ) : (
            <Link to="/auth" className="fashion-link py-2" onClick={() => setOpen(false)}>
              Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
