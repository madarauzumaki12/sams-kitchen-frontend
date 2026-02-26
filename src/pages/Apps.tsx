import { motion } from 'framer-motion';
import { 
  Bike, 
  Car, 
  ExternalLink, 
  Check, 
  Percent, 
  MapPin, 
  CreditCard, 
  Star,
  Phone,
  Instagram,
  MessageCircle,
  Apple,
  Play
} from 'lucide-react';
import { partnerApps } from '@/data/products';
import { cn } from '@/lib/utils';

const benefits = [
  {
    icon: Percent,
    title: 'Exclusive Discounts',
    description: 'Get special app-only deals and discounts that you won\'t find anywhere else.',
  },
  {
    icon: MapPin,
    title: 'Live Tracking',
    description: 'Track your order in real-time from our kitchen to your doorstep.',
  },
  {
    icon: CreditCard,
    title: 'Easy Payment',
    description: 'Multiple payment options including cash, card, and digital wallets.',
  },
  {
    icon: Star,
    title: 'Earn Rewards',
    description: 'Collect points and earn rewards with every order you place.',
  },
];

const directOrderMethods = [
  {
    icon: MessageCircle,
    title: 'WhatsApp Order',
    description: 'Message us on WhatsApp for quick and easy ordering. Share your location and we\'ll deliver!',
    link: 'https://wa.me/923252131688',
    buttonText: 'Order on WhatsApp',
    color: 'bg-green-500 hover:bg-green-600',
  },
  {
    icon: Phone,
    title: 'Phone Order',
    description: 'Call us directly to place your order. Our team is ready to assist you!',
    link: 'tel:03252131688',
    buttonText: 'Call 0325 2131688',
    color: 'bg-[#8e5d3d] hover:bg-[#6d462e]',
  },
  {
    icon: Instagram,
    title: 'Instagram DM',
    description: 'Slide into our DMs on Instagram for orders and inquiries.',
    link: '#',
    buttonText: '@samsKitchen_1',
    color: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90',
  },
];

export function Apps() {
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
            <Phone className="w-4 h-4 text-[#c9a227]" />
            <span className="text-white text-sm font-medium uppercase tracking-wider">
              Order Online
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
          >
            Order Through{' '}
            <span className="text-[#c9a227]">Our Apps</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Choose your favorite delivery app and get SAM'S KITCHEN snacks 
            delivered to your doorstep!
          </motion.p>
        </div>
      </section>

      {/* Partner Apps */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Partner Apps
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Order From Your Favorite App
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              We're available on all major food delivery platforms
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {partnerApps.map((app, index) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${app.color}20` }}
                >
                  {app.icon === 'Bike' ? (
                    <Bike className="w-8 h-8" style={{ color: app.color }} />
                  ) : app.icon === 'Car' ? (
                    <Car className="w-8 h-8" style={{ color: app.color }} />
                  ) : (
                    <Bike className="w-8 h-8" style={{ color: app.color }} />
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {app.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {app.description}
                </p>

                <div className="space-y-2 mb-6">
                  {app.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-[#c9a227]" />
                      <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={app.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'flex items-center justify-center gap-2 w-full py-3 rounded-full font-medium transition-colors',
                    'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                  )}
                >
                  <ExternalLink className="w-4 h-4" />
                  Order on {app.name}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Order */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2] dark:bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Direct Order
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Order Directly From Us
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Skip the middleman and order directly for the best experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {directOrderMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm text-center"
              >
                <div className={cn(
                  'w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white',
                  method.color
                )}>
                  <method.icon className="w-8 h-8" />
                </div>

                <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {method.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                  {method.description}
                </p>

                <a
                  href={method.link}
                  className={cn(
                    'inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-white transition-colors',
                    method.color
                  )}
                >
                  <method.icon className="w-4 h-4" />
                  {method.buttonText}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Why Order Online
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Benefits of Ordering Through Apps
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Get the best experience when you order through our partner apps
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm text-center"
              >
                <div className="w-14 h-14 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7 text-[#8e5d3d]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#8e5d3d] to-[#6d462e]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-4">
              Download Our Partner Apps
            </h2>
            <p className="text-white/80 mb-8">
              Get the best food delivery experience at your fingertips
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-3 px-6 py-3 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <Apple className="w-8 h-8" />
                <div className="text-left">
                  <p className="text-xs">Download on the</p>
                  <p className="font-semibold">App Store</p>
                </div>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-3 px-6 py-3 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <Play className="w-8 h-8" />
                <div className="text-left">
                  <p className="text-xs">Get it on</p>
                  <p className="font-semibold">Google Play</p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
