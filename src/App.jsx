import { useState } from 'react'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import products from './data/products'

const App = () => {
  const [cart, setCart]=useState([])
  

    const addTocart=(id)=>{
       const main = products.find((product)=>product.id === id)
       if (main){
        setCart([...cart, main])
        
       }
    }


    const removeAll =()=>{
      return setCart([])
    }


    const removeOne=(productId)=>{
      const filter = cart.filter((cart)=>cart.id!== productId)

      setCart(filter)
      
    }

  return (
    <div>
      <h1 className="flex justify-center items-center my-3 text-white text-3xl">
        سبد خرید مشتری
      </h1>
      <div className="flex flex-wrap gap-3 mycontainer">
        {' '}
        {products.map((product) => {
          return <ProductCard key={product.id} {...product} addTocart={addTocart} />
        })}
      </div>

      <div className="flex justify-center items-center">
        <Navbar removeAll={removeAll} cart={cart} removeOne={removeOne} />
      </div>
    </div>
  )
}

export default App
