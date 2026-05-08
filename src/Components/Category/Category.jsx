import React from "react";
import Heading from "../Heading/Heading";
import FruitsCat from '../../assets/fruits-and-veggies.png'
import DairyCat from "../../assets/dairy-and-eggs.png";
import SeaFoodCat from'../../assets/meat-and-seafood.png'
import { Link } from "react-router-dom";

const category = [
    {
        id:1,
        title:'Fruits & Veggies',
        description:'Fresh, organic produce sourced daily from local items, Explore a wide range of seasonal fruits and crisp vegetables.',
        Image: FruitsCat,
        path:'/fruits'
    },
    {
        id:2,
        title:'Dairy & Eggs',
        description:'Fresh, organic produce sourced daily from local items, Explore a wide range of seasonal fruits and crisp vegetables.',
        Image: DairyCat,
        path:'/dairy'
    },
    {
        id:3,
        title:'Meat & SeaFood',
        description:'Fresh, organic produce sourced daily from local items, Explore a wide range of seasonal fruits and crisp vegetables.',
        Image: SeaFoodCat,
        path:'/seafood'
    },
];

const Category = () => {

    const renderCards = category.map(card => {
        return (
            <div className="flex-1 basis-[300px]" key={card.id}>
                <div className="w-full min-h-[30vh] relative -mb-10">
                    <img src={card.Image} className="absolute bottom-0" />
                </div>
                <div className="bg-zinc-100 pt-17 p-8 rounded-xl ">
                    <h3 className="text-zinc-800 text-3xl font-bold">{card.title}</h3>
                    <p className="text-zinc-600 my-3 mb-9">{card.description}</p>
                    <Link 
                        to={card.path}
                        className="bg-gradient-to-b from-orange-400 to-orange-500
                        text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 
                        transition-all duration-300 cursor-pointer"
                    >
                        See All
                    </Link>
                </div>
            </div>
        )
    });

    return (
        <section>
            <div className=" max-w-[1400px] mx-auto px-10 py-20">
                <Heading highlight="Shop" heading="by Category" />
                <div className="flex flex-wrap gap-10 md:mt-15 ">
                    {renderCards}
                </div>
            </div>
        </section>
    );
};

export default Category;
