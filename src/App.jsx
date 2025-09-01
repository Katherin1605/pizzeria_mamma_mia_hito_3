import React, { useState } from 'react'
import Home from './componentes/Home'
import Navbar from './componentes/Navbar'
import Footer from './componentes/Footer'
import Cart from './componentes/Cart'
import { pizzaCart } from './assets/js/pizzas'

// import Register from './componentes/Register'
// import Login from './componentes/Login'
import './App.css'

const App = () => {
  const [cart, setCart] = useState(pizzaCart);

  // Función para agregar pizza al carrito
  const addToCart = (pizza) => {
    const existingItem = cart.find(item => item.id === pizza.id);
    
    if (existingItem) {
      // Si la pizza ya existe, aumentar la cantidad
      setCart(cart.map(item => 
        item.id === pizza.id 
          ? { ...item, count: item.count + 1 }
          : item
      ));
    } else {
      // Si es una pizza nueva, agregarla al carrito
      const newItem = {
        id: pizza.id,
        name: pizza.name,
        price: pizza.price,
        img: pizza.img,
        count: 1
      };
      setCart([...cart, newItem]);
    }
  };

  // Función para aumentar cantidad
  const increaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, count: item.count + 1 } : item
    ));
  };

  // Función para disminuir cantidad
  const decreaseQuantity = (id) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        if (item.count > 1) {
          return { ...item, count: item.count - 1 };
        } else {
          return null;
        }
      }
      return item;
    }).filter(item => item !== null));
  };

  return (
    <>
      <Navbar/>
      {/* <Login/> */}
      {/* <Register/> */}
      <Home addToCart={addToCart} />
      <Cart 
        cart={cart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
      />
      <Footer/>
    </>
  )
}

export default App
