
import React from "react";
import { toast } from "react-toastify";

const PaymentPage = ({ buyItem }) => {

  const handlePayment = () => {
    toast.success("Payment Successfully 🎉");
  };

  if (!buyItem) {
    return <h2>No product selected</h2>;
  }

  return (
    <div className="max-w-md mx-auto p-6">

      <h2 className="text-2xl font-bold mb-4">
        Select Payment Method
      </h2>

      <div className="border p-4 mb-3 rounded">
        <input type="radio" name="payment" /> 💳 Credit / Debit Card
      </div>

      <div className="border p-4 mb-3 rounded">
        <input type="radio" name="payment" /> 📱 UPI Payment
      </div>

      <div className="border p-4 mb-3 rounded">
        <input type="radio" name="payment" /> 💵 Cash on Delivery
      </div>

      <h2 className="mt-4 font-bold">{buyItem?.name}</h2>
      <p>₹ {buyItem?.price}</p>

      <button
      type="button"
        // onClick={() => {console.log("clicked");
        //    alert("Payment Successfully 🎉");}
        onClick={handlePayment}
        className="bg-blue-500 text-white px-6 py-2 rounded mt-4"
      
      >
        Pay Now
      </button>

    </div>
  );
};

export default PaymentPage;