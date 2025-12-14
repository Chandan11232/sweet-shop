import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (sweet, quantity) => {
        setCartItems(prev => {
            const existing = prev.find(item => item._id === sweet._id);
            if (existing) {
                return prev.map(item =>
                    item._id === sweet._id
                        ? { ...item, cartQuantity: item.cartQuantity + quantity }
                        : item
                );
            }
            return [...prev, { ...sweet, cartQuantity: quantity }];
        });
    };

    const removeFromCart = (sweetId) => {
        setCartItems(prev => prev.filter(item => item._id !== sweetId));
    };

    const updateQuantity = (sweetId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(sweetId);
            return;
        }
        setCartItems(prev =>
            prev.map(item =>
                item._id === sweetId
                    ? { ...item, cartQuantity: newQuantity }
                    : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.cartQuantity), 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.cartQuantity, 0);
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getCartTotal,
            getCartCount
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};
