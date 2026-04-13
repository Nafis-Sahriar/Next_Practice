
'use client';

import CartItem from '@/Components/Cart/CartItem';
import { CartContext } from '@/Contexts/CartContext';
import React, { useContext } from 'react';




const Cart = () => {


    const {cartItems, setCartItems} = useContext(CartContext);

    
    if(cartItems.length === 0){
        return (
            <div className='flex flex-col items-center justify-center gap-4 h-screen bg-linear-to-r from-red-900 to-black text-white'>
                <h1>Your Cart is Empty</h1>
            </div>
        )
    }

    else
    {
        return (
            <div className='bg-linear-to-r from-red-900 to-black text-white '>


                <div className='w-[90%] mx-auto'>
                    <h1 className='text-center font-bold text-2xl py-20'>Your Cart Items</h1>


               
                    {
                    
                       cartItems.map((item) => (<CartItem key={item.id} item={item}></CartItem> ))
                    
                    
                    }
                </div>
                
                
            </div>
        )
    }


                              
};
export default Cart;