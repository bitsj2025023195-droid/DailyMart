import React from "react";
import CategoryPage from "../CategoryPage/CategoryPage";
import BgSeaFood from '../../assets/seafood-banner.jpg'

const SeaFood=()=>{
    return(
        <div>
        <CategoryPage title="Meat & SeaFood "bgImage={BgSeaFood} Categories={['Meat','SeaFood']}/>
        </div>
    )
}
export default SeaFood