import { motion } from 'framer-motion';
import { 
  Flame, 
  Wind, 
  Thermometer, 
  Lightbulb,
  Phone,
  Utensils,
  Snowflake,
  Triangle,
  Check,
  ChefHat
} from 'lucide-react';
import { sauces } from '@/data/products';
import { cn } from '@/lib/utils';

const cookingMethods = [
  {
    icon: Flame,
    title: 'Deep Frying',
    subtitle: 'Best Results - Recommended Method',
    steps: [
      'Heat oil to 350°F (175°C) in a deep fryer or heavy-bottomed pan',
      'Carefully place frozen snacks in the oil (do not thaw)',
      'Fry for 3-4 minutes until golden brown and crispy',
      'Remove and drain on paper towels for 1 minute',
      'Serve hot with your favorite dipping sauce!',
    ],
    tip: "Don't overcrowd the pan - fry in batches for best results",
  },
  {
    icon: Wind,
    title: 'Air Frying',
    subtitle: 'Healthier Option - Less Oil',
    steps: [
      'Preheat air fryer to 380°F (190°C) for 3 minutes',
      'Lightly spray or brush snacks with oil',
      'Place in air fryer basket in a single layer',
      'Cook for 10-12 minutes, shaking halfway through',
      'Check for golden crispiness and serve!',
    ],
    tip: 'Shake the basket every 4-5 minutes for even cooking',
  },
  {
    icon: Thermometer,
    title: 'Oven Baking',
    subtitle: 'Easy & Convenient',
    steps: [
      'Preheat oven to 425°F (220°C)',
      'Place frozen snacks on a baking sheet lined with parchment',
      'Lightly brush or spray with oil for extra crispiness',
      'Bake for 18-20 minutes, turning halfway through',
      'Let cool for 2 minutes before serving',
    ],
    tip: 'Use a wire rack on the baking sheet for extra crispiness',
  },
];

const cookingTimes = [
  { product: 'Malai Boti Samosa', deepFry: '3-4 min', airFry: '10-12 min', oven: '18-20 min' },
  { product: 'Chicken Rolls', deepFry: '3-4 min', airFry: '8-10 min', oven: '15-18 min' },
  { product: 'Peri Bites', deepFry: '2-3 min', airFry: '6-8 min', oven: '12-15 min' },
  { product: 'Cheese Balls', deepFry: '2-3 min', airFry: '6-8 min', oven: '10-12 min' },
  { product: 'Chicken Pockets', deepFry: '3-4 min', airFry: '10-12 min', oven: '18-20 min' },
];

const storageTips = [
  {
    icon: Snowflake,
    title: 'Freezer Storage',
    tips: [
      'Store at -18°C (0°F) or below',
      'Keep in original packaging',
      'Best used within 3 months',
      'Do not refreeze after thawing',
    ],
  },
  {
    icon: Triangle,
    title: 'Important Notes',
    tips: [
      'Cook from frozen - do not thaw',
      'Check expiry date before cooking',
      'Discard if packaging is damaged',
      'Keep away from strong odors',
    ],
  },
];

export function Recipes() {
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
            <ChefHat className="w-4 h-4 text-[#c9a227]" />
            <span className="text-white text-sm font-medium uppercase tracking-wider">
              Cooking Guide
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
          >
            Cooking Tips &{' '}
            <span className="text-[#c9a227]">Recipes</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Learn how to cook our frozen snacks to perfection with our expert tips 
            and delicious recipes
          </motion.p>
        </div>
      </section>

      {/* Cooking Methods */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              How to Cook
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Cooking Instructions
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Follow these simple steps to get the perfect crunch every time
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {cookingMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm"
              >
                <div className="w-16 h-16 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center mb-4">
                  <method.icon className="w-8 h-8 text-[#8e5d3d]" />
                </div>
                <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {method.title}
                </h3>
                <p className="text-[#8e5d3d] text-sm mb-4">{method.subtitle}</p>

                <ol className="space-y-3 mb-6">
                  {method.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="w-6 h-6 bg-[#8e5d3d] text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="flex items-start gap-2 p-3 bg-[#c9a227]/10 rounded-xl">
                  <Lightbulb className="w-5 h-5 text-[#c9a227] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Pro Tip:</span> {method.tip}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cooking Times */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2] dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Quick Reference
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Cooking Times Guide
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Quick reference for perfect cooking every time
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden"
          >
            <div className="grid grid-cols-4 gap-4 p-4 bg-[#8e5d3d] text-white text-sm font-medium">
              <div>Product</div>
              <div className="text-center flex items-center justify-center gap-1">
                <Flame className="w-4 h-4" /> Deep Fry
              </div>
              <div className="text-center flex items-center justify-center gap-1">
                <Wind className="w-4 h-4" /> Air Fry
              </div>
              <div className="text-center flex items-center justify-center gap-1">
                <Thermometer className="w-4 h-4" /> Oven
              </div>
            </div>

            {cookingTimes.map((item, index) => (
              <div
                key={item.product}
                className={cn(
                  'grid grid-cols-4 gap-4 p-4 items-center',
                  index !== cookingTimes.length - 1 && 'border-b border-gray-100 dark:border-gray-700'
                )}
              >
                <div className="font-medium text-gray-900 dark:text-white text-sm">
                  {item.product}
                </div>
                <div className="text-center text-gray-600 dark:text-gray-400 text-sm">
                  {item.deepFry}
                </div>
                <div className="text-center text-gray-600 dark:text-gray-400 text-sm">
                  {item.airFry}
                </div>
                <div className="text-center text-gray-600 dark:text-gray-400 text-sm">
                  {item.oven}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dipping Sauces */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Perfect Pairings
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Recommended Dipping Sauces
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Elevate your snacking experience with these delicious dips
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sauces.map((sauce, index) => (
              <motion.div
                key={sauce.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm text-center"
              >
                <div className="w-14 h-14 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Flame className="w-7 h-7 text-[#8e5d3d]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {sauce.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {sauce.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {sauce.pairsWith.map((pair) => (
                    <span
                      key={pair}
                      className="px-3 py-1 bg-[#c9a227]/10 text-[#8e5d3d] text-xs rounded-full"
                    >
                      {pair}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Storage Tips */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2] dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#8e5d3d]/10 text-[#8e5d3d] text-sm font-medium uppercase tracking-wider rounded-full mb-4">
              Storage
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Storage Tips
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Keep your snacks fresh and ready to cook
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {storageTips.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-[#8e5d3d]" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white">
                    {section.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {section.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <Check className="w-5 h-5 text-[#c9a227] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 dark:text-gray-400">{tip}</span>
                    </li>
                  ))}
                </ul>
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
              Ready to Cook?
            </h2>
            <p className="text-white/80 mb-8">
              Order now and enjoy restaurant-quality snacks at home!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/menu"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a227] text-gray-900 rounded-full font-semibold hover:bg-white transition-all"
              >
                <Utensils className="w-5 h-5" />
                View Menu
              </a>
              <a
                href="tel:03252131688"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all"
              >
                <Phone className="w-5 h-5" />
                Call to Order
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
