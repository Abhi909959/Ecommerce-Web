export default function CardItem({ cardItems, removeFromCard, totalAmount }) {
  return (
    <div className="p-6">

      <h1 className="text-4xl font-bold mb-4">My Cart</h1>

      {cardItems.length === 0 ? (
        <p className="text-xl text-black">Cart empty - No Item's Add</p>
      ) : (
        <>
        {cardItems.map((item) => (
          <div key={item.id} className="border p-2 mb-2 flex gap-3">
            <div>
            <img src={item.image} className="h-16 w-16" />
            <div>
              <h2>{item.name}</h2>
              <p>₹{item.price}</p>
            </div>
          </div>
             <button onClick={()=> removeFromCard(item.cardId)} className="bg-red-500  text-white h-full w-16 rounded">Remove</button>
              </div>
              
              
        ))}
        <div className="mt-6 border-t pt-4 text-right">
          <h2 className="text-xl font-black">Total Amount: ₹{totalAmount}</h2>
        </div>      
</>
)}
</div>
    
  );
}