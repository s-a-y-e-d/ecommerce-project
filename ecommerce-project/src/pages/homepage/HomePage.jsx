import { Header } from '../../components/Header'
//import { useState } from 'react'
import './HomePage.css'
import { Product } from './product';

export function HomePage({products, cart, loadCartData}) {
  
  return (
    
    <>
      <title>Ecommerce Project</title>

      <Header cart={cart}/>

      <div className="home-page">
        <div className="products-grid">
          {products.map((product) => {
            return (
              <Product product={product} loadCartData={loadCartData} key={product.id}/>
            );
          })}

        </div>
      </div>
    </>
  );
}