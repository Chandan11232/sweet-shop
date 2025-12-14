import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { sweetService } from '../services/api';
import Navbar from '../components/Navbar';
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleCheckout = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setLoading(true);
        try {
            // Process each item individually as per current backend support
            // In a real app, we'd want a bulk purchase endpoint
            for (const item of cartItems) {
                await sweetService.purchase(item._id, item.cartQuantity);
            }
            alert('Purchase successful! Enjoy your sweets.');
            clearCart();
            navigate('/');
        } catch (error) {
            console.error('Checkout failed:', error);
            alert(error.response?.data?.message || 'Checkout failed. Some items might be out of stock.');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-200 dark:bg-gray-800 rounded-full mb-6">
                        <ShoppingBag className="w-10 h-10 text-gray-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Your cart is empty
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                        Looks like you haven't added any sweet treats yet.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="btn-primary inline-flex items-center space-x-2"
                    >
                        <span>Start Shopping</span>
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8 animate-slide-up">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        Shopping Cart
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Review your delicious selection
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4 animate-fade-in">
                        {cartItems.map((item) => (
                            <div
                                key={item._id}
                                className="card p-4 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0"
                            >
                                <div className="flex items-center space-x-4 w-full sm:w-auto">
                                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20 flex items-center justify-center flex-shrink-0">
                                        <ShoppingBag className="w-8 h-8 text-pink-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                            {item.name}
                                        </h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {item.category}
                                        </p>
                                        <p className="text-pink-600 dark:text-pink-400 font-medium sm:hidden">
                                            ${item.price.toFixed(2)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between w-full sm:w-auto sm:space-x-8">
                                    <div className="hidden sm:block text-right">
                                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                                            ${item.price.toFixed(2)}
                                        </p>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <button
                                            onClick={() => updateQuantity(item._id, item.cartQuantity - 1)}
                                            className="p-1 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                                        >
                                            <Minus className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                                        </button>
                                        <span className="w-8 text-center font-medium text-gray-900 dark:text-white">
                                            {item.cartQuantity}
                                        </span>
                                        <button
                                            onClick={() => updateQuantity(item._id, item.cartQuantity + 1)}
                                            disabled={item.cartQuantity >= item.quantity}
                                            className="p-1 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                                        >
                                            <Plus className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="p-2 text-red-500 hover:text-red-700 transition-colors"
                                        aria-label="Remove item"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Cart Summary */}
                    <div className="lg:col-span-1 animate-slide-up">
                        <div className="card p-6 sticky top-24">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                                Order Summary
                            </h3>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                    <span>Subtotal</span>
                                    <span>${getCartTotal().toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                    <span>Tax (Estimated)</span>
                                    <span>$0.00</span>
                                </div>
                                <div className="h-px bg-gray-200 dark:bg-gray-700 my-4" />
                                <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                                    <span>Total</span>
                                    <span>${getCartTotal().toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleCheckout}
                                disabled={loading}
                                className="w-full btn-primary py-3 flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed"
                            >
                                <span>{loading ? 'Processing...' : 'Proceed to Checkout'}</span>
                                {!loading && <ArrowRight className="w-5 h-5" />}
                            </button>

                            {!user && (
                                <p className="text-xs text-center text-gray-500 mt-4">
                                    Please log in to complete your purchase.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
