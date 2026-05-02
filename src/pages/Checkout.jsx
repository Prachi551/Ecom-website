import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../redux/cartSlice'
import { useNavigate } from 'react-router-dom'
import { toINR } from '../utils/helper'
import { FaCreditCard, FaMoneyBill, FaQrcode } from 'react-icons/fa'

const Checkout = () => {
  const cartItems = useSelector(state => state.cart.items)
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '', email: '', address: '', city: '', card: ''
  })
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [success, setSuccess] = useState(false)

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleOrder = () => {
    if (!form.name || !form.email || !form.address || !form.city) {
      alert('Please fill all fields!')
      return
    }
    if (paymentMethod === 'card' && !form.card) {
      alert('Please enter card number!')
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
        <h2 className="text-3xl font-bold text-green-500">Order Placed Successfully!</h2>
        <p className="text-gray-500">Redirecting to home page...</p>
      </div>
    )
  }

  return (
    <div className="bg-lightBg min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl shadow p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-accent font-semibold text-sm">
            <span className="bg-accent text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
            Cart
          </div>
          <div className="flex-1 h-1 bg-accent mx-2 rounded"></div>
          <div className="flex items-center gap-2 text-accent font-semibold text-sm">
            <span className="bg-accent text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
            Delivery
          </div>
          <div className="flex-1 h-1 bg-gray-200 mx-2 rounded"></div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span className="bg-gray-200 text-gray-500 w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
            Payment
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Left Side */}
          <div className="flex flex-col gap-6">

            {/* Delivery Details */}
            <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-primary">📦 Delivery Details</h2>
              {[
                { label: 'Full Name', name: 'name', type: 'text' },
                { label: 'Email', name: 'email', type: 'email' },
                { label: 'Address', name: 'address', type: 'text' },
                { label: 'City', name: 'city', type: 'text' },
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

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-primary">💳 Payment Method</h2>

              {/* Options */}
              <div className="flex flex-col gap-3">

                {/* Card */}
                <label className={`flex items-center gap-3 border-2 rounded-xl p-3 cursor-pointer transition ${paymentMethod === 'card' ? 'border-accent bg-orange-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                  />
                  <FaCreditCard className="text-accent" />
                  <span className="font-semibold text-sm">Credit / Debit Card</span>
                </label>

                {/* UPI/QR */}
                <label className={`flex items-center gap-3 border-2 rounded-xl p-3 cursor-pointer transition ${paymentMethod === 'upi' ? 'border-accent bg-orange-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                  />
                  <FaQrcode className="text-accent" />
                  <span className="font-semibold text-sm">UPI / QR Code</span>
                </label>

                {/* COD */}
                <label className={`flex items-center gap-3 border-2 rounded-xl p-3 cursor-pointer transition ${paymentMethod === 'cod' ? 'border-accent bg-orange-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <FaMoneyBill className="text-accent" />
                  <span className="font-semibold text-sm">Cash on Delivery</span>
                </label>

              </div>

              {/* Card Input */}
              {paymentMethod === 'card' && (
                <div>
                  <label className="text-sm text-gray-500">Card Number</label>
                  <input
                    type="text"
                    name="card"
                    value={form.card}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full border px-4 py-2 rounded-lg mt-1 outline-none focus:border-accent"
                  />
                </div>
              )}

              {/* UPI QR Code */}
              {paymentMethod === 'upi' && (
                <div className="flex flex-col items-center gap-3 bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500 font-semibold">Scan QR Code to Pay</p>
                  {/* QR Code Image */}
                  <div className="w-40 h-40 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center">
                    <div className="grid grid-cols-5 gap-1 p-2">
                      {[...Array(25)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-5 h-5 rounded-sm ${
                            [0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24,6,12,18,7,11,13,17].includes(i)
                              ? 'bg-primary'
                              : 'bg-white'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400">UPI ID: zenvia@upi</p>
                  <p className="text-accent font-bold">{toINR(total)}</p>
                </div>
              )}

              {/* COD Message */}
              {paymentMethod === 'cod' && (
                <div className="bg-green-50 rounded-xl p-4 text-center">
                  <p className="text-green-600 font-semibold">✅ Pay when your order arrives!</p>
                  <p className="text-gray-500 text-sm mt-1">Cash on Delivery available</p>
                </div>
              )}

            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4 h-fit">
            <h2 className="text-2xl font-bold text-primary">🧾 Order Summary</h2>

            {cartItems.map(item => (
              <div key={item.id} className="flex items-center gap-3 border-b pb-3">
                <img src={item.thumbnail} alt={item.title} className="w-12 h-12 object-cover rounded-lg" />
                <div className="flex-1">
                  <p className="text-sm font-semibold line-clamp-1">{item.title}</p>
                  <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                </div>
                <span className="text-accent font-semibold text-sm">
                  {toINR(item.price * item.quantity)}
                </span>
              </div>
            ))}

            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span>{toINR(total)}</span>
            </div>
            <div className="flex justify-between text-sm text-green-500">
              <span>Delivery</span>
              <span>{total * 84 > 999 ? 'FREE' : toINR(99)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-3">
              <span>Total</span>
              <span className="text-accent">{toINR(total)}</span>
            </div>

            <button
              onClick={handleOrder}
              className="w-full bg-accent hover:bg-accentHover text-white py-3 rounded-xl font-semibold mt-2 transition"
            >
              Place Order 🎉
            </button>

            <p className="text-xs text-gray-400 text-center">
              🔒 Secure & Encrypted Payment
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Checkout