import React from 'react';
import androidImg from '../assets/images/trade/android.svg'
import appstoreImg from '../assets/images/trade/appstore.svg'
import macImg from '../assets/images/trade/mac.svg'
import windowsImg from '../assets/images/trade/windows.svg'
import macbookImg from '../assets/images/trade/macbook.png'

const Trade = () => {
    return (
        <div className=' flex flex-col md:flex-row my-6 p-6'>

            <div className=''>
                <img src={macbookImg} className='w-[600px] ' alt="" />
            </div>

            <div className='space-y-3 w-full md:max-w-[50%] p-3 md:text-start text-center flex flex-col justify-center '>

                <h1 className=' text-5xl font-bold  w-[90%] md:max-w-[400px]'>Trade Anytime, Anywhere</h1>

                <p className=' w-full text-gray-50'>Access your crypto portfolio on the go with our secure, mobile-friendly platform. Whether you're at home or on the move, you can buy, sell, and manage assets 24/7 — no limits, no downtime.</p>
                <div className=' flex flex-wrap gap-14 mt-4'>
                    <img src={androidImg} alt="" />
                    <img src={windowsImg} alt="" />
                    <img src={macImg} alt="" />
                    <img src={appstoreImg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Trade;