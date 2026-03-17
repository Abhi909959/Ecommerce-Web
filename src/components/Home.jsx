import React from 'react';
 import products from '../data'
import ProductCard from "./ProductCard";
import { useNavigate } from "react-router-dom";

export default function Home({ addToCart,buyNow, search
}) {
  const navigate = useNavigate();
  const filteredProducts = products.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));
  
      // const filteredProducts = products.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  return (
    

     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        {filteredProducts.map((elem) =>(
          <ProductCard
          key={elem.id}
          image={elem.image}
          name={elem.name}
          price={elem.price}
           description={elem.description}
           addToCart={addToCart}
           buyNow={buyNow}
           navigate={navigate}
           
           />
          
           
        ) 
        )}


      </div>
  );
}