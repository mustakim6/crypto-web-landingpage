import React, { useState } from 'react';

const FaqBox = ({faqQues, faqAns}) => {
    const [showques, setShowQues] = useState(false)
    return (
        <div>
            <div className={` p-6 my-6 mx-6 ${showques? 'h-fit':''} w-full md:max-w-[500px] bg-black/40 rounded-md`}>

               <div onClick={()=>setShowQues(!showques)} className='flex mt-3' >

                 <p   className='  md:max-w-[300px] ml-2 text-2xl font-semibold  '>{faqQues}</p>
                <div className={`  ml-30 text-3xl rounded bg-amber-500 ${showques && 'transition-all rotate-180 duration-500  '}`}>^</div>

               </div>
                {
                    showques && 
                    <p className=' ml-2 mt-6'>{faqAns}
                </p>
                }

            </div>
        </div>
    );
};

export default FaqBox;