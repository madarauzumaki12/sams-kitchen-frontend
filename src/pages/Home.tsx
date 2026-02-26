import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Utensils, 
  Phone, 
  ChevronDown, 
  Leaf, 
  Snowflake, 
  Truck, 
  Heart,
  Star,
  ArrowRight
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { getFeaturedProducts } from '@/data/products';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: Leaf,
    title: 'Premium Quality',
    description: 'Finest ingredients only',
  },
  {
    icon: Snowflake,
    title: 'Flash Frozen',
    description: 'Locked-in freshness',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'To your doorstep',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Family recipes',
  },
];

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const featuredProducts = getFeaturedProducts();

  return (
    <main id="main-content">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background Image with Parallax */}
        <motion.div 
          style={{ scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/images/samosa1.jpg"
            alt="Delicious frozen snacks"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        </motion.div>

        {/* Hero Content */}
        <motion.div 
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32"
        >
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#c9a227]/20 border border-[#c9a227] rounded-full mb-6"
            >
              <Star className="w-4 h-4 text-[#c9a227]" />
              <span className="text-[#c9a227] text-sm font-medium uppercase tracking-wider">
                Premium Quality Since 2025
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            >
              Taste the{' '}
              <span className="text-[#c9a227]">Golden Moments</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-white/80 mb-8 max-w-lg"
            >
              Experience the perfect blend of tradition and taste with our 
              handcrafted frozen snacks, made with love and the finest ingredients.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a227] text-gray-900 rounded-full font-semibold hover:bg-white transition-all hover:scale-105"
              >
                <Utensils className="w-5 h-5" />
                Explore Menu
              </Link>
              <a
                href="tel:03252131688"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all"
              >
                <Phone className="w-5 h-5" />
                Contact Us
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="flex flex-col items-center gap-2 text-white/60">
            <span className="text-xs uppercase tracking-widest">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Features Bar */}
      <section className="relative z-20 -mt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#8e5d3d] rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={cn(
                    'p-6 lg:p-8 text-center text-white',
                    index < features.length - 1 && 'border-r border-white/10'
                  )}
                >
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-[#c9a227]" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-white/70 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Our Specialties
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Signature Collection
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover our handcrafted frozen delights, prepared with traditional 
              recipes and premium ingredients
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} variant="compact" />
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#8e5d3d] text-white rounded-full font-semibold hover:bg-[#6d462e] transition-all hover:scale-105"
            >
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Deals Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#8e5d3d] to-[#6d462e]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-white/10 text-[#c9a227] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
                Limited Time Offer
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-4">
                SAM'S Craving Deals
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Grab these exclusive offers before they're gone! Save big on your 
                favorite frozen snacks with our special combo packs.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/deals"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a227] text-gray-900 rounded-full font-semibold hover:bg-white transition-all hover:scale-105"
                >
                  View Deals
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/deal1.jpg"
                  alt="Snack Feast Box"
                  className="rounded-2xl shadow-2xl transform translate-y-8"
                  loading="lazy"
                />
                <img
                  src="/images/deal2.jpg"
                  alt="Moonlight Munch"
                  className="rounded-2xl shadow-2xl"
                  loading="lazy"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-white dark:bg-gray-800 rounded-full shadow-xl">
                <p className="font-serif text-xl font-bold text-[#8e5d3d]">
                  Up to 25% OFF
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Why Choose Us
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              The SAM'S KITCHEN Difference
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Premium Ingredients',
                description: 'We source only the finest quality ingredients to ensure every bite is delicious and wholesome.',
                icon: Leaf,
              },
              {
                title: 'Hygienic Preparation',
                description: 'Our state-of-the-art facility follows strict hygiene protocols for safe, clean food production.',
                icon: Snowflake,
              },
              {
                title: 'Fast Delivery',
                description: 'Get your favorite snacks delivered fresh and frozen to your doorstep within hours.',
                icon: Truck,
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-[#8e5d3d]" />
                </div>
                <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf7f2] dark:bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Order?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
              Call us now for quick delivery or order through our partner apps!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:03252131688"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#8e5d3d] text-white rounded-full font-semibold hover:bg-[#6d462e] transition-all hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                0325 2131688
              </a>
              <Link
                to="/apps"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#8e5d3d] text-[#8e5d3d] rounded-full font-semibold hover:bg-[#8e5d3d] hover:text-white transition-all"
              >
                Order via Apps
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: "SAM'S KITCHEN",
            url: 'https://samskitchen.pk',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://samskitchen.pk/search?q={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          }),
        }}
      />
    </main>
  );
}
