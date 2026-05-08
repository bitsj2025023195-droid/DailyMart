import React from "react";
import ProductList from '../ProductList/ProductList'
import Cards from "../Cards/Cards";
import Banner from "../Banner/Banner";

const CategoryPage=({title,bgImage,Categories=[]})=>{

    let filteredItems = Categories.includes('All') 
    ? ProductList
    :ProductList.filter(item=>Categories.includes(item.category))
   
 const renderProoduct = filteredItems.map(product=>{
    return(
        <Cards image={product.image} name={product.name} price={product.price}/>
    )
 })
    return(
        <div>
        <Banner title={title} bgImage={bgImage}/>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10">
            {renderProoduct}
        </div>
        </div>
    )
}
export default CategoryPage