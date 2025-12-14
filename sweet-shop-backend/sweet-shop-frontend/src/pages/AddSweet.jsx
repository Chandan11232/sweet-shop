import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import Navbar from '../components/Navbar';
import { sweetService } from '../services/api';

const AddSweet = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const editSweet = location.state?.sweet;

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        quantity: '',
        description: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (editSweet) {
            setFormData({
                name: editSweet.name,
                category: editSweet.category,
                price: editSweet.price,
                quantity: editSweet.quantity,
                description: editSweet.description || '',
            });
        }
    }, [editSweet]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const sweetData = {
                ...formData,
                price: parseFloat(formData.price),
                quantity: parseInt(formData.quantity),
            };

            if (editSweet) {
                await sweetService.update(editSweet._id, sweetData);
            } else {
                await sweetService.create(sweetData);
            }

            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Operation failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Navbar />

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8 animate-slide-up">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-4"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back to Sweets</span>
                    </button>
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        {editSweet ? 'Edit Sweet' : 'Add New Sweet'}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {editSweet ? 'Update sweet details' : 'Add a delicious new sweet to the collection'}
                    </p>
                </div>

                {/* Form */}
                <div className="card p-8 animate-fade-in">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
                                {error}
                            </div>
                        )}

                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Sweet Name *
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="Chocolate Bar"
                            />
                        </div>

                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Category *
                            </label>
                            <input
                                id="category"
                                name="category"
                                type="text"
                                required
                                value={formData.category}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="Chocolate"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Price ($) *
                                </label>
                                <input
                                    id="price"
                                    name="price"
                                    type="number"
                                    required
                                    min="0"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="2.99"
                                />
                            </div>

                            <div>
                                <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Quantity *
                                </label>
                                <input
                                    id="quantity"
                                    name="quantity"
                                    type="number"
                                    required
                                    min="0"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="100"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Description
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                rows="4"
                                value={formData.description}
                                onChange={handleChange}
                                className="input-field resize-none"
                                placeholder="Delicious milk chocolate bar..."
                            />
                        </div>

                        <div className="flex space-x-4">
                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className="flex-1 btn-secondary"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                            >
                                <Save className="w-5 h-5" />
                                <span>{loading ? 'Saving...' : editSweet ? 'Update Sweet' : 'Add Sweet'}</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddSweet;
