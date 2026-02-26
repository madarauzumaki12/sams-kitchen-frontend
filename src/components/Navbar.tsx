import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ShoppingCart, 
  Menu, 
  X, 
  Phone, 
  Heart, 
  Sun, 
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore, useWishlistStore, useThemeStore } from '@/store';
import { cn } from '@/lib/utils';
import { useScrollDirection } from '@/hooks';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Deals', href: '/deals' },
  { label: 'Delivery', href: '/delivery' },
  { label: 'Apps', href: '/apps' },
  { label: 'Recipes', href: '/recipes' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollDirection, scrollY } = useScrollDirection();
  
  const cartTotal = useCartStore(state => state.getTotalItems());
  const wishlistCount = useWishlistStore(state => state.items.length);
  const { theme, toggleTheme } = useThemeStore();

  useEffect(() => {
    setIsScrolled(scrollY > 50);
  }, [scrollY]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const isHomePage = location.pathname === '/';
  const showTransparentNav = isHomePage && !isScrolled;
  const hideNav = scrollDirection === 'down' && scrollY > 200 && !isMobileMenuOpen;

  return (
    <>
      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: hideNav ? -100 : 0 }}
        transition={{ duration: 0.3 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          showTransparentNav 
            ? 'bg-transparent' 
            : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-sm'
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center gap-2"
              aria-label="SAM'S KITCHEN - Home"
            >
              <span 
                className={cn(
                  'font-serif text-xl lg:text-2xl font-bold tracking-wider transition-colors',
                  showTransparentNav ? 'text-white' : 'text-gray-900 dark:text-white'
                )}
              >
                SAM'S <span className="text-[#c9a227]">KITCHEN</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    'relative text-sm font-medium transition-colors py-2',
                    showTransparentNav 
                      ? 'text-white/90 hover:text-white' 
                      : 'text-gray-700 dark:text-gray-300 hover:text-[#8e5d3d] dark:hover:text-[#c9a227]',
                    location.pathname === link.href && (
                      showTransparentNav 
                        ? 'text-white' 
                        : 'text-[#8e5d3d] dark:text-[#c9a227]'
                    )
                  )}
                  aria-current={location.pathname === link.href ? 'page' : undefined}
                >
                  {link.label}
                  {location.pathname === link.href && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#c9a227]"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 lg:gap-4">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className={cn(
                  'p-2.5 rounded-full transition-all hover:scale-110',
                  showTransparentNav 
                    ? 'bg-white/10 text-white hover:bg-white/20' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                )}
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                to="/menu"
                className={cn(
                  'hidden sm:flex p-2.5 rounded-full transition-all hover:scale-110 relative',
                  showTransparentNav 
                    ? 'bg-white/10 text-white hover:bg-white/20' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                )}
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#c9a227] text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/checkout"
                className={cn(
                  'p-2.5 rounded-full transition-all hover:scale-110 relative',
                  showTransparentNav 
                    ? 'bg-white/10 text-white hover:bg-white/20' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                )}
                aria-label={`Shopping cart with ${cartTotal} items`}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartTotal > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8e5d3d] text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartTotal}
                  </span>
                )}
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={cn(
                  'hidden sm:flex p-2.5 rounded-full transition-all hover:scale-110',
                  showTransparentNav 
                    ? 'bg-white/10 text-white hover:bg-white/20' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                )}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Order Button - Desktop */}
              <a
                href="tel:03252131688"
                className={cn(
                  'hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:scale-105',
                  showTransparentNav 
                    ? 'bg-[#c9a227] text-gray-900 hover:bg-white' 
                    : 'bg-[#8e5d3d] text-white hover:bg-[#6d462e]'
                )}
              >
                <Phone className="w-4 h-4" />
                Order Now
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                  'lg:hidden p-2.5 rounded-full transition-all',
                  showTransparentNav 
                    ? 'bg-white/10 text-white hover:bg-white/20' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                )}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white dark:bg-gray-900 shadow-2xl"
              role="dialog"
              aria-label="Mobile menu"
            >
              <div className="p-6 pt-20">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={cn(
                        'text-lg font-medium py-3 px-4 rounded-xl transition-colors',
                        location.pathname === link.href
                          ? 'bg-[#8e5d3d]/10 text-[#8e5d3d] dark:bg-[#c9a227]/10 dark:text-[#c9a227]'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <a
                    href="tel:03252131688"
                    className="flex items-center gap-3 p-4 bg-[#8e5d3d] text-white rounded-xl"
                  >
                    <Phone className="w-5 h-5" />
                    <div>
                      <p className="text-sm opacity-80">Call to Order</p>
                      <p className="font-semibold">0325 2131688</p>
                    </div>
                  </a>

                  <div className="mt-4 flex items-center gap-4">
                    <button
                      onClick={toggleTheme}
                      className="flex items-center gap-2 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl flex-1"
                    >
                      {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                      <span className="text-sm">{theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-2xl mx-4 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products, deals, recipes..."
                  className="flex-1 bg-transparent outline-none text-lg text-gray-900 dark:text-white placeholder:text-gray-400"
                  autoFocus
                />
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-500 mb-3">Popular searches</p>
                <div className="flex flex-wrap gap-2">
                  {['Samosa', 'Cheese Balls', 'Rolls', 'Deals', 'Family Combo'].map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigate('/menu');
                      }}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
