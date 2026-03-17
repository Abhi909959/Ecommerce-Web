import React from 'react';

export default function ProductCard({ id,image, name, price, description,addToCart, buyNow,navigate}) {
  // const navigate = useNavigate()
  
  return (
    <div className=" bg-white p-4 shadow rounded flex flex-col h-full">
      <img
        src={image}
        alt={name}
        className="w-full h-60 object-cover rounded"
      />

      <h2 className="text-md font-semibold mt-2">{name}</h2>

       <p className="text-gray-500 text-sm">{description}</p> 

      <p className="text-green-600 font-bold text-lg mt-1">₹{price}</p>

      <div className="flex gap-2 mt-3">
        <button onClick={() => addToCart({id, name,price,image,description})} className="bg-yellow-500 text-white px-3 py-1 rounded w-full">
          Add to Cart
        </button>

        <button  onClick={()=>{ buyNow({id, name,price,image, description}); navigate("/summary");}} className="bg-green-600 text-white px-3 py-1 rounded w-full">
          Buy Now
        </button>
      </div>
    </div>
  );
  }