import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { optimizeImage } from '../utils/optimizeImage'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const { t } = useTranslation()
  const [quantity, setQuantity] = useState(1)
  
  useEffect(() => {
    fetch(`https://chichi-collections.onrender.com/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
  }, [id])

  const addToCart = () => {
  if (!selectedSize || !selectedColor) {
    alert('Please select a size and color')
    return
  }
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')

  // Same product + size + color already in the cart? Add to that line instead of a duplicate
  const existing = cart.find(
    item => item.productId === product._id && item.size === selectedSize && item.color === selectedColor
  )

  if (existing) {
    existing.quantity += quantity
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      color: selectedColor,
      quantity
    })
  }

  localStorage.setItem('cart', JSON.stringify(cart))
  alert(`Added ${quantity} to cart!`)
  setQuantity(1)
}

  if (!product) return <div className="p-10 tracking-widest">{t('loading')}</div>

  const sizes = product.sizes && product.sizes.length > 0
    ? product.sizes
    : ['S', 'M', 'L', 'XL', 'XXL']

  const colors = product.colors && product.colors.length > 0
    ? product.colors
    : ['Black', 'Navy', 'Grey', 'White', 'Brown']

  return (
    <div className="px-6 md:px-10 py-10 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
         <div className="bg-gray-100 aspect-[3/4] md:aspect-auto md:h-[600px] overflow-hidden">
              {product.images?.[0] && (
              <img
                 src={optimizeImage(product.images[0], 1000)}
                 alt={product.name}
                 className="w-full h-full object-cover object-top"
              />
               )}
         </div>
      <div>
        <p className="text-xs tracking-widest text-gray-500 uppercase mb-2">{product.category}</p>
        <h1 className="text-2xl md:text-3xl tracking-widest mb-4">{product.name}</h1>
        <p className="text-lg md:text-xl mb-6">KSh {product.price}</p>
        <p className="text-sm text-gray-600 mb-8">{product.description}</p>

        <div className="mb-6">
          <p className="text-xs tracking-widest mb-3">{t('color')}</p>
          <div className="flex gap-2 flex-wrap">
            {colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`px-3 md:px-4 py-2 text-xs tracking-widest border transition-all ${
                  selectedColor === color ? 'bg-black text-white border-black' : 'border-gray-300 hover:border-black'
                }`}
              >
                {color.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <p className="text-xs tracking-widest mb-3">{t('size')}</p>
          <div className="flex gap-2 flex-wrap">
            {sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-10 h-10 md:w-12 md:h-12 text-xs tracking-widest border transition-all ${
                  selectedSize === size ? 'bg-black text-white border-black' : 'border-gray-300 hover:border-black'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-8">
  <p className="text-xs tracking-widest mb-3">QUANTITY</p>
  <div className="flex items-center border border-gray-300 w-fit">
    <button
      onClick={() => setQuantity(q => Math.max(1, q - 1))}
      className="w-10 h-10 md:w-12 md:h-12 text-lg hover:bg-gray-100"
    >
      −
    </button>
    <span className="w-12 text-center text-sm">{quantity}</span>
    <button
      onClick={() => setQuantity(q => Math.min(10, q + 1))}
      className="w-10 h-10 md:w-12 md:h-12 text-lg hover:bg-gray-100"
    >
      +
    </button>
  </div>
</div>

        <button
          onClick={addToCart}
          className="w-full bg-black text-white py-4 tracking-widest text-sm hover:bg-[#c9a84c] transition-all"
        >
          {t('addToCart')}
        </button>
      </div>
    </div>
  )
}

export default ProductDetail