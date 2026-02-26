import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Flame, 
  Star, 
  Check, 
  ShoppingCart, 
  Users, 
  UsersRound, 
  PartyPopper,
  Clock
} from 'lucide-react';
import { deals, bundles } from '@/data/products';
import { cn, formatPrice } from '@/lib/utils';
import { useToast } from '@/hooks/useToast';
import { useCartStore } from '@/store';

// Countdown Timer Component
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 48,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          days--;
        }
        if (days < 0) {
          days = 2;
          hours = 14;
          minutes = 35;
          seconds = 48;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Mins' },
    { value: timeLeft.seconds, label: 'Secs' },
  ];

  return (
    <div className="flex justify-center gap-3 sm:gap-4">
      {timeBlocks.map(({ value, label }) => (
        <div
          key={label}
          className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 min-w-[70px] sm:min-w-[80px]"
        >
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#c9a227]">
            {String(value).padStart(2, '0')}
          </div>
          <div className="text-white/60 text-xs uppercase tracking-wider">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

// Deal Card Component
function DealCard({ deal, index }: { deal: typeof deals[0]; index: number }) {
  const { toast } = useToast();
  const addDeal = useCartStore(state => state.addDeal);

  const handleGrabDeal = () => {
    addDeal(deal);
    toast({
      title: 'Deal added to cart',
      description: `${deal.title} has been added to your cart`,
      variant: 'success',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        'bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300',
        deal.featured && 'lg:col-span-2 lg:grid lg:grid-cols-2'
      )}
    >
      {/* Image */}
      <div className={cn(
        'relative overflow-hidden',
        deal.featured ? 'h-64 lg:h-full' : 'h-56'
      )}>
        <img
          src={deal.image}
          alt={deal.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full text-white"
            style={{ backgroundColor: deal.badgeColor }}
          >
            {deal.badge}
          </span>
        </div>
        <div className="absolute top-4 right-4 w-16 h-16 bg-[#c9a227] rounded-full flex flex-col items-center justify-center shadow-lg">
          <span className="font-serif text-lg font-bold text-gray-900">Save</span>
          <span className="text-xs font-bold text-gray-900">
            {formatPrice(deal.originalPrice - deal.price)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 lg:p-6 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-serif text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
            {deal.title}
          </h3>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-4 h-4',
                  i < Math.floor(deal.rating)
                    ? 'text-[#c9a227] fill-[#c9a227]'
                    : 'text-gray-300'
                )}
              />
            ))}
            <span className="text-sm text-gray-500 ml-1">({deal.rating})</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
          {deal.description}
        </p>

        {/* Items List */}
        <div className="space-y-2 mb-4 flex-1">
          {deal.items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-[#c9a227]" />
              <span className="text-gray-700 dark:text-gray-300">{item}</span>
            </div>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          <div>
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(deal.originalPrice)}
            </span>
            <p className="font-serif text-2xl font-bold text-[#8e5d3d] dark:text-[#c9a227]">
              {formatPrice(deal.price)}
            </p>
          </div>
          <button
            onClick={handleGrabDeal}
            className="flex items-center gap-2 px-6 py-3 bg-[#8e5d3d] text-white rounded-full font-medium hover:bg-[#6d462e] transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            Grab Deal
          </button>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#c9a227] to-[#d4a574] rounded-full transition-all duration-1000"
              style={{ width: `${deal.progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">{deal.progressText}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Bundle Card Component
function BundleCard({ bundle, index }: { bundle: typeof bundles[0]; index: number }) {
  const { toast } = useToast();
  const addBundle = useCartStore(state => state.addBundle);
  
  const icons: Record<string, React.ElementType> = {
    Users,
    UsersRound,
    PartyPopper,
  };
  const Icon = icons[bundle.icon] || Users;

  const handleOrderBundle = () => {
    addBundle(bundle);
    toast({
      title: 'Bundle added to cart',
      description: `${bundle.title} has been added to your cart`,
      variant: 'success',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        'relative bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300',
        bundle.popular && 'ring-2 ring-[#c9a227] scale-105'
      )}
    >
      {bundle.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#c9a227] text-gray-900 text-xs font-bold uppercase tracking-wider rounded-full">
          Most Popular
        </div>
      )}

      <div className="w-16 h-16 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon className="w-8 h-8 text-[#8e5d3d]" />
      </div>

      <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-2">
        {bundle.title}
      </h3>

      <p className="font-serif text-3xl font-bold text-[#c9a227] mb-3">
        {formatPrice(bundle.price)}
      </p>

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
        {bundle.description}
      </p>

      <div className="flex items-center justify-center gap-2 text-[#c9a227] text-sm font-medium mb-6">
        <PartyPopper className="w-4 h-4" />
        <span>FREE: {bundle.freeItem}</span>
      </div>

      <button 
        onClick={handleOrderBundle}
        className="w-full py-3 bg-[#8e5d3d] text-white rounded-full font-medium hover:bg-[#6d462e] transition-colors"
      >
        Order Now
      </button>
    </motion.div>
  );
}

export function Deals() {
  return (
    <main id="main-content">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#8e5d3d] to-[#6d462e]" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/images/deal1.jpg)',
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
            <Flame className="w-4 h-4 text-[#c9a227]" />
            <span className="text-white text-sm font-medium uppercase tracking-wider">
              Limited Time Offers
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
          >
            SAM'S{' '}
            <span className="text-[#c9a227]">Craving Deals</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto mb-8"
          >
            Grab these exclusive offers before they're gone! Save big on your 
            favorite frozen snacks.
          </motion.p>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <CountdownTimer />
          </motion.div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2] dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Hot Deals
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Today's Special Offers
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Don't miss out on these amazing discounts - limited stock available!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {deals.map((deal, index) => (
              <DealCard key={deal.id} deal={deal} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Combo Deals */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Combo Deals
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Family & Party Combos
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Perfect for gatherings and celebrations - Save more with our combo packs!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-center">
            {bundles.map((bundle, index) => (
              <BundleCard key={bundle.id} bundle={bundle} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Order Info */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#8e5d3d] to-[#6d462e]">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center shadow-xl"
          >
            <div className="w-20 h-20 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-10 h-10 text-[#8e5d3d]" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Order Now
            </h3>

            <p className="font-serif text-4xl font-bold text-[#c9a227] mb-4">
              0325 2131688
            </p>

            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Late Night Orders Open - Cravings don't sleep... and neither do we!
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://wa.me/923252131688"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full font-medium hover:bg-green-600 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                @samsKitchen_1
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
