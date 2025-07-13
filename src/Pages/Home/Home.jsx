import React from 'react';
import Banner from '../../Components/Banner/Banner';
import Categories from '../Categories/Categories';
import { useLoaderData } from 'react-router';

const Home = () => {
     const initialCats = useLoaderData();
    
    return (
        <div>
            <Banner></Banner>
            <Categories initialCats={initialCats}></Categories>
        </div>
    );
};

export default Home;