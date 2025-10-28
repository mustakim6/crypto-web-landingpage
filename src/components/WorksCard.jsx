import React from 'react';

import arrowbg from '../assets/images/simple/arrow-bg.png'

const WorksCard = ({cardImg, cardTitle, cardDescription}) => {
    return (
        <div>
            <div className='relative w-full  md:w-80 lg:w-96 h-80 bg-cover object-cover bg-no-repeat p-4 mt-8 bg-blue-900 rounded-xl hover:border  hover:border-pink-500 hover:-translate-y-4 transition-all duration-500' style={{backgroundImage:`url(${arrowbg})`}}>

                    <div className='absolute hover:border hover:border-pink-500 left-[39%] -top-10 h-24 w-24 flex items-center justify-center bg-linear-to-r from-pink-500 to-blue-600 rounded-full'>
                        <img src={cardImg} alt="" className='text-4xl ' />
                    </div>

                    <div className='mt-30 flex flex-col items-center space-y-2 '>


                        <h1 className=' text-3xl font-bold'>{cardTitle}</h1>
                        <p className=' text-center text-md'>{cardDescription}</p>
                    </div>

                </div>
        </div>
    );
};

export default WorksCard;