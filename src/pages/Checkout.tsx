import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  User, 
  Receipt, 
  CheckCircle, 
  Minus, 
  Plus, 
  Trash2,
  Home,
  CreditCard
} from 'lucide-react';
import { useCartStore } from '@/store';
import { cn, formatPrice } from '@/lib/utils';
import { useToast } from '@/hooks/useToast';

const API_URL = 'https://sams-kitchen-website1-production.up.railway.app';

const deliveryAreas = [
  { value: '', label: 'Select your area', charge: 0 },
  { value: 'Downtown', label: 'Downtown (Rs 150)', charge: 150 },
  { value: 'Gulshan', label: 'Gulshan (Rs 150)', charge: 150 },
  { value: 'Defence', label: 'Defence (Rs 250)', charge: 250 },
  { value: 'Clifton', label: 'Clifton (Rs 250)', charge: 250 },
  { value: 'North Nazimabad', label: 'North Nazimabad (Rs 250)', charge: 250 },
  { value: 'Korangi', label: 'Korangi (Rs 250)', charge: 250 },
];

export function Checkout() {
  const { toast } = useToast();
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    area: '',
    notes: '',
    paymentMethod: 'cash_on_delivery',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const subtotal = getTotalPrice();
  const deliveryCharge = formData.area 
    ? deliveryAreas.find(a => a.value === formData.area)?.charge || 0 
    : 0;
  const total = subtotal + deliveryCharge;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (items.length === 0) {
      toast({
        title: 'Cart is empty',
        description: 'Please add items to your cart before checkout',
        variant: 'error',
      });
      return;
    }

    if (!formData.name || !formData.phone || !formData.address || !formData.area) {
      toast({
        title: 'Missing information',
        description: 'Please fill in all required fields',
        variant: 'error',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare order data for backend
      const orderData = {
        customerName: formData.name,
        customerPhone: formData.phone,
        customerEmail: formData.email || null,
        address: formData.address,
        area: formData.area,
        items: items.map(item => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          type: item.type || 'product',
          variant: item.variant || null,
          dealItems: item.dealItems || null
        })),
        subtotal: subtotal,
        deliveryCharge: deliveryCharge,
        total: total,
        notes: formData.notes || null
      };

      // Send to backend
      const response = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to place order');
      }

      // Use order number from backend
      setOrderNumber(result.data.orderNumber);
      setOrderSuccess(true);
      clearCart();
      
      toast({
        title: 'Order placed successfully!',
        description: `Your order number is ${result.data.orderNumber}`,
        variant: 'success',
      });

    } catch (error) {
      console.error('Order error:', error);
      toast({
        title: 'Order failed',
        description: error instanceof Error ? error.message : 'Please try again later',
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <main id="main-content" className="pt-20 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Order Placed Successfully!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            Thank you for your order. We'll contact you shortly.
          </p>
          <p className="font-serif text-2xl font-bold text-[#8e5d3d] dark:text-[#c9a227] mb-8">
            Order #{orderNumber}
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#8e5d3d] text-white rounded-full font-semibold hover:bg-[#6d462e] transition-colors"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </Link>
        </motion.div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main id="main-content" className="pt-20 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Your cart is empty
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Add some delicious snacks to your cart before checkout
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
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-8"
        >
          Checkout
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              onSubmit={handleSubmit}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-[#8e5d3d]" />
                </div>
                <h2 className="font-serif text-xl font-bold text-gray-900 dark:text-white">
                  Delivery Information
                </h2>
              </div>

              <div className="space-y-6">
                {/* Name & Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8e5d3d] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="03XX XXXXXXX"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8e5d3d] dark:text-white"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8e5d3d] dark:text-white"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Delivery Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    placeholder="House #, Street #, Area, City"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8e5d3d] dark:text-white resize-none"
                  />
                </div>

                {/* Area */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Delivery Area <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8e5d3d] dark:text-white"
                  >
                    {deliveryAreas.map((area) => (
                      <option key={area.value} value={area.value}>
                        {area.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="Any special instructions..."
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8e5d3d] dark:text-white resize-none"
                  />
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Payment Method
                  </label>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <CreditCard className="w-5 h-5 text-[#8e5d3d]" />
                    <span className="text-gray-900 dark:text-white">Cash on Delivery</span>
                  </div>
                </div>
              </div>
            </motion.form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm sticky top-24"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#8e5d3d]/10 rounded-full flex items-center justify-center">
                  <Receipt className="w-5 h-5 text-[#8e5d3d]" />
                </div>
                <h2 className="font-serif text-xl font-bold text-gray-900 dark:text-white">
                  Order Summary
                </h2>
              </div>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm truncate">
                          {item.name}
                        </h4>
                        {item.type === 'deal' && (
                          <span className="px-2 py-0.5 bg-[#c9a227] text-gray-900 text-xs rounded-full">
                            Deal
                          </span>
                        )}
                        {item.type === 'bundle' && (
                          <span className="px-2 py-0.5 bg-[#8e5d3d] text-white text-xs rounded-full">
                            Bundle
                          </span>
                        )}
                      </div>
                      <p className="text-[#8e5d3d] dark:text-[#c9a227] text-sm">
                        {formatPrice(item.price)}
                      </p>
                      {item.dealItems && item.dealItems.length > 0 && (
                        <ul className="mt-2 text-xs text-gray-500 dark:text-gray-400 space-y-0.5">
                          {item.dealItems.slice(0, 3).map((dealItem, i) => (
                            <li key={i} className="truncate">• {dealItem}</li>
                          ))}
                          {item.dealItems.length > 3 && (
                            <li className="text-[#8e5d3d]">+{item.dealItems.length - 3} more items</li>
                          )}
                        </ul>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 bg-white dark:bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 bg-white dark:bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="text-gray-900 dark:text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Delivery</span>
                  <span className={cn(
                    deliveryCharge === 0 ? 'text-green-600' : 'text-gray-900 dark:text-white'
                  )}>
                    {deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-gray-900 dark:text-white">Total</span>
                  <span className="text-[#8e5d3d] dark:text-[#c9a227]">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={cn(
                  'w-full mt-6 py-4 bg-[#8e5d3d] text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-all',
                  isSubmitting 
                    ? 'opacity-70 cursor-not-allowed' 
                    : 'hover:bg-[#6d462e] hover:scale-105'
                )}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Place Order
                  </>
                )}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
