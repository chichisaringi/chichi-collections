import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Cart() {
  const [cart, setCart] = useState([])
  const navigate = useNavigate()
  const { t } = useTranslation()

  useEffect(() => {
    const saved = localStorage.getItem('cart')
    if (saved) setCart(JSON.parse(saved))
  }, [])

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index)
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }
  
  const updateQuantity = (index, change) => {
  const updated = cart.map((item, i) =>
    i === index
      ? { ...item, quantity: Math.min(10, Math.max(1, item.quantity + change)) }
      : item
  )
  setCart(updated)
  localStorage.setItem('cart', JSON.stringify(updated))
}


  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <p className="tracking-widest text-gray-500 mb-6 text-sm">{t('emptyCart')}</p>
      <a href="/products" className="border border-black px-8 py-3 tracking-widest text-sm hover:bg-black hover:text-white transition-all">
        {t('shopNow')}
      </a>
    </div>
  )

  return (
    <div className="px-6 md:px-10 py-10 md:py-16">
      <h1 className="text-2xl md:text-3xl tracking-widest mb-10">{t('yourCart')}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
        <div className="md:col-span-2">
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between items-center border-b border-gray-200 py-6">
              <div className="flex gap-4">
                <div className="bg-gray-100 w-20 h-20 md:w-24 md:h-24 flex-shrink-0"></div>
                <div>
                  <p className="tracking-widest text-xs md:text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500 mt-1">Size: {item.size} | Color: {item.color}</p>
                  <div className="flex items-center border border-gray-300 w-fit mt-2">
  <button
    onClick={() => updateQuantity(index, -1)}
    className="w-8 h-8 text-sm hover:bg-gray-100"
  >
    −
  </button>
  <span className="w-8 text-center text-xs">{item.quantity}</span>
  <button
    onClick={() => updateQuantity(index, 1)}
    className="w-8 h-8 text-sm hover:bg-gray-100"
  >
    +
  </button>
</div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-3">
                <p className="text-sm">KSh {item.price * item.quantity}</p>
                <button
                  onClick={() => removeItem(index)}
                  className="text-xs tracking-widest text-gray-400 hover:text-black"
                >
                  {t('remove')}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="border border-gray-200 p-6 md:p-8 h-fit">
          <h2 className="tracking-widest text-lg md:text-xl mb-6">{t('yourCart')}</h2>
          <div className="flex justify-between text-sm mb-4">
            <span className="tracking-widest">{t('subtotal')}</span>
            <span>KSh {total}</span>
          </div>
          <div className="flex justify-between text-sm mb-8">
            <span className="tracking-widest">{t('shipping')}</span>
            <span className="text-gray-500">Calculated at checkout</span>
          </div>
          <div className="flex justify-between font-medium mb-8">
            <span className="tracking-widest">{t('total')}</span>
            <span>KSh {total}</span>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-black text-white py-4 tracking-widest text-sm hover:bg-[#c9a84c] transition-all"
          >
            {t('checkout')}
          </button>
          <p className="text-xs text-gray-500 text-center mt-4 tracking-widest">{t('payViaMpesa')}</p>
        </div>
      </div>
    </div>
  )
}

export default Cart