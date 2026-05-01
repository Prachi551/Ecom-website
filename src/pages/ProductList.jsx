import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

const ProductList = () => {
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('default')
  const [search, setSearch] = useState('')

  const location = useLocation()
  const category = new URLSearchParams(location.search).get('category')
  const searchParam = new URLSearchParams(location.search).get('search')

  useEffect(() => {
    setLoading(true)
    const url = category
      ? `https://dummyjson.com/products/category/${category}?limit=100`
      : `https://dummyjson.com/products?limit=194`

    fetch(url)
      .then(res => res.json())
      .then(data => {
      const clean = data.products.filter(p => 
  !['groceries', 'kitchen-accessories', 'vehicle', 'motorcycle'].includes(p.category)
)
        setProducts(clean)
        setFiltered(clean)
        setLoading(false)
      })
  }, [category])

  useEffect(() => {
    let result = [...products]
    const searchQuery = search || searchParam || ''

    if (searchQuery) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (sort === 'low') result.sort((a, b) => a.price - b.price)
    if (sort === 'high') result.sort((a, b) => b.price - a.price)
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating)

    setFiltered(result)
  }, [search, sort, products, searchParam])

  return (
    <div className="bg-lightBg min-h-screen">

      {/* Header */}
      <div className="bg-primary text-white py-8 px-4 text-center">
        <h1 className="text-3xl font-bold capitalize">
          {category
            ? category.replace(/-/g, ' ')
            : searchParam
            ? `Results: "${searchParam}"`
            : 'All Products'}
        </h1>
        <p className="text-gray-400 mt-1 text-sm">{filtered.length} products found</p>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row gap-4 items-center justify-between bg-white shadow-sm rounded-xl my-4">
        <input
          type="text"
          placeholder="Search within results..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg w-full md:w-1/2 outline-none text-sm"
        />
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="border px-4 py-2 rounded-lg outline-none text-sm"
        >
          <option value="default">Sort: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-10">
        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">😕</p>
            <p className="text-gray-500 text-lg">No products found!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

    </div>
  )
}

export default ProductList 