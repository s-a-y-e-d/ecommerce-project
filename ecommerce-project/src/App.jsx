import axios from 'axios';
import { useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/CheckoutPage'
import { Routes, Route } from 'react-router'
import './App.css'
import { OrdersPage } from './pages/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);


  useEffect(() => {
    axios.get('/api/products')
      .then((response) => {
        setProducts(response.data);
      });

    axios.get('http://localhost:3000/api/cart-items?expand=product')
      .then((response) => {
        setCart(response.data);
      })
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage products={products} cart={cart} />} />
      <Route path="/checkout" element={<CheckoutPage cart={cart}/>} />
      <Route path="/orders" element={<OrdersPage />}></Route>
      <Route path="/tracking" element={<TrackingPage />}></Route>
    </Routes>

  )
}

export default App
