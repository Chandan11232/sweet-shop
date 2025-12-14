import { Moon, Sun, ShoppingBag, LogOut, User, Plus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { isDark, toggleTheme } = useTheme();
    const { user, logout, isAdmin } = useAuth();
    const { getCartCount } = useCart();
    const navigate = useNavigate();
    const cartCount = getCartCount();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                            <ShoppingBag className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-400 dark:to-rose-400 bg-clip-text text-transparent">
                            Sweet Shop
                        </span>
                    </Link>

                    {/* Right Side */}
                    <div className="flex items-center space-x-4">
                        {/* Cart Button */}
                        <Link
                            to="/cart"
                            className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
                            aria-label="Cart"
                        >
                            <ShoppingBag className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-pink-600 rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
                            aria-label="Toggle theme"
                        >
                            {isDark ? (
                                <Sun className="w-5 h-5 text-yellow-500" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-700" />
                            )}
                        </button>

                        {user && (
                            <>
                                {/* Add Sweet Button (Admin Only) */}
                                {isAdmin && (
                                    <Link
                                        to="/add-sweet"
                                        className="hidden sm:flex items-center space-x-2 btn-primary"
                                    >
                                        <Plus className="w-4 h-4" />
                                        <span>Add Sweet</span>
                                    </Link>
                                )}

                                {/* User Menu */}
                                <div className="flex items-center space-x-3">
                                    <div className="hidden sm:block text-right">
                                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                            {user.name || user.email}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {isAdmin ? 'Admin' : 'User'}
                                        </p>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white font-semibold">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors duration-300"
                                        aria-label="Logout"
                                    >
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
