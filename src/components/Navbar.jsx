import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FaShoppingCart, FaHeart, FaUser, FaSearch, FaSun, FaMoon } from 'react-icons/fa'
import { toggleTheme } from '../redux/themeSlice'
import { useState } from 'react'

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items)
  const wishlistItems = useSelector(state => state.wishlist.items)
  const isDark = useSelector(state => state.theme.isDark)
  const dispatch = useDispatch()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/products?search=${query}`)
    }
  }

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-lg">

      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3 max-w-7xl mx-auto">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-accent whitespace-nowrap">
          Zenvia ✨
        </Link>

        {/* Search Bar */}
        <div className="flex flex-1 mx-6">
          <input
            type="text"
            placeholder="Search products, brands..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            className="w-full px-4 py-2 text-black rounded-l-md outline-none text-sm"
          />
          <button
            onClick={handleSearch}
            className="bg-accent hover:bg-accentHover px-4 py-2 rounded-r-md"
          >
            <FaSearch />
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">

          {/* Dark Mode Toggle */}
          <button
            onClick={() => dispatch(toggleTheme())}
            className="flex flex-col items-center text-xs hover:text-accent"
          >
            {isDark ? <FaSun size={20} /> : <FaMoon size={20} />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <Link to="/wishlist" className="relative flex flex-col items-center text-xs hover:text-accent">
            <FaHeart size={20} />
            <span>Wishlist</span>
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative flex flex-col items-center text-xs hover:text-accent">
            <FaShoppingCart size={20} />
            <span>Cart</span>
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </Link>

          <Link to="/profile" className="flex flex-col items-center text-xs hover:text-accent">
            <FaUser size={20} />
            <span>Profile</span>
          </Link>

        </div>
      </div>

      {/* Bottom Nav Links */}
      <div className="bg-indigo-900 px-6 py-2 flex gap-5 text-xs overflow-x-auto whitespace-nowrap">
        <Link to="/products" className="hover:text-accent">🏠 All</Link>
        <Link to="/products?category=smartphones" className="hover:text-accent">📱 Phones</Link>
        <Link to="/products?category=laptops" className="hover:text-accent">💻 Laptops</Link>
        <Link to="/products?category=tablets" className="hover:text-accent">📟 Tablets</Link>
        <Link to="/products?category=mobile-accessories" className="hover:text-accent">🔌 Accessories</Link>
        <Link to="/products?category=beauty" className="hover:text-accent">💄 Beauty</Link>
        <Link to="/products?category=skin-care" className="hover:text-accent">🧴 Skin Care</Link>
        <Link to="/products?category=fragrances" className="hover:text-accent">🌸 Fragrances</Link>
        <Link to="/products?category=mens-shirts" className="hover:text-accent">👔 Men's Shirts</Link>
        <Link to="/products?category=mens-shoes" className="hover:text-accent">👟 Men's Shoes</Link>
        <Link to="/products?category=mens-watches" className="hover:text-accent">⌚ Men's Watches</Link>
        <Link to="/products?category=womens-dresses" className="hover:text-accent">👗 Dresses</Link>
        <Link to="/products?category=womens-shoes" className="hover:text-accent">👠 Women's Shoes</Link>
        <Link to="/products?category=womens-bags" className="hover:text-accent">👜 Bags</Link>
        <Link to="/products?category=womens-watches" className="hover:text-accent">⌚ Women's Watches</Link>
        <Link to="/products?category=womens-jewellery" className="hover:text-accent">💍 Jewellery</Link>
        <Link to="/products?category=sunglasses" className="hover:text-accent">🕶️ Sunglasses</Link>
        <Link to="/products?category=sports-accessories" className="hover:text-accent">⚽ Sports</Link>
        <Link to="/products?category=furniture" className="hover:text-accent">🛋️ Furniture</Link>
        <Link to="/products?category=home-decoration" className="hover:text-accent">🏠 Home Decor</Link>
      </div>

    </nav>
  )
}

export default Navbar 