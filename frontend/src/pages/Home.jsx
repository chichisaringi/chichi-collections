import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Home() {
  const [newIn, setNewIn] = useState([])
  const { t } = useTranslation()

  useEffect(() => {
    fetch('https://chichi-collections.onrender.com/api/products')
      .then(res => res.json())
      .then(data => setNewIn(Array.isArray(data) ? data.filter(p => p.isNewIn).slice(0, 3) : []))
  }, [])

  return (
    <div>
      <div className="bg-black text-white flex flex-col items-center justify-center h-screen px-6">
        <p className="tracking-widest text-xs md:text-sm mb-4 text-center">{t('newCollection')}</p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-widest mb-6 text-center">CHICHI</h1>
        <p className="tracking-widest text-xs md:text-sm mb-8 text-center">{t('premium')}</p>
        <Link to="/products" className="border border-white px-8 py-3 tracking-widest text-xs md:text-sm hover:bg-white hover:text-black transition-all">
          {t('shopNow')}
        </Link>
      </div>

      <div className="bg-[#c9a84c] text-black text-center py-4 tracking-widest text-xs md:text-sm font-medium px-4">
        {t('promo')}
      </div>

      <div className="px-6 md:px-10 py-16">
        <h2 className="text-xl md:text-2xl tracking-widest text-center mb-10">{t('newIn')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newIn.map(product => (
            <Link to={`/product/${product._id}`} key={product._id}>
              <div className="border border-gray-200 p-4 hover:shadow-md transition-all">
                <div className="bg-gray-100 h-64 md:h-80 mb-4"></div>
                <p className="text-xs tracking-widest text-gray-500 uppercase">{product.category}</p>
                <h2 className="text-sm font-medium mt-1">{product.name}</h2>
                <p className="text-sm mt-1">KSh {product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home