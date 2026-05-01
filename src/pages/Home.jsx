import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

const categories = [
  { name: "smartphones", label: "Smartphones", emoji: "📱" },
  { name: "laptops", label: "Laptops", emoji: "💻" },
  { name: "tablets", label: "Tablets", emoji: "📟" },
  { name: "mobile-accessories", label: "Mobile Accessories", emoji: "🔌" },
  { name: "beauty", label: "Beauty", emoji: "💄" },
  { name: "skin-care", label: "Skin Care", emoji: "🧴" },
  { name: "fragrances", label: "Fragrances", emoji: "🌸" },
  { name: "mens-shoes", label: "Men's Shoes", emoji: "👟" },
  { name: "womens-shoes", label: "Women's Shoes", emoji: "👠" },
  { name: "mens-shirts", label: "Men's Shirts", emoji: "👔" },
  { name: "womens-dresses", label: "Dresses", emoji: "👗" },
  { name: "womens-bags", label: "Bags", emoji: "👜" },
  { name: "mens-watches", label: "Men's Watches", emoji: "⌚" },
  { name: "womens-watches", label: "Women's Watches", emoji: "⌚" },
  { name: "womens-jewellery", label: "Jewellery", emoji: "💍" },
  { name: "sunglasses", label: "Sunglasses", emoji: "🕶️" },
  { name: "sports-accessories", label: "Sports", emoji: "⚽" },
  { name: "furniture", label: "Furniture", emoji: "🛋️" },
  { name: "home-decoration", label: "Home Decor", emoji: "🏠" },
]

const BANNED = ['groceries', 'kitchen-accessories', 'vehicle', 'motorcycle']

