import React from 'react';
import Button from '../sharedComponents/Button';
import Banner from '../components/Banner';
import HowItWorks from '../components/HowItWorks';
import Table from '../components/Table';
import Features from '../components/Features';
import ConnectWallet from '../components/ConnectWallet';
import Trade from '../components/Trade';
import FrequentlyAskQues from '../components/FrequentlyAskQues';
import Gettouch from '../components/Gettouch';
import Footer from '../sharedComponents/Footer';


const Home = () => {
    return (
        <div className='bg-linear-to-r from-purple-900 via-purple-800 to-purple-950 '>
           <Banner></Banner>
           <HowItWorks></HowItWorks>
           <Table></Table>
           <Features></Features>
           <ConnectWallet></ConnectWallet>
           <Trade></Trade>
           <FrequentlyAskQues></FrequentlyAskQues>
           <Gettouch></Gettouch>
           <Footer></Footer>

        </div>
    );
};

export default Home;