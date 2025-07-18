import React from 'react';
import Banner from '../../Components/Banner/Banner';
import Categories from '../Categories/Categories';
import TopScholarships from '../TopScholarships/TopScholarships';
import HowItWorks from '../HowItWorks/HowItWorks';
import Newsletter from '../NewsLetter/NewsLetter';



const Home = () => {
      
    return (
        <div>
            <Banner></Banner>
            <Categories ></Categories>
            <TopScholarships></TopScholarships>
            <HowItWorks></HowItWorks>
            <Newsletter></Newsletter>
        </div>
    );
};

export default Home;