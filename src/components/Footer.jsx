import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-primary text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">

        <div>
          <h3 className="text-accent font-bold text-xl mb-3">✨ Zenvia</h3>
          <p className="text-gray-400 text-sm">
            Your one-stop shop for Fashion, Electronics, Beauty & More!
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-3">Shop</h4>
          <ul className="text-gray-400 text-sm flex flex-col gap-2">
            <li><Link to="/products" className="hover:text-accent">All Products</Link></li>
            <li><Link to="/products?category=smartphones" className="hover:text-accent">Phones</Link></li>
            <li><Link to="/products?category=beauty" className="hover:text-accent">Beauty</Link></li>
            <li><Link to="/products?category=womens-dresses" className="hover:text-accent">Dresses</Link></li>
            <li><Link to="/products?category=furniture" className="hover:text-accent">Furniture</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Account</h4>
          <ul className="text-gray-400 text-sm flex flex-col gap-2">
            <li><Link to="/cart" className="hover:text-accent">Cart</Link></li>
            <li><Link to="/wishlist" className="hover:text-accent">Wishlist</Link></li>
            <li><Link to="/checkout" className="hover:text-accent">Checkout</Link></li>
            <li><Link to="/profile" className="hover:text-accent">Profile</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="text-gray-400 text-sm flex flex-col gap-2">
            <li>📧 support@zenvia.com</li>
            <li>📞 +91 98XXXXXXXX</li>
            <li>📍 New Delhi, India</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-700 text-center py-4 text-gray-500 text-sm">
        © 2026 Zenvia. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer 