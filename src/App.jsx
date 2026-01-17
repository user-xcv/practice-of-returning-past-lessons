import axios from 'axios'
import { useEffect, useState } from 'react'
import Home from './Components/Home'
import Navbar from './Components/Navbar'

const App = () => {
  const [items, setItems] = useState([])
  useEffect(() => {
    const getItems = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/carts')
        setItems(response.data.carts)
      }
      catch (error) {
        console.log('axios xatolik')
      }
    }
    getItems()
  }, [])

  const [addToCart, setaddToCart] = useState(() => {
    const saved = localStorage.getItem('items')
    return saved ? JSON.parse(saved) : []
  })
  const setAdd = (product) => {
    setaddToCart((prev) => [...prev, product])
  }
  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(addToCart));
  }, [addToCart]);

  const removeFromCart = (productId) => {
    setaddToCart((prevItems) => {
      return prevItems.filter((item) => item.id !== productId);
    });
  };

  return (
    <>
      <Navbar addToCart={addToCart} removeFromCart={removeFromCart} setaddToCart={setaddToCart} />
      <Home items={items} setAdd={setAdd} />

    </>
  )
}

export default App
