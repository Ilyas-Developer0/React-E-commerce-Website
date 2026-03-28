import { FaSearch, FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const Navbar = ({ onCartClick, searchQuery, onSearchChange }) => {
  const { cartItems } = useCart()
  const cartCount = cartItems.length

  return (
    <div className='flex items-center justify-around flex-col h-full w-full bg-red-500'>
      <div className='flex items-center justify-around w-full h-16 bg-orange-500'>
        <button className='text-white text-2xl font-bold'>MyShop</button>
        <div className="relative w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            className="w-full border border-gray-300 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-white placeholder-white"
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white" />
        </div>
        <button
          type='button'
          onClick={onCartClick}
          className="relative text-white focus:outline-none"
        >
          <FaShoppingCart size={30} color='white' className='hover:text-blue-200' />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 rounded-full bg-white text-orange-600 text-xs font-bold w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
export default Navbar