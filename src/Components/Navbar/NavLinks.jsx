'use client';
import { CartProvider } from '@/Contexts/CartContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import CartItemCount from './CartItemCount';



const NavLinks = () => {

    const pathname = usePathname();
    // console.log(pathname);

    const links = 
  <>
    <li className={pathname === '/' ? 'border-b-2 border-white' : ''}>
      <Link href="/" key="home">
        Home
      </Link>
    </li>
    <li className={pathname === '/products' ? 'border-b-2 border-white' : ''}>
      <Link href="/products" key="products">
        Products
      </Link>
    </li>
    <li className={pathname === '/about' ? 'border-b-2 border-white' : ''}>
      <Link href="/about" key="about">
        About
      </Link>
    </li>
    <li className={pathname === '/contact' ? 'border-b-2 border-white' : ''}>
      <Link href="/contact" key="contact">
        Contact
      </Link>
    </li>
    <li className={pathname === '/cart' ? 'border-b-2 border-white' : ''}>
      <Link href="/cart" key="cart">
        Cart <CartItemCount></CartItemCount>
      </Link>
    </li>
  
</>

    return (
        <div className=' text-white lg:flex md:gap-4'> 


            {
                links
            }

            
        </div>
    );
};

export default NavLinks;