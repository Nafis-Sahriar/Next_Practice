'use client';


import { createContext, useState } from 'react';

export const CartContext = createContext();


export const CartProvider = ({ children }) =>{

    console.log("Cart Provider Mounted");

    const [cartItems, setCartItems] = useState([]);

    const value = {
        cartItems,
        setCartItems
    }

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )


}