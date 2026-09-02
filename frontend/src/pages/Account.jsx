import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Account() {
  const [orders, setOrders] = useState([])
  const [user, setUser] = useState(null)
  const navigate = useNavigate()
  const { t } = useTranslation()

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    if (!savedUser || !token) return navigate('/login')
    setUser(JSON.parse(savedUser))

    fetch('https://chichi-collections.onrender.com/api/orders/my', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setOrders(Array.isArray(data) ? data : []))
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="px-6 md:px-10 py-10 md:py-16">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-2xl md:text-3xl tracking-widest">{t('myAccount')}</h1>
        <button onClick={logout} className="text-xs tracking-widest text-gray-500 hover:text-black border border-gray-300 px-3 md:px-4 py-2">
          {t('logout')}
        </button>
      </div>

      {user && (
        <div className="mb-10 border border-gray-200 p-6 max-w-sm">
          <p className="text-xs tracking-widest text-gray-500 mb-1">{t('name')}</p>
          <p className="font-medium mb-4">{user.name}</p>
          <p className="text-xs tracking-widest text-gray-500 mb-1">{t('email')}</p>
          <p className="text-sm">{user.email}</p>
        </div>
      )}

      <h2 className="tracking-widest text-lg md:text-xl mb-6">{t('orderHistory')}</h2>
      {orders.length === 0 ? (
        <p className="text-gray-500 tracking-widest text-sm">{t('noOrders')}</p>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="border border-gray-200 p-4 md:p-6">
              <div className="flex justify-between mb-4 flex-wrap gap-2">
                <p className="text-xs text-gray-500 tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</p>
                <p className={`text-xs tracking-widest font-medium ${order.status === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                  {order.status.toUpperCase()}
                </p>
                <p className="text-sm font-medium">KSh {order.total}</p>
              </div>
              {order.items.map((item, i) => (
                <p key={i} className="text-xs text-gray-500 tracking-widest">
                  {item.name} — Size: {item.size} | Color: {item.color}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Account