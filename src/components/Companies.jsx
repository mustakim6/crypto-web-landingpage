import React from 'react';

import img1 from '../assets/images/companies/birdseye.svg'
import img2 from '../assets/images/companies/break.svg'
import img3 from '../assets/images/companies/keddar.svg'
import img4 from '../assets/images/companies/shield.svg'
import img5 from '../assets/images/companies/tandov.svg'
import img6 from '../assets/images/companies/tree.svg'

let companiesImages = [img1, img2, img3, img4, img5, img6]

const Companies = () => {
    return (
        <div className='flex flex-wrap justify-center gap-4'>
            {
                companiesImages.map((image,idx)=><img className='' key={idx} src={image} alt="" />)
            }
        </div>
    );
};

export default Companies;