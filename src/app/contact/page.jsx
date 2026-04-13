import React from 'react';

const ContactPage = () => {
    return (
        <div className='h-screen flex flex-col items-center justify-center gap-4 bg-linear-to-r from-red-900 to-black text-white font-sans'>
            <h1 className='font-bold text-2xl'>Contact Us</h1>
            
            <p>Email: nafis.apid@gmail.com</p>
            <p>Phone: +880 01618-965833</p>
            <p>Address: DSC, Birulia , Savar , Dhaka-1216 , Bangladesh</p>
        </div>
    );
};

export default ContactPage;