import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { optimizeImage } from '../utils/optimizeImage'

function Products() {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('all')
  const { t } = useTranslation()

  useEffect(() => {
    fetch('https://chichi-collections.onrender.com/api/products')
      .then(res => res.json())
      .then(data => setProducts(Array.isArray(data) ? data : []))
  }, [])

  const categories = ['all', ...new Set(products.map(p => p.category))]
  const filtered = category === 'all' ? products : products.filter(p => p.category === category)

  return (
    <div className="px-6 md:px-10 py-16">
      <h1 className="text-2xl md:text-3xl tracking-widest text-center mb-10">{t('allProducts')}</h1>

      <div className="flex gap-3 justify-center mb-10 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 md:px-6 py-2 text-xs tracking-widest border transition-all ${
              category === cat ? 'bg-black text-white border-black' : 'border-gray-300 hover:border-black'
            }`}
          >
            {cat === 'all' ? t('all') : cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
        {filtered.map(product => (
          <Link to={`/product/${product._id}`} key={product._id}>
            <div className="border border-gray-200 p-3 md:p-4 hover:shadow-md transition-all">
             <div className="bg-gray-100 aspect-[3/4] mb-4 overflow-hidden">
                 {product.images?.[0] && (
                   <img
                       src={optimizeImage(product.images[0], 600)}
                       alt={product.name}
                       loading="lazy"
                       className="w-full h-full object-cover object-top"
                  />
                  )}
             </div>
              <p className="text-xs tracking-widest text-gray-500 uppercase">{product.category}</p>
              <h2 className="text-xs md:text-sm font-medium mt-1">{product.name}</h2>
              <p className="text-xs md:text-sm mt-1">KSh {product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Products