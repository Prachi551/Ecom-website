import { useDispatch, useSelector } from 'react-redux'
import { removeFromWishlist } from '../redux/wishlistSlice'
import { addToCart } from '../redux/cartSlice'
import { Link } from 'react-router-dom'
import { FaTrash } from 'react-icons/fa'
import { toINR } from '../utils/helper'

const Wishlist = () => {
  const dispatch = useDispatch()
  const wishlistItems = useSelector(state => state.wishlist.items)

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-lightBg flex flex-col items-center justify-center gap-4">
        <p className="text-4xl">💝</p>
        <h2 className="text-2xl font-bold text-primary">Your Wishlist is Empty!</h2>
        <Link to="/products" className="bg-accent text-white px-6 py-3 rounded-xl hover:bg-accentHover">
          Shop Now
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-lightBg min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-primary mb-6">💝 Your Wishlist</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {wishlistItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow p-4 flex flex-col">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-36 object-contain mx-auto"
              />
              <p className="text-sm font-semibold text-primary mt-3 line-clamp-2">
                {item.title}
              </p>
              <p className="text-accent font-bold mt-1">{toINR(item.price)}</p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => dispatch(addToCart(item))}
                  className="flex-1 bg-accent text-white py-2 rounded-lg text-sm hover:bg-accentHover"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  className="text-red-400 hover:text-red-600 px-2"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Wishlist 