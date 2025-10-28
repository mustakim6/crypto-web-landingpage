import React from 'react';
import WorksCard from './WorksCard';
import personImg from '../assets/images/work/icon-one.svg';
import iconTwo from '../assets/images/work/icon-two.svg';
import iconThree from '../assets/images/work/icon-three.svg';


const HowItWorks = () => {
    return (
        <div className='w-11/12 mx-auto rounded-md lg:h-[520px] overflow-hidden bg-purple-950'>


            <div className='flex flex-col w-6/12 mx-auto  items-center  space-y-4 my-2 '>
                <h1 className='text-3xl md:text-6xl font-bold'>
                    How It Works
                </h1>
                <p className='text-lg text-center  '>
                    Getting started with Crypto is simple.Create an account, verify your identity and start buying, selling or accepting digital currencies in just a few clicks.Its a secure platform.
                </p>
            </div>
{/* div for how it works cards */}
            <div className='grid place-items-center gap-2 md:grid-cols-2 lg:grid-cols-3 '>

                <WorksCard 
                cardImg={personImg} 
                cardTitle={'Create Account'}
                cardDescription={'Sign up with your email, set up a secure password, and verify your identity to unlock full access to the platform. Getting started takes just a few minutes.'}
                ></WorksCard>

                <WorksCard 
                cardImg={iconTwo} 
                cardTitle={'Add Funds'}
                cardDescription={'Deposit money using your preferred payment method — bank transfer, debit card, or crypto wallet — and get ready to explore the world of digital assets.'}
                ></WorksCard>

                <WorksCard 
                cardImg={iconThree} 
                cardTitle={'Buy, Sell & Exchange'}
                cardDescription={'Easily buy or sell cryptocurrencies like Bitcoin and Ethereum, or convert between coins — all with real-time rates and low transaction fees.'}
                ></WorksCard>
                

            </div>

        </div>
    );
};

export default HowItWorks;