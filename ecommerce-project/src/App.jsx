import axios from 'axios';
import { useEffect, useState } from 'react';
import { HomePage } from './pages/homepage/HomePage'
import { CheckoutPage } from './pages/checkoutPage/CheckoutPage'
import { Routes, Route } from 'react-router'
import './App.css'
import { OrdersPage } from './pages/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const loadCartData = async () => {
    let response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  }

  useEffect(() => {

    const getProductsData = async () => {
      let response = await axios.get('/api/products');
      setProducts(response.data);
    };
    getProductsData();

    loadCartData();

  }, []);

  return (
    <Routes>
      <Route index element={<HomePage products={products} cart={cart} loadCartData={loadCartData} />} />
      <Route path="/checkout" element={<CheckoutPage cart={cart} loadCartData={loadCartData} />} />
      <Route path="/orders" element={<OrdersPage cart={cart} />} ></Route>
      <Route path="/tracking" element={<TrackingPage />}></Route>
    </Routes>

  )
  
}

export default App
