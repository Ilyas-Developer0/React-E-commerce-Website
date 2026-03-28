import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Products from './Components/Products'
import AddtocartItem from './Components/AddtocartItem'
import { CartProvider } from './context/CartContext'

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleCartToggle = () => {
    setIsCartOpen((prev) => !prev)
  }

  const handleSearchChange = (value) => {
    setSearchQuery(value)
  }

  return (
    <CartProvider>
      <Navbar
        onCartClick={handleCartToggle}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />
      {isCartOpen ? <AddtocartItem /> : <Products searchQuery={searchQuery} />}
    </CartProvider>
  )
}

export default App
