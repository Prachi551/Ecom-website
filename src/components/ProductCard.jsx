import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/cartSlice'
import { addToWishlist, removeFromWishlist } from '../redux/wishlistSlice'
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import { toINR } from '../utils/helper'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const wishlistItems = useSelector(state => state.wishlist.items)
  const isWishlisted = wishlistItems.find(i => i.id === product.id)
  const originalPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2)

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group relative">

      {product.discountPercentage > 0 && (
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
          -{Math.round(product.discountPercentage)}%
        </div>
      )}

      <button
        onClick={() => isWishlisted
          ? dispatch(removeFromWishlist(product.id))
          : dispatch(addToWishlist(product))
        }
        className="absolute top-2 right-2 bg-white rounded-full p-1 shadow text-red-400 hover:text-red-600 z-10"
      >
        {isWishlisted ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
      </button>

      <Link to={`/product/${product.id}`}>
        <div className="overflow-hidden h-48 bg-gray-50">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="p-3 flex flex-col flex-1">
        <span className="text-xs text-orange-400 uppercase font-semibold">
          {product.category}
        </span>

        <Link to={`/product/${product.id}`}>
          <p className="text-sm text-gray-700 font-semibold line-clamp-2 mt-1 hover:text-accent">
            {product.title}
          </p>
        </Link>

        <div className="flex items-center gap-1 mt-2">
          <FaStar className="text-yellow-400 text-xs" />
          <span className="text-xs text-gray-600 font-semibold">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.stock} left)</span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <p className="text-accent font-bold text-lg">{toINR(product.price)}</p>
          {product.discountPercentage > 0 && (
            <p className="text-gray-400 line-through text-xs">{toINR(originalPrice)}</p>
          )}
        </div>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="mt-3 bg-accent hover:bg-accentHover text-white py-2 rounded-lg text-sm font-semibold transition"
        >
          Add to Cart 🛒
        </button>
      </div>
    </div>
  )
}

export default ProductCard