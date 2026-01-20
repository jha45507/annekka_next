import React from 'react';
import { HashLoader } from 'react-spinners';

const LoadingScreen = ({text}: any) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            {/* HashLoader centered */}
            <div className='flex flex-col justify-center items-center gap-5'>
                <HashLoader color="#ffffff" size={50} />
                <p className='text-white font-medium'>{text}</p>
            </div>
        </div>
    );
};

export default LoadingScreen;