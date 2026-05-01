import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../redux/cartSlice'
import { useNavigate } from 'react-router-dom'
import { toINR } from '../utils/helper'

const Checkout = () => {
  const cartItems = useSelector(state => state.cart.items)
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '', email: '', address: '', city: '', card: ''
  })
  const [success, setSuccess] = useState(false)

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleOrder = () => {
    if (!form.name || !form.email || !form.address || !form.city || !form.card) {
      alert('Saari details bharo!')
      return
    }
    setSuccess(true)
    dispatch(clearCart())
    setTimeout(() => navigate('/'), 3000)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-lightBg flex flex-col items-center justify-center gap-4">
        <p className="text-6xl">🎉</p>
        <h2 className="text-3xl font-bold text-green-500">Order Place Ho Gaya!</h2>
        <p className="text-gray-500">Home page pe ja rahe hain...</p>
      </div>
    )
  }

  return (
    <div className="bg-lightBg min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">

        {/* Form */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-primary">📦 Delivery Details</h2>

          {[
            { label: 'Poora Naam', name: 'name', type: 'text' },
            { label: 'Email', name: 'email', type: 'email' },
            { label: 'Address', name: 'address', type: 'text' },
            { label: 'Shehar', name: 'city', type: 'text' },
            { label: 'Card Number', name: 'card', type: 'text' },
          ].map(field => (
            <div key={field.name}>
              <label className="text-sm text-gray-500">{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.label}
                className="w-full border px-4 py-2 rounded-lg mt-1 outline-none focus:border-accent"
              />
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-primary">🧾 Order Summary</h2>

          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between text-sm border-b pb-2">
              <span className="line-clamp-1 flex-1 text-gray-700">{item.title}</span>
              <span className="text-accent font-semibold ml-4">
                {toINR(item.price * item.quantity)}
              </span>
            </div>
          ))}

          <div className="flex justify-between font-bold text-lg mt-2">
            <span>Total</span>
            <span className="text-accent">{toINR(total)}</span>
          </div>

          <button
            onClick={handleOrder}
            className="w-full bg-accent hover:bg-accentHover text-white py-3 rounded-xl font-semibold mt-4 transition"
          >
            Order Karo 🎉
          </button>
        </div>

      </div>
    </div>
  )
}

export default Checkout