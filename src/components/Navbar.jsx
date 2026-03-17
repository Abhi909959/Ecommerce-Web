import { Heart, ShoppingCart, User, Menu, Search } from "lucide-react";
import React, {useState} from "react"
import CardItem from "./CardItem";
import {Link} from "react-router-dom"
// import React from 'react';
import { useNavigate } from "react-router-dom";


export default function Navbar({setSearch}) {
  const navigate = useNavigate()
  const [liked, setLiked] = useState(false);
  return (
    // <div>
    //   <input type="text" placeholder="search" onChange={(e)} => setSearch(e.target.value)}/> </div>
   
    <div className="w-full px-8 py-4 bg-white-shadow">
      <div className="flex items-center justify-between max-w-7xl mx-auto bg-white">
        <div className="flex items-center gap-2">
          <div className="bg-red-400 text-black font-bold px-2 py-1 rounded">
            c
          </div>
          <h1 className="text-2xl font-semibold text-blue-700">
            Online Shopping
          </h1>
        
         </div>

        
        <div className="flex items-center gap-5 text-gray-700">
          <Heart
           size={22}
           fill={liked ? "red" : "none"}
          fill1={liked ? "pink" : "none"}
           color={liked ? "red" : "pink"}
           onClick={() => setLiked(!liked)}
           style={{ cursor: "pointer"}} />
          <Link to="/Card">
          <ShoppingCart  size={22}/></Link>
          <button onClick={() => navigate("/login")}>
          <User size={22} /> </button>
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 py-3 bg-blue-800">
        <Menu color="white" />

        <div className="flex items-center bg-white rounded-full px-4 py-2 flex-1">
          {/* <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("Card")}>CardItem</button>
          <Search className="text-gray-500" size={18} /> */}
          <input
            type="text"
            placeholder="What are you shopping for"
            className="outline-none ml-2 w-full"
            onChange={(e) => setSearch(e.target.value)}
            // onChange={console.log('sortedcardItems')}
           
          />
        </div>

      </div>

    </div>
  );
}