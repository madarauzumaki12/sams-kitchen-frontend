import { motion } from 'framer-motion';
import { 
  Truck, 
  Snowflake, 
  Box, 
  Clock, 
  Moon,
  MapPin,
  Phone,
  Smartphone
} from 'lucide-react';
import { deliveryAreas } from '@/data/products';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: Snowflake,
    title: 'Flash Frozen',
    description: 'All products are flash-frozen to lock in freshness and flavor, ensuring they arrive in perfect condition.',
  },
  {
    icon: Box,
    title: 'Insulated Packaging',
    description: 'Special insulated boxes keep your snacks frozen during transit, even in hot weather.',
  },
  {
    icon: Clock,
    title: 'Same Day Delivery',
    description: 'Order before 4 PM and get your snacks delivered the same day in select areas.',
  },
  {
    icon: Moon,
    title: 'Late Night Delivery',
    description: 'Cravings don\'t sleep, and neither do we! Late night orders available till midnight.',
  },
];

const steps = [
  {
    number: '1',
    icon: Smartphone,
    title: 'Choose Your Items',
    description: 'Browse our menu and select your favorite snacks from our wide range of products.',
  },
  {
    number: '2',
    icon: Phone,
    title: 'Call to Order',
    description: 'Call us at 0325 2131688 or order through our partner delivery apps.',
  },
  {
    number: '3',
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Sit back and relax! We\'ll deliver your snacks fresh and frozen to your door.',
  },
];

export function Delivery() {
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
            <Truck className="w-4 h-4 text-[#c9a227]" />
            <span className="text-white text-sm font-medium uppercase tracking-wider">
              Fast & Fresh
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
          >
            Quick{' '}
            <span className="text-[#c9a227]">Delivery</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            We deliver your favorite frozen snacks right to your doorstep, 
            fresh and on time!
          </motion.p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Delivery You Can Trust
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              We ensure your snacks arrive fresh, frozen, and ready to enjoy
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-[#8e5d3d]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Areas - Updated with Time-Based Pricing */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2] dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Service Areas
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Where We Deliver
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Faster delivery costs more, slower delivery saves you money
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliveryAreas.map((area, index) => {
              // Calculate price based on delivery time
              // Shorter time = higher price, longer time = lower price
              const getTimeBasedPrice = (time: string) => {
                if (time.includes('30') || time.includes('45')) return 150; // 30-45 min - Fastest (Highest)
                if (time.includes('60') || time.includes('1 hour')) return 250; // 60 min - Fast
                if (time.includes('90') || time.includes('1.5')) return 100; // 90 min - Standard
                if (time.includes('2 hour') || time.includes('120')) return 80; // 2 hours - Slower
                return 120; // Default
              };

              const price = getTimeBasedPrice(area.time);
              const isFast = price >= 150;

              return (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-[#8e5d3d]" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {area.name}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {area.time}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'px-3 py-1 text-xs font-medium rounded-full',
                        isFast
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-green-100 text-green-700'
                      )}
                    >
                      Rs {price}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Pricing Legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm max-w-2xl mx-auto"
          >
            <h3 className="font-medium text-gray-900 dark:text-white mb-4 text-center">
              Delivery Pricing Guide
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <span className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <Clock className="w-4 h-4 text-orange-600" />
                  30-60 min (Express)
                </span>
                <span className="font-semibold text-orange-700">Rs 150-200</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <Clock className="w-4 h-4 text-green-600" />
                  90+ min (Standard)
                </span>
                <span className="font-semibold text-green-700">Rs 80-100</span>
              </div>
            </div>
            <p className="text-center text-gray-500 dark:text-gray-400 text-xs mt-4">
              Prices vary based on delivery speed. Choose slower delivery to save money!
            </p>
          </motion.div>
        </div>
      </section>
              
      {/* How to Order */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2] dark:bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Easy Steps
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              How to Order
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Getting your favorite snacks is just a few clicks away
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center"
              >
                <div className="w-20 h-20 bg-[#8e5d3d] rounded-full flex items-center justify-center mx-auto mb-4 relative">
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-[#c9a227] text-gray-900 font-bold rounded-full flex items-center justify-center">
                    {step.number}
                  </span>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>

                {/* Connector */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-[#8e5d3d]/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
              Call us now for quick delivery!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:03252131688"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a227] text-gray-900 rounded-full font-semibold hover:bg-white transition-all"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href="/apps"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all"
              >
                <Smartphone className="w-5 h-5" />
                Order via Apps
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}