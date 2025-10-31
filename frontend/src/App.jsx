import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Success from './pages/Success';
import Cancel from './pages/Cancel';

const App = () => {
  const products = [
    {
      name: "React T-Shirt",
      image:
        "https://images.pexels.com/photos/4016579/pexels-photo-4016579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: 20,
    },
    {
      name: "Node.js Hoodie",
      image:
        "https://images.pexels.com/photos/4016579/pexels-photo-4016579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: 35,
    },
    {
      name: "Fullstack Mug",
      image:
        "https://images.pexels.com/photos/4016579/pexels-photo-4016579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: 15,
    },
  ];

  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/success" element={<Success />} />
        <Route path="/cancel" element={<Cancel />} />
 

    </Routes>
  
    </BrowserRouter>
  )
    
}

export default App