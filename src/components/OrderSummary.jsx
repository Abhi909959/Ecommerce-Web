import React from "react";
// import PaymentPage from "./PaymentPage";
import { useNavigate } from "react-router-dom";

const OrderSummary = ({ buyItem }) => {
  const navigate = useNavigate();
  if (!buyItem) return <h1>No Item Selected</h1>;

  return (
    <div style={{padding:"20px"}}>

      <h2 className="text-xl font-bold">Order Summary</h2>

      <img src={buyItem.image} width="1500" height="200px" />

      <h3>{buyItem.name}</h3>

      <p>Price: ₹{buyItem.price}</p>

      <button onClick={()=> navigate("/payment")
      }
      className="bg-yellow-500 text-white px-3 py-1 rounded w-full">
        Continue Payment
      </button>

    </div>
  );
};

export default OrderSummary;