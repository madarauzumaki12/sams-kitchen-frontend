import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Utensils } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';
import { cn } from '@/lib/utils';
import { useDebounce } from '@/hooks';

const categories = [
  { id: 'all', label: 'All Items' },
  { id: 'ramadan', label: 'Ramadan Special' },
  { id: 'samosas', label: 'Samosas' },
  { id: 'rolls', label: 'Rolls' },
  { id: 'pockets', label: 'Pockets' },
  { id: 'bites', label: 'Bites' },
];

const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
  { id: 'rating', label: 'Highest Rated' },
];

export function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  
  const debouncedSearch = useDebounce(searchQuery, 300);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by search
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Featured - keep original order
        break;
    }

    return result;
  }, [selectedCategory, debouncedSearch, sortBy]);

  return (
    <main id="main-content">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#8e5d3d] to-[#6d462e]" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/images/samosa1.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#8e5d3d]/90 to-transparent" />
        
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-[#c9a227] rounded-full mb-6"
          >
            <Utensils className="w-4 h-4 text-[#c9a227]" />
            <span className="text-white text-sm font-medium uppercase tracking-wider">
              Our Collection
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
          >
            Explore Our{' '}
            <span className="text-[#c9a227]">Delicious Menu</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Discover our handcrafted frozen delights, prepared with traditional 
            recipes and premium ingredients
          </motion.p>
        </div>
      </section>

      {/* Price List Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2] dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Price List
            </span>
            <h2 className="font-serif text-3xl font-bold text-gray-900 dark:text-white">
              Individual Item Prices
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden"
          >
            {products.map((product, index) => (
              <div
                key={product.id}
                className={cn(
                  'flex items-center justify-between p-4 sm:p-6',
                  index !== products.length - 1 && 'border-b border-gray-100 dark:border-gray-700'
                )}
              >
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-[#c9a227] rounded-full" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {product.subtitle}
                    </p>
                  </div>
                </div>
                <div className="text-right">
  <p className="font-serif font-semibold text-[#8e5d3d] dark:text-[#c9a227]">
    Rs {product.price} each
  </p>
  {product.halfDozenPrice && (
    <p className="text-sm text-gray-500">
      Half Dozen: Rs {product.halfDozenPrice}
    </p>
  )}
</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Our Specialties
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Signature Collection
            </h2>
          </motion.div>

          {/* Filters & Search */}
          <div className="mb-10 space-y-4">
            {/* Search & Sort */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8e5d3d] dark:text-white"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8e5d3d] dark:text-white"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={cn(
                    'px-4 py-3 border rounded-xl flex items-center gap-2 transition-colors',
                    showFilters
                      ? 'bg-[#8e5d3d] text-white border-[#8e5d3d]'
                      : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                  )}
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  <span className="hidden sm:inline">Filters</span>
                </button>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                    selectedCategory === category.id
                      ? 'bg-[#8e5d3d] text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-[#8e5d3d]'
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ProductCard product={product} variant="horizontal" />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No products found matching your criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-6 py-2 bg-[#8e5d3d] text-white rounded-full hover:bg-[#6d462e] transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#8e5d3d] to-[#6d462e]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Order?
            </h2>
            <p className="text-white/80 mb-8">
              Call us now or order through our partner apps for quick delivery!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:03252131688"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a227] text-gray-900 rounded-full font-semibold hover:bg-white transition-all"
              >
                0325 2131688
              </a>
              <a
                href="/delivery"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all"
              >
                Delivery Info
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
