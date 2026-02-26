import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Trash2, ShoppingCart, ArrowLeft } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { useToast } from '@/hooks/useToast';

export function Wishlist() {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const addItem = useCartStore(state => state.addItem);
  const { toast } = useToast();

  const wishlistProducts = products.filter(p => items.includes(p.id));

  const handleAddToCart = (product: typeof products[0]) => {
    addItem(product, 1, 'single');
    toast({
      title: 'Added to cart',
      description: `${product.name} added to your cart`,
    });
  };

  const handleRemove = (productId: number, productName: string) => {
    removeItem(productId);
    toast({
      title: 'Removed from wishlist',
      description: `${productName} removed from your wishlist`,
    });
  };

  if (items.length === 0) {
    return (
      <main id="main-content" className="pt-24 pb-16 px-4 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Your Wishlist is Empty
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Save your favorite items here and find them easily later!
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#8e5d3d] text-white rounded-full font-semibold hover:bg-[#6d462e] transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            Browse Menu
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main id="main-content" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              My Wishlist
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {items.length} {items.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
          <button
            onClick={() => {
              clearWishlist();
              toast({
                title: 'Wishlist cleared',
                description: 'All items removed from your wishlist',
              });
            }}
            className="text-red-500 hover:text-red-600 font-medium text-sm"
          >
            Clear All
          </button>
        </motion.div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-[#8e5d3d] text-white">
                    {product.badge}
                  </span>
                )}
                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(product.id, product.name)}
                  className="absolute top-3 right-3 w-9 h-9 bg-white text-red-500 rounded-full flex items-center justify-center hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-serif text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {product.name}
                </h3>
                <p className="text-[#8e5d3d] dark:text-[#c9a227] text-sm italic mb-3">
                  {product.subtitle}
                </p>
                
                <div className="flex items-center justify-between">
                  <p className="font-serif text-xl font-bold text-[#8e5d3d] dark:text-[#c9a227]">
                    {formatPrice(product.price)}
                  </p>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#8e5d3d] text-white rounded-full text-sm font-medium hover:bg-[#6d462e] transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Back to Menu */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-[#8e5d3d] hover:text-[#6d462e] font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    </main>
  );
}