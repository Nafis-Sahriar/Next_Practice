import React from 'react';


export const metadata = {
    title: 'About Us - MaveFoods',
    description: 'Learn more about MaveFoods, our mission, and our commitment to providing delicious meals.',
};

const AboutPage = () => {
    return (
        <div className='h-screen flex flex-col items-center justify-center gap-4 bg-linear-to-r from-red-900 to-black text-white font-sans'>
            <h1>About Us</h1>
            <p>Welcome to our about page!</p>
            <p>We are a company dedicated to providing the best products and services to our customers.</p>
        </div>
    );
};

export default AboutPage;