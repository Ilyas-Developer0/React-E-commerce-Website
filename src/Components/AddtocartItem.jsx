import React from 'react'
import { useCart } from '../context/CartContext'

const AddtocartItem = () => {
  const { cartItems, removeFromCart } = useCart()

  if (cartItems.length === 0) {
    return <div className='p-4 text-center text-red-600 font-bold '>Your cart is empty.</div>
  }

  return (
    <div className='p-4'>
      <h2 className='text-xl font-semibold mb-3'>Cart Items</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id} className='mb-4 flex flex-col gap-4 rounded-lg border border-gray-200 p-4 md:flex-row md:items-center md:justify-between'>
            <div className='flex items-center gap-4'>
              <img
                src={item.image}
                alt={item.title}
                className='h-20 w-20 rounded object-contain bg-white p-2'
              />
              <div>
                <div className='font-semibold'>{item.title}</div>
                <div className='text-orange-600 font-bold'>${item.price}</div>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className='bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-500'
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AddtocartItem
