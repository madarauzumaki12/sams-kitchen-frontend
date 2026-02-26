import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  MapPin, 
  Phone, 
  Mail,
  Heart,
  ArrowUp
} from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Our Menu', href: '/menu' },
  { label: 'Deals', href: '/deals' },
  { label: 'Delivery', href: '/delivery' },
];

const productLinks = [
  { label: 'Samosas', href: '/menu' },
  { label: 'Rolls', href: '/menu' },
  { label: 'Peri Bites', href: '/menu' },
  { label: 'Cheese Balls', href: '/menu' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white relative">
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#c9a227] text-gray-900 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif text-2xl font-bold tracking-wider">
                SAM'S <span className="text-[#c9a227]">KITCHEN</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Crafting premium frozen snacks with love and tradition since 1995. 
              Every bite tells a story of quality and taste.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#c9a227] hover:text-gray-900 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-[#c9a227]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-[#c9a227]">
              Products
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-[#c9a227]">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a 
                  href="tel:03252131688" 
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#c9a227]" />
                  <span className="text-sm">0325 2131688</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@samskitchen.pk" 
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#c9a227]" />
                  <span className="text-sm">info@samskitchen.pk</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-[#c9a227] mt-0.5" />
                <span className="text-sm">
                  Karachi, Pakistan
                </span>
              </li>
            </ul>

            {/* Opening Hours */}
            <div className="mt-6 p-4 bg-gray-800 rounded-xl">
              <p className="text-sm font-medium text-white mb-2">Opening Hours</p>
              <p className="text-xs text-gray-400">
                Daily: 10:00 AM - 12:00 AM
              </p>
              <p className="text-xs text-[#c9a227] mt-1">
                Late Night Orders Available!
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} SAM'S KITCHEN. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-[#c9a227] fill-[#c9a227]" /> in Pakistan
            </p>
          </div>
        </div>
      </div>

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Restaurant',
            name: "SAM'S KITCHEN",
            image: '/images/logo.jpg',
            description: 'Premium frozen snacks including Malai Boti Samosas, Rolls, Peri Bites, Cheese Balls, and Chicken Pockets',
            telephone: '+92-325-2131688',
            email: 'info@samskitchen.pk',
            priceRange: '$$',
            servesCuisine: 'Pakistani, Fast Food',
            url: 'https://samskitchen.pk',
            address: {
              '@type': 'PostalAddress',
              addressCountry: 'PK',
              addressLocality: 'Karachi',
              addressRegion: 'Sindh',
            },
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                opens: '10:00',
                closes: '00:00',
              },
            ],
            sameAs: [
              'https://facebook.com/samskitchen',
              'https://instagram.com/samsKitchen_1',
              'https://twitter.com/samskitchen',
            ],
          }),
        }}
      />
    </footer>
  );
}
