import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FaUser, FaShoppingCart, FaHeart, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa'

const Profile = () => {
  const cartItems = useSelector(state => state.cart.items)
  const wishlistItems = useSelector(state => state.wishlist.items)

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSave = () => {
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-lightBg min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">

        {/* Profile Header */}
        <div className="bg-gradient-to-r from-primary to-slate-700 rounded-2xl p-8 text-white flex items-center gap-6">
          <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-3xl font-bold">
            {form.name ? form.name.charAt(0).toUpperCase() : '👤'}
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              {form.name ? form.name : 'XYZ'}
            </h1>
            <p className="text-gray-300 text-sm">
              {form.email ? form.email : 'xyz@email.com'}
            </p>
            <p className="text-accent text-sm mt-1">✨ Zenvia Member</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <FaShoppingCart className="text-accent text-2xl mx-auto mb-2" />
            <p className="text-3xl font-bold text-primary">{cartItems.length}</p>
            <p className="text-gray-500 text-sm">Items in Cart</p>
            <Link to="/cart" className="text-accent text-xs hover:underline">View Cart →</Link>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <FaHeart className="text-red-400 text-2xl mx-auto mb-2" />
            <p className="text-3xl font-bold text-primary">{wishlistItems.length}</p>
            <p className="text-gray-500 text-sm">Wishlist Items</p>
            <Link to="/wishlist" className="text-accent text-xs hover:underline">View Wishlist →</Link>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center col-span-2 md:col-span-1">
            <FaUser className="text-indigo-400 text-2xl mx-auto mb-2" />
            <p className="text-3xl font-bold text-primary">✨</p>
            <p className="text-gray-500 text-sm">Premium Member</p>
            <p className="text-accent text-xs">Active</p>
          </div>
        </div>

        {/* Profile Form */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-primary">👤 Personal Details</h2>
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="bg-accent text-white px-4 py-2 rounded-lg text-sm hover:bg-accentHover"
              >
                Edit Profile
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-600"
              >
                {saved ? 'Saved! ✓' : 'Save Changes'}
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', name: 'name', icon: <FaUser />, placeholder: 'XYZ' },
              { label: 'Email', name: 'email', icon: <FaEnvelope />, placeholder: 'xyz@email.com' },
              { label: 'Phone', name: 'phone', icon: <FaPhone />, placeholder: '123-456-7890' },
              { label: 'Address', name: 'address', icon: <FaMapMarkerAlt />, placeholder: '123 Main St, City, State' },
            ].map(field => (
              <div key={field.name} className="flex flex-col gap-1">
                <label className="text-xs text-gray-500 flex items-center gap-1">
                  {field.icon} {field.label}
                </label>
                {editing ? (
                  <input
                    type="text"
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="border px-4 py-2 rounded-lg outline-none focus:border-accent text-sm"
                  />
                ) : (
                  <p className="bg-gray-50 px-4 py-2 rounded-lg text-sm text-gray-700">
                    {form[field.name] || field.placeholder}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold text-primary mb-4">🔗 Quick Links</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link to="/products"
              className="bg-accent text-white rounded-xl p-4 text-center hover:bg-accentHover transition">
              <p className="text-2xl mb-1">🛍️</p>
              <p className="text-sm font-semibold">Shop Now</p>
            </Link>
            <Link to="/cart"
              className="bg-primary text-white rounded-xl p-4 text-center hover:opacity-90 transition">
              <p className="text-2xl mb-1">🛒</p>
              <p className="text-sm font-semibold">My Cart</p>
            </Link>
            <Link to="/wishlist"
              className="bg-pink-500 text-white rounded-xl p-4 text-center hover:opacity-90 transition">
              <p className="text-2xl mb-1">💝</p>
              <p className="text-sm font-semibold">Wishlist</p>
            </Link>
            <Link to="/checkout"
              className="bg-green-500 text-white rounded-xl p-4 text-center hover:opacity-90 transition">
              <p className="text-2xl mb-1">✅</p>
              <p className="text-sm font-semibold">Checkout</p>
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Profile