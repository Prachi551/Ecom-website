import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, clearCart } from '../redux/cartSlice'
import { Link } from 'react-router-dom'
import { FaTrash } from 'react-icons/fa'
import { toINR } from '../utils/helper'

const Cart = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) 


  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-lightBg flex flex-col items-center justify-center gap-4">
        <p className="text-6xl">🛒</p>
        <h2 className="text-2xl font-bold text-primary">Cart Khali Hai!</h2> 
        <Link to="/products" className="bg-accent text-white px-6 py-3 rounded-xl hover:bg-accentHover">
          Shopping Karo
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-lightBg min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-primary mb-6">🛒 Aapka Cart</h1>

        <div className="flex flex-col gap-4">
          {cartItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
              <img src={item.thumbnail} alt={item.title} className="h-20 w-20 object-cover rounded-lg" />
              <div className="flex-1">
                <p className="font-semibold text-primary line-clamp-1">{item.title}</p>
                <p className="text-accent font-bold">{toINR(item.price)}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">{toINR(item.price * item.quantity)}</p>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-400 hover:text-red-600 mt-2"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow p-6 mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-gray-500">Total Items: {cartItems.length}</p>
            <p className="text-2xl font-bold text-primary">
              Total: <span className="text-accent">{toINR(total)}</span>
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => dispatch(clearCart())}
              className="px-6 py-3 border-2 border-red-400 text-red-400 rounded-xl hover:bg-red-400 hover:text-white transition"
            >
              Cart Saaf Karo
            </button>
            <Link to="/checkout"
              className="px-6 py-3 bg-accent text-white rounded-xl hover:bg-accentHover transition font-semibold">
              Checkout Karo →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart 