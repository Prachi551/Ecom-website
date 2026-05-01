import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/cartSlice'
import { addToWishlist, removeFromWishlist } from '../redux/wishlistSlice'
import { FaHeart, FaRegHeart, FaShoppingCart, FaStar, FaArrowLeft } from 'react-icons/fa'
import { toINR } from '../utils/helper'
import Loader from '../components/Loader'

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImg, setSelectedImg] = useState(0)
  const [added, setAdded] = useState(false)

  const dispatch = useDispatch()
  const wishlistItems = useSelector(state => state.wishlist.items)
  const isWishlisted = wishlistItems.find(i => i.id === product?.id)

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
  }, [id])

  const handleAddToCart = () => {
    dispatch(addToCart(product))
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return <Loader />

  return (
    <div className="bg-lightBg min-h-screen py-10 px-4">

      <div className="max-w-5xl mx-auto mb-4">
        <Link to="/products" className="flex items-center gap-2 text-accent hover:underline text-sm">
          <FaArrowLeft /> Products Pe Wapas Jao
        </Link>
      </div>

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-10">

        {/* Images */}
        <div className="flex-1 flex flex-col gap-4">
          <img
            src={product.images?.[selectedImg] || product.thumbnail}
            alt={product.title}
            className="h-72 w-full object-contain rounded-xl border"
          />
          <div className="flex gap-2 overflow-x-auto">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={() => setSelectedImg(i)}
                className={`h-16 w-16 object-cover rounded-lg cursor-pointer border-2 ${selectedImg === i ? 'border-accent' : 'border-transparent'}`}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col gap-3">

          <span className="text-xs uppercase bg-orange-100 text-accent px-3 py-1 rounded-full w-fit font-semibold">
            {product.category}
          </span>

          <h1 className="text-2xl font-bold text-primary">{product.title}</h1>

          <p className="text-sm text-gray-500">
            Brand: <span className="font-semibold">{product.brand}</span>
          </p>

          <div className="flex items-center gap-2">
            <div className="flex text-yellow-400">
              {[...Array(Math.round(product.rating || 4))].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {product.rating} · {product.stock} stock mein hai
            </span>
          </div>

          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-accent">{toINR(product.price)}</p>
            {product.discountPercentage > 0 && (
              <span className="bg-red-100 text-red-500 text-sm font-semibold px-2 py-1 rounded-full">
                -{Math.round(product.discountPercentage)}% OFF
              </span>
            )}
          </div>

          <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold transition ${added ? 'bg-green-500' : 'bg-accent hover:bg-accentHover'}`}
            >
              <FaShoppingCart />
              {added ? 'Cart Mein Add Ho Gaya! ✓' : 'Cart Mein Daalo'}
            </button>

            <button
              onClick={() => isWishlisted
                ? dispatch(removeFromWishlist(product.id))
                : dispatch(addToWishlist(product))
              }
              className="px-5 py-3 rounded-xl border-2 border-accent text-accent hover:bg-accent hover:text-white transition"
            >
              {isWishlisted ? <FaHeart /> : <FaRegHeart />}
            </button>
          </div>

          {product.tags && (
            <div className="flex gap-2 flex-wrap mt-2">
              {product.tags.map(tag => (
                <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default ProductDetails