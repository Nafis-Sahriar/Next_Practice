import { CartContext } from '@/Contexts/CartContext';
import React, { useContext } from 'react';

const CartItemCount = () => {


    const {cartItems} = useContext(CartContext);


    const itemCount = cartItems.length;


    return (
        <div>
            {itemCount > 0 && <span className="ml-1 text-sm bg-red-500 text-white rounded-full px-2">{itemCount}</span>}
        </div>
    );
};

export default CartItemCount;