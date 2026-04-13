'use client';

import { CartContext } from '@/Contexts/CartContext';
import Image from 'next/image';
import React, { useContext } from 'react';
import { toast } from 'react-toastify';

const CartItem = ({ item }) => {

    const {cartItems, setCartItems} = useContext(CartContext);

    const handleRemoveFromCart = (item) => {
        
     const newCartItems = cartItems.filter(cartItem => cartItem.id !== item.id);
     setCartItems(newCartItems);

     toast.success("Item removed from cart.");
    }


    return (
        <div>
            
            <div className='border border-gray-300 p-4 m-2 flex flex-col md:flex-row  justify-between rounded-lg text-white items-center w-[70%] mx-auto  '>

                <div>
                     <Image src={item.image_link} alt={item.dish_name} width={100} height={100} />
                <h2 className='text-lg font-bold'>{item.dish_name}</h2> 
                <p className='text-lg font-bold text-white'>Price: ${item.price}</p>
                </div>

               

                <div className='flex flex-col gap-2'>
                   

                    <button onClick={()=>handleRemoveFromCart(item)}  className='bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg'>
                        Remove
                    </button>
              
                </div>
                
            </div>


        </div>
    );
};

export default CartItem;