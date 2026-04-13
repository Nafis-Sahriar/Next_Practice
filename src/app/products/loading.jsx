import React from 'react';
import { ClockLoader } from 'react-spinners';

const loading = () => {
    return (
        <div className='flex flex-col items-center justify-center gap-4 h-screen bg-linear-to-r from-red-900 to-black text-white'>
            <h1>Loading Products...</h1>
            <ClockLoader color='white' />
        </div>
    );
};

export default loading;