const Home = () => {
  const [featured, setFeatured] = useState([])
  const [beauty, setBeauty] = useState([])
  const [phones, setPhones] = useState([])
  const [mensShoes, setMensShoes] = useState([])
  const [womensShoes, setWomensShoes] = useState([])
  const [dresses, setDresses] = useState([])
  const [shirts, setShirts] = useState([])
  const [jewellery, setJewellery] = useState([])
  const [fragrances, setFragrances] = useState([])
  const [furniture, setFurniture] = useState([])
  const [watches, setWatches] = useState([])
  const [tablets, setTablets] = useState([])
  const [mobileAcc, setMobileAcc] = useState([])
  const [womensWatches, setWomensWatches] = useState([])
  const [homeDecor, setHomeDecor] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=200')
      .then(res => res.json())
      .then(data => {
        const clean = data.products.filter(p => !BANNED.includes(p.category))
        setFeatured(clean.slice(0, 12))
        setLoading(false)
      })

    const fetchCategory = (cat, setter) => {
      fetch(`https://dummyjson.com/products/category/${cat}`)
        .then(res => res.json())
        .then(data => setter(data.products))
    }

    fetchCategory('beauty', setBeauty)
    fetchCategory('smartphones', setPhones)
    fetchCategory('mens-shoes', setMensShoes)
    fetchCategory('womens-shoes', setWomensShoes)
    fetchCategory('womens-dresses', setDresses)
    fetchCategory('mens-shirts', setShirts)
    fetchCategory('womens-jewellery', setJewellery)
    fetchCategory('fragrances', setFragrances)
    fetchCategory('furniture', setFurniture)
    fetchCategory('mens-watches', setWatches)
    fetchCategory('tablets', setTablets)
    fetchCategory('mobile-accessories', setMobileAcc)
    fetchCategory('womens-watches', setWomensWatches)
    fetchCategory('home-decoration', setHomeDecor)
  }, [])

  const Section = ({ title, link, products }) => (
    products.length === 0 ? null :
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-primary">{title}</h2>
        <Link to={link} className="text-accent hover:underline text-sm">View All →</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )

  return (
    <div className="bg-lightBg min-h-screen">

      {/* Hero */}
      <div className="bg-gradient-to-r from-primary to-slate-800 text-white text-center py-20 px-4">
        <p className="text-accent font-semibold mb-2 uppercase tracking-widest text-sm">
          ✨ New Season Arrivals
        </p>
        <h1 className="text-5xl font-bold mb-4">
          Welcome to <span className="text-accent">Zenvia</span>
        </h1>
        <p className="text-lg mb-8 text-gray-300 max-w-xl mx-auto">
          Fashion, Electronics, Beauty & More — Sabse Saste Daam Pe!
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/products"
            className="bg-accent hover:bg-accentHover text-white px-8 py-3 rounded-full font-semibold transition">
            Shop Now →
          </Link>
          <Link to="/products?category=beauty"
            className="border border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-primary transition">
            Explore Beauty 💄
          </Link>
        </div>
      </div>

      {/* Sale Banner */}
      <div className="bg-accent text-white text-center py-3 px-4 font-semibold text-sm">
        🔥 MEGA SALE — Electronics & Fashion pe 50% tak ki chhoot!
        <Link to="/products" className="ml-3 underline">Abhi Dekho</Link>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-primary">🛍️ Shop by Category</h2>
          <Link to="/products" className="text-accent hover:underline text-sm">View All →</Link>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map(cat => (
            <Link key={cat.name} to={`/products?category=${cat.name}`}
              className="bg-white rounded-2xl shadow p-4 text-center hover:shadow-lg hover:border-accent border-2 border-transparent transition flex flex-col items-center gap-2">
              <div className="text-3xl">{cat.emoji}</div>
              <div className="font-semibold text-primary text-xs">{cat.label}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-primary">🛍️ Featured Products</h2>
          <Link to="/products" className="text-accent hover:underline text-sm">View All →</Link>
        </div>
        {loading ? <Loader /> : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>

      {/* Offer Banners */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/products?category=mens-shoes"
            className="bg-gradient-to-r from-orange-500 to-orange-700 text-white rounded-2xl p-6 flex flex-col gap-2 hover:opacity-90 transition">
            <p className="text-xs uppercase tracking-widest">New Arrivals</p>
            <h3 className="text-2xl font-bold">Men's Shoes 👟</h3>
            <p className="text-orange-100 text-sm">From ₹2,500</p>
            <span className="bg-white text-orange-600 px-3 py-1 rounded-full font-semibold w-fit text-xs">Shop Now →</span>
          </Link>
          <Link to="/products?category=womens-dresses"
            className="bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-2xl p-6 flex flex-col gap-2 hover:opacity-90 transition">
            <p className="text-xs uppercase tracking-widest">Trending</p>
            <h3 className="text-2xl font-bold">Women's Dresses 👗</h3>
            <p className="text-pink-100 text-sm">40% tak Off</p>
            <span className="bg-white text-pink-600 px-3 py-1 rounded-full font-semibold w-fit text-xs">Explore →</span>
          </Link>
          <Link to="/products?category=fragrances"
            className="bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-2xl p-6 flex flex-col gap-2 hover:opacity-90 transition">
            <p className="text-xs uppercase tracking-widest">Luxury</p>
            <h3 className="text-2xl font-bold">Fragrances 🌸</h3>
            <p className="text-purple-100 text-sm">Premium Collection</p>
            <span className="bg-white text-purple-600 px-3 py-1 rounded-full font-semibold w-fit text-xs">Shop Now →</span>
          </Link>
        </div>
      </div>

      {/* Electronics */}
      <div className="bg-slate-50 py-2">
        <Section title="📱 Best Selling Phones" link="/products?category=smartphones" products={phones} />
        <Section title="📟 Tablets" link="/products?category=tablets" products={tablets} />
        <Section title="🔌 Mobile Accessories" link="/products?category=mobile-accessories" products={mobileAcc} />
      </div>

      {/* Beauty */}
      <Section title="💄 Beauty & Makeup" link="/products?category=beauty" products={beauty} />
      <Section title="🌸 Fragrances" link="/products?category=fragrances" products={fragrances} />

      {/* Men's Fashion */}
      <div className="bg-slate-50 py-2">
        <Section title="👔 Men's Shirts" link="/products?category=mens-shirts" products={shirts} />
        <Section title="👟 Men's Shoes" link="/products?category=mens-shoes" products={mensShoes} />
        <Section title="⌚ Men's Watches" link="/products?category=mens-watches" products={watches} />
      </div>

      {/* Women's Fashion */}
      <div className="bg-pink-50 py-2">
        <Section title="👗 Women's Dresses" link="/products?category=womens-dresses" products={dresses} />
        <Section title="👠 Women's Shoes" link="/products?category=womens-shoes" products={womensShoes} />
        <Section title="💍 Women's Jewellery" link="/products?category=womens-jewellery" products={jewellery} />
        <Section title="⌚ Women's Watches" link="/products?category=womens-watches" products={womensWatches} />
      </div>

      {/* Home */}
      <div className="bg-amber-50 py-2">
        <Section title="🛋️ Furniture" link="/products?category=furniture" products={furniture} />
        <Section title="🏠 Home Decoration" link="/products?category=home-decoration" products={homeDecor} />
      </div>

      {/* Bottom Banner */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-primary to-slate-700 rounded-2xl p-10 text-white text-center">
          <h2 className="text-3xl font-bold mb-2">🎉 Special Offer!</h2>
          <p className="text-gray-300 mb-6">Aaj hi order karo — Free Delivery on orders above ₹999!</p>
          <Link to="/products"
            className="bg-accent hover:bg-accentHover text-white px-8 py-3 rounded-full font-semibold transition">
            Shop Now →
          </Link>
        </div>
      </div>

    </div>
  )
}

export default Home