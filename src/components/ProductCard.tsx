import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Eye, Star, Check } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { useCartStore, useWishlistStore } from '@/store';
import { useToast } from '@/hooks/useToast';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'horizontal' | 'compact';
  className?: string;
}

export function ProductCard({ product, variant = 'default', className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<'single' | 'half-dozen'>('single');
  const [showAddedAnimation, setShowAddedAnimation] = useState(false);
  
  const addItem = useCartStore(state => state.addItem);
 const { items, toggleItem } = useWishlistStore();
  const { toast } = useToast();
  
  const inWishlist = items.includes(product.id);

  const handleAddToCart = () => {
    addItem(product, 1, selectedVariant);
    setShowAddedAnimation(true);
    setTimeout(() => setShowAddedAnimation(false), 1000);
    toast({
      title: 'Added to cart',
      description: `${product.name} (${selectedVariant === 'single' ? 'Single' : 'Half Dozen'}) added to your cart`,
    });
  };

  const handleWishlistToggle = () => {
    toggleItem(product.id);
    toast({
      title: inWishlist ? 'Removed from wishlist' : 'Added to wishlist',
      description: `${product.name} ${inWishlist ? 'removed from' : 'added to'} your wishlist`,
    });
  };


const getPrice = (): number => {
  if (selectedVariant === 'single') {
    return product.price;
  }
  return product.halfDozenPrice || product.price * 6;
};


  if (variant === 'horizontal') 
    {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={cn(
          'group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300',
          className
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex flex-col sm:flex-row">
          {/* Image */}
          <div className="relative sm:w-2/5 aspect-square sm:aspect-auto overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
           {product.badge && (
  <span className={cn(
    'absolute top-3 left-3 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full',
    product.badge === 'Bestseller' && 'bg-green-500 text-white',
    product.badge === 'Popular' && 'bg-blue-500 text-white',
    product.badge === 'Spicy' && 'bg-red-500 text-white',
    product.badge === 'New' && 'bg-purple-500 text-white',
    product.badge === 'Classic' && 'bg-amber-500 text-white',
    product.badge === 'Fusion' && 'bg-pink-500 text-white',
    product.badge === 'Premium' && 'bg-indigo-500 text-white',
    // ADD THIS LINE for Ramadan Special:
    product.badge === 'Ramadan Special' && 'bg-gradient-to-r from-[#c9a227] to-[#8e5d3d] text-white shadow-lg',
  )}>
    {product.badge}
  </span>
)}
            
            {/* Quick Actions Overlay */}
            <div className={cn(
              'absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-300',
              isHovered ? 'opacity-100' : 'opacity-0'
            )}>
              <button
                onClick={handleWishlistToggle}
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110',
                  inWishlist ? 'bg-red-500 text-white' : 'bg-white text-gray-900'
                )}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
              </button>
              <Link
                to={`/menu`}
                className="w-10 h-10 bg-white text-gray-900 rounded-full flex items-center justify-center transition-all hover:scale-110"
                aria-label="Quick view"
              >
                <Eye className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-5 sm:p-6 flex flex-col">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-3">
              {product.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-[#8e5d3d]/10 text-[#8e5d3d] dark:bg-[#c9a227]/10 dark:text-[#c9a227] text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-1">
              {product.name}
            </h3>
            <p className="text-[#8e5d3d] dark:text-[#c9a227] text-sm italic mb-3">
              {product.subtitle}
            </p>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4 flex-1">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-4 h-4',
                      i < Math.floor(product.rating) 
                        ? 'text-[#c9a227] fill-[#c9a227]' 
                        : 'text-gray-300'
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">({product.reviews})</span>
            </div>
{/* Price & Actions */}
            <div className="flex items-end justify-between gap-4">
              <div>
            {/* Price & Actions */}
             <div className="flex gap-2 mb-2">
                  <button
                    onClick={() => setSelectedVariant('single')}
                    className={cn(
                      'px-3 py-1 text-xs rounded-full transition-colors',
                      selectedVariant === 'single'
                        ? 'bg-[#8e5d3d] text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    )}
                  >
                    Single
                  </button>
                  {product.halfDozenPrice && (
                    <button
                      onClick={() => setSelectedVariant('half-dozen')}
                      className={cn(
                        'px-3 py-1 text-xs rounded-full transition-colors',
                        selectedVariant === 'half-dozen'
                          ? 'bg-[#8e5d3d] text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                      )}
                    >
                      Half Dozen
                    </button>
                  )}
                </div>
                <p className="font-serif text-2xl font-bold text-[#8e5d3d] dark:text-[#c9a227]">
                  {formatPrice(getPrice())}
                </p>
              </div>

              <button
                onClick={handleAddToCart}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all hover:scale-105',
                  showAddedAnimation
                    ? 'bg-green-500 text-white'
                    : 'bg-[#8e5d3d] text-white hover:bg-[#6d462e]'
                )}
              >
                {showAddedAnimation ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    Add
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Default vertical card
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        'group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <span className={cn(
  'absolute top-3 left-3 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full',
  product.badge === 'Bestseller' && 'bg-green-500 text-white',
  product.badge === 'Popular' && 'bg-blue-500 text-white',
  product.badge === 'Spicy' && 'bg-red-500 text-white',
  product.badge === 'New' && 'bg-purple-500 text-white',
  product.badge === 'Classic' && 'bg-amber-500 text-white',
  product.badge === 'Fusion' && 'bg-pink-500 text-white',
  product.badge === 'Premium' && 'bg-indigo-500 text-white',
  // ADD THIS:
  product.badge === 'Ramadan Special' && 'bg-[#c9a227] text-gray-900 border-2 border-[#8e5d3d]',
)}>
  {product.badge}
</span>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={cn(
            'absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 z-10',
            inWishlist 
              ? 'bg-red-500 text-white' 
              : 'bg-white/90 text-gray-900 opacity-0 group-hover:opacity-100'
          )}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={cn('w-4 h-4', inWishlist && 'fill-current')} />
        </button>

        {/* Quick Add Overlay */}
        <div className={cn(
          'absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300',
          isHovered ? 'opacity-100' : 'opacity-0'
        )}>
          <button
            onClick={handleAddToCart}
            className="w-full py-2.5 bg-white text-gray-900 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-[#c9a227] transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            Quick Add
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {product.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-[#8e5d3d]/10 text-[#8e5d3d] dark:bg-[#c9a227]/10 dark:text-[#c9a227] text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-serif text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-[#8e5d3d] dark:text-[#c9a227] text-xs italic mb-2">
          {product.subtitle}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-3 h-3',
                  i < Math.floor(product.rating) 
                    ? 'text-[#c9a227] fill-[#c9a227]' 
                    : 'text-gray-300'
                )}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price & Add Button */}
        <div className="flex items-center justify-between">
          <div>
  <p className="font-serif text-lg font-bold text-[#8e5d3d] dark:text-[#c9a227]">
    {formatPrice(product.price)}
  </p>
  {product.halfDozenPrice && (
    <p className="text-xs text-gray-500">
      Half Dozen: {formatPrice(product.halfDozenPrice)}
    </p>
  )}
</div>
          <button
            onClick={handleAddToCart}
            className="w-9 h-9 bg-[#8e5d3d] text-white rounded-full flex items-center justify-center hover:bg-[#6d462e] transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
