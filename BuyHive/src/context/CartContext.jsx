import { createContext, useContext, useState, useEffect } from "react";
import React from "react";
import { v4 as uuidv4 } from "uuid";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem("cart")) || [];
    });

    const addToCart = product => {
        setCart(prev => [...prev, { ...product, cartItemId: uuidv4() }]);
    };
    const removeFromCart = cartItemId =>
        setCart(prev => prev.filter(p => p.cartItemId !== cartItemId));
    const total = cart.reduce((acc, curr) => acc + curr.price, 0);

    // Save cart to localStorage
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, total }}>
            {children}
        </CartContext.Provider>
    );
}
