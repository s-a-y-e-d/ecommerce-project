import axios from 'axios';
import { useEffect, useState } from 'react';
import { HomePage } from './pages/homepage/HomePage'
import { CheckoutPage } from './pages/checkoutPage/CheckoutPage'
import { Routes, Route } from 'react-router'
import './App.css'
import { OrdersPage } from './pages/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'

function App() {
  
  const [cart, setCart] = useState([]);

  const loadCartData = async () => {
    let response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  }

  useEffect(() => {
    loadCartData();
  }, []);

  const nums = {nums:6};

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCartData={loadCartData}  nums={nums}/>} />
      <Route path="/checkout" element={<CheckoutPage cart={cart} loadCartData={loadCartData} />} />
      <Route path="/orders" element={<OrdersPage cart={cart} />} ></Route>
      <Route path="/tracking" element={<TrackingPage />}></Route>
    </Routes>

  )
  
}

export default App
