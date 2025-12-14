import { ShoppingCart, Edit, Trash2, Package } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const gradients = [
    'sweet-card-gradient-1',
    'sweet-card-gradient-2',
    'sweet-card-gradient-3',
    'sweet-card-gradient-4',
    'sweet-card-gradient-5',
];

const SweetCard = ({ sweet, onAddToCart, onEdit, onDelete, onRestock, index }) => {
    const { isAdmin } = useAuth();
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);

    const gradientClass = gradients[index % gradients.length];

    const handleRestock = async () => {
        const restockQty = prompt('Enter quantity to restock:');
        if (restockQty && !isNaN(restockQty) && parseInt(restockQty) > 0) {
            setLoading(true);
            try {
                await onRestock(sweet._id, parseInt(restockQty));
            } catch (error) {
                alert(error.response?.data?.message || 'Restock failed');
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className={`card ${gradientClass} p-6 animate-fade-in`}>
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {sweet.name}
                    </h3>
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-white/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300">
                        {sweet.category}
                    </span>
                </div>
                {isAdmin && (
                    <div className="flex space-x-2">
                        <button
                            onClick={() => onEdit(sweet)}
                            className="p-2 rounded-lg bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 transition-colors duration-300"
                            aria-label="Edit"
                        >
                            <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </button>
                        <button
                            onClick={() => onDelete(sweet._id)}
                            className="p-2 rounded-lg bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 transition-colors duration-300"
                            aria-label="Delete"
                        >
                            <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </button>
                    </div>
                )}
            </div>

            {/* Description */}
            {sweet.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {sweet.description}
                </p>
            )}

            {/* Price and Stock */}
            <div className="flex justify-between items-center mb-4">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${sweet.price.toFixed(2)}
                </div>
                <div className={`flex items-center space-x-1 text-sm font-medium ${sweet.quantity > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                    <Package className="w-4 h-4" />
                    <span>{sweet.quantity} in stock</span>
                </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
                {sweet.quantity > 0 && (
                    <div className="flex space-x-2">
                        <input
                            type="number"
                            min="1"
                            max={sweet.quantity}
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, Math.min(sweet.quantity, parseInt(e.target.value) || 1)))}
                            className="w-20 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        />
                        <button
                            onClick={() => onAddToCart(sweet, quantity)}
                            className="flex-1 flex items-center justify-center space-x-2 btn-primary transition-transform active:scale-95"
                        >
                            <ShoppingCart className="w-4 h-4" />
                            <span>Add to Cart</span>
                        </button>
                    </div>
                )}

                {sweet.quantity === 0 && (
                    <div className="text-center py-2 px-4 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-medium">
                        Out of Stock
                    </div>
                )}

                {isAdmin && (
                    <button
                        onClick={handleRestock}
                        disabled={loading}
                        className="w-full btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Processing...' : 'Restock'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default SweetCard;
