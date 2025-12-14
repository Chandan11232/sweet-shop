import { useState, useEffect } from 'react';
import { Search, Filter, Loader } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import SweetCard from '../components/SweetCard';
import { sweetService } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [sweets, setSweets] = useState([]);
    const [filteredSweets, setFilteredSweets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        fetchSweets();
    }, []);

    useEffect(() => {
        filterSweets();
    }, [searchQuery, categoryFilter, minPrice, maxPrice, sweets]);

    const fetchSweets = async () => {
        try {
            const data = await sweetService.getAll();
            setSweets(data);
            setFilteredSweets(data);
        } catch (error) {
            console.error('Failed to fetch sweets:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterSweets = async () => {
        if (!searchQuery && !categoryFilter && !minPrice && !maxPrice) {
            setFilteredSweets(sweets);
            return;
        }

        try {
            const params = {};
            if (searchQuery) params.query = searchQuery;
            if (categoryFilter) params.category = categoryFilter;
            if (minPrice) params.minPrice = parseFloat(minPrice);
            if (maxPrice) params.maxPrice = parseFloat(maxPrice);

            const data = await sweetService.search(params);
            setFilteredSweets(data);
        } catch (error) {
            console.error('Search failed:', error);
        }
    };

    const handleAddToCart = (sweet, quantity) => {
        addToCart(sweet, quantity);
        alert(`Added ${quantity} ${sweet.name} to cart!`);
    };

    const handleEdit = (sweet) => {
        navigate('/add-sweet', { state: { sweet } });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this sweet?')) {
            try {
                await sweetService.delete(id);
                fetchSweets();
            } catch (error) {
                alert(error.response?.data?.message || 'Delete failed');
            }
        }
    };

    const handleRestock = async (id, quantity) => {
        await sweetService.restock(id, quantity);
        fetchSweets();
    };

    const categories = [...new Set(sweets.map(s => s.category))];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8 animate-slide-up">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        Discover Sweet Treats
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Browse our delicious collection of sweets
                    </p>
                </div>

                {/* Filters */}
                <div className="card p-6 mb-8 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search sweets..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="input-field pl-10"
                            />
                        </div>

                        {/* Category */}
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="input-field pl-10 appearance-none"
                            >
                                <option value="">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        {/* Min Price */}
                        <input
                            type="number"
                            placeholder="Min Price"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className="input-field"
                            min="0"
                            step="0.01"
                        />

                        {/* Max Price */}
                        <input
                            type="number"
                            placeholder="Max Price"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="input-field"
                            min="0"
                            step="0.01"
                        />
                    </div>
                </div>

                {/* Sweet Grid */}
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader className="w-8 h-8 animate-spin text-pink-500" />
                    </div>
                ) : filteredSweets.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-gray-500 dark:text-gray-400 text-lg">
                            No sweets found. Try adjusting your filters.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredSweets.map((sweet, index) => (
                            <SweetCard
                                key={sweet._id}
                                sweet={sweet}
                                index={index}
                                onAddToCart={handleAddToCart}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onRestock={handleRestock}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
