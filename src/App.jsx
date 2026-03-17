import React, {  useState } from 'react'
import { BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from './components/Navbar'
// import { Form } from 'lucide-react'
  import CardItem from './components/CardItem'
  import Home from './components/Home'
  import OrderSummary  from './components/OrderSummary'
  import PaymentPage from './components/PaymentPage'
   import { ToastContainer, toast} from "react-toastify";
  import 'react-toastify/dist/ReactToastify.css';
  import Login from "./components/Login"
 


const App = () => {

  // const [page, setPage]= useState("home");
  const [search, setSearch] = useState("");

  const [cardItems, setcardItems] = useState([]);
  const [buyItem, setBuyItem] = useState(null)

  
   

  const addToCart = (products) =>{

    const newItem = {
      ...products, cardId: Date.now()};
    
    setcardItems([...cardItems, newItem]);
    toast.success("Product added to cart");
  };

    const removeFromCard = (cardId) =>{
      setcardItems(cardItems.filter(item => item.cardId !== cardId));
    };
    const totalAmount = cardItems.reduce((sum, item) => sum + item.price, 0);

    const buyNow = (products) =>{
      setBuyItem(products);
      
      

    }
  //  <ToastContainer/>
 
  return (
   <div>
{/*   

       <Navbar setPage={setPage}/>
       {page === "home" && <Home addToCart={addToCart} buyNow={buyNow} setPage={setPage}/>}
           {page === "summary" && <OrderSummary buyItem={buyItem} setPage={setPage} />}
           {page === "payment" && (<PaymentPage buyItem={buyItem} setPage={setPage}/>)}
            <ToastContainer/>
        {page === "home" && <Home/>}
       {page === "Card" && <CardItem cardItems={cardItems}
      removeFromCard ={removeFromCard}
       totalAmount ={totalAmount} />} */}


        <BrowserRouter>
       <Navbar setSearch={setSearch}/>
       <Routes>
        <Route path="/" element={<Home
         addToCart={addToCart}
          buyNow={buyNow}
          search={search}/>}/>

          

          <Route path = "/payment" element={<PaymentPage
           buyItem={buyItem}
          />}/>

            <Route path="/Card" element={ <CardItem 
            cardItems={cardItems}
      removeFromCard ={removeFromCard}
       totalAmount ={totalAmount} />} />

       <Route path="/summary" element={<OrderSummary 
          buyItem={buyItem} />}/>

          <Route path="/login" element={<Login/>}/>
       </Routes>
       <ToastContainer position='top-right' autoClose={1000}/>


       
       </BrowserRouter> 
      

       

      {/* <div className="flex flex-wrap gap-6 justify-center p-6">
        {products.map((elem) =>(
          <ProductCard
          key={elem.id}
          image={elem.image}
          name={elem.name}
          price={elem.price}
           description={elem.description}/>
        )
        )}


      </div> */}
    </div>
  )
}

export default App
