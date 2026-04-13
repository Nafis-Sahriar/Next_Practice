'use client';

import { CartContext } from "@/Contexts/CartContext";
import React, { useContext } from "react";
import { toast } from "react-toastify";

const AddToCart = ({data}) => {

    // here I will use the context, 

    const {cartItems, setCartItems} = useContext(CartContext);


    const handleAddToCart = () => {

        // logic to add the product to the cart

        const existingItem = cartItems.find(item => item.id === data.id);

        if(existingItem){
            // if the item already exists in the cart, increase the quantity  
            toast.info("Item already in cart.");
        }

        else
        {
           setCartItems((prev) => [...prev, data]);
           toast.success("Item added to cart.");
        }

        console.log("Button Clicked");
        console.log(data);

        console.log(cartItems);
    }



  return (
    <div>
      <button onClick={()=> handleAddToCart()} className="btn bg-red-600 text-white border-none">
        Add to Cart
      </button>
    </div>
  );
};

export default AddToCart;
