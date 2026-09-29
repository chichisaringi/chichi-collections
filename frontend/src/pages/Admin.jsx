import { useState, useEffect } from 'react'
import { optimizeImage } from '../utils/optimizeImage'

const API = 'https://chichi-collections.onrender.com'
const MAX_IMAGES = 5

const emptyForm = {
  name: '', price: '', category: '', description: '', stock: '', isNewIn: false, sizes: [], colors: '',existingImages: []
}

function Admin() {
  const [adminUnlocked, setAdminUnlocked] = useState(false)
  const [revenueUnlocked, setRevenueUnlocked] = useState(false)
  const [adminPass, setAdminPass] = useState('')
  const [revenuePass, setRevenuePass] = useState('')
  const [tab, setTab] = useState('products')
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [imageFiles, setImageFiles] = useState([])
  const [previews, setPreviews] = useState([])
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [checkingRevenue, setCheckingRevenue] = useState(false)
  const [editingId, setEditingId] = useState(null)


  useEffect(() => {
    fetch(`${API}/api/products`)
      .then(res => res.json())
      .then(data => setProducts(Array.isArray(data) ? data : []))
  }, [])

  useEffect(() => {
    if (!adminUnlocked) return
    fetch(`${API}/api/orders/all`, {
      headers: { 'x-admin-password': adminPass }
    })
      .then(res => res.json())
      .then(data => setOrders(Array.isArray(data) ? data : []))
  }, [adminUnlocked])

  // Build preview thumbnails for the chosen files, and clean them up afterwards
  useEffect(() => {
    const urls = imageFiles.map(f => URL.createObjectURL(f))
    setPreviews(urls)
    return () => urls.forEach(u => URL.revokeObjectURL(u))
  }, [imageFiles])

  const unlockAdmin = async () => {
    try {
      const res = await fetch(`${API}/api/products/admin-check`, {
        method: 'POST',
        headers: { 'x-admin-password': adminPass }
      })
      if (res.ok) setAdminUnlocked(true)
      else alert('Wrong password!')
    } catch {
      alert('Could not reach the server. Try again in a moment.')
    }
  }

  const unlockRevenue = async () => {
  setCheckingRevenue(true)
  try {
    const res = await fetch(`${API}/api/orders/revenue-check`, {
      method: 'POST',
      headers: { 'x-revenue-password': revenuePass }
    })
    if (res.ok) setRevenueUnlocked(true)
    else alert('Wrong password!')
  } catch {
    alert('Could not reach the server. Try again in a moment.')
  }
  setCheckingRevenue(false)
}

  const handleFiles = (e) => {
    const picked = Array.from(e.target.files)
    const combined = [...imageFiles, ...picked]
    if (combined.length > MAX_IMAGES) {
      setMessage(`Maximum ${MAX_IMAGES} images per product`)
    }
    setImageFiles(combined.slice(0, MAX_IMAGES))
    e.target.value = ''
  }

  const removeImage = (index) => {
    setImageFiles(imageFiles.filter((_, i) => i !== index))
  }

  const saveProduct = async () => {
  if (!form.name || !form.price || !form.category) {
    setMessage('Please fill in name, price and category!')
    return
  }

  const data = new FormData()
  data.append('name', form.name)
  data.append('price', form.price)
  data.append('category', form.category)
  data.append('description', form.description)
  data.append('stock', form.stock)
  data.append('isNewIn', form.isNewIn)
  data.append('sizes', JSON.stringify(form.sizes))
  data.append('colors', form.colors)
  if (editingId) data.append('keepImages', JSON.stringify(form.existingImages || []))
  imageFiles.forEach(file => data.append('images', file))

  setUploading(true)
  setMessage('')
  try {
    const res = await fetch(`${API}/api/products${editingId ? '/' + editingId : ''}`, {
      method: editingId ? 'PUT' : 'POST',
      headers: { 'x-admin-password': adminPass },
      body: data
    })

    if (res.ok) {
      setMessage(editingId ? 'Product updated!' : 'Product added successfully!')
      setForm(emptyForm)
      setImageFiles([])
      setEditingId(null)
      const updated = await fetch(`${API}/api/products`).then(r => r.json())
      setProducts(Array.isArray(updated) ? updated : [])
    } else {
      const err = await res.json().catch(() => ({}))
      setMessage(err.message || 'Something went wrong')
    }
  } catch {
    setMessage('Could not reach the server. Try again in a moment.')
  }
  setUploading(false)
}

const startEdit = (p) => {
  setEditingId(p._id)
  setForm({
    name: p.name, price: p.price, category: p.category, description: p.description || '',
    stock: p.stock, isNewIn: p.isNewIn, sizes: p.sizes || [],
    colors: (p.colors || []).join(', '), existingImages: p.images || []
  })
  setImageFiles([])
  setTab('add product')
}

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return
    try {
      const res = await fetch(`${API}/api/products/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': adminPass }
      })
      if (res.ok) {
        setProducts(products.filter(p => p._id !== id))
      } else {
        alert('Could not delete the product')
      }
    } catch {
      alert('Could not reach the server. Try again in a moment.')
    }
  }

  const revenue = orders.reduce((sum, o) => sum + o.total, 0)
  const tabs = ['products', 'add product', 'orders', 'revenue']

  if (!adminUnlocked) return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="text-center w-full max-w-sm">
        <h1 className="text-3xl tracking-widest text-white mb-10">CHICHI ADMIN</h1>
        <input
          type="password"
          placeholder="Enter admin password"
          className="w-full px-4 py-3 text-sm tracking-widest outline-none bg-[#c9a84c] mb-4"
          onChange={e => setAdminPass(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && unlockAdmin()}
        />
        <button
          onClick={unlockAdmin}
          className="w-full bg-[#c9a84c] text-black py-3 tracking-widest text-sm"
        >
          ENTER
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-black text-white px-6 md:px-10 py-6">
        <h1 className="text-xl md:text-2xl tracking-widest">CHICHI ADMIN</h1>
      </div>

      <div className="flex border-b border-gray-200 bg-white px-4 md:px-10 overflow-x-auto">
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 md:px-6 py-4 text-xs tracking-widest transition-all whitespace-nowrap ${
              tab === t ? 'border-b-2 border-black font-medium' : 'text-gray-500 hover:text-black'
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="px-4 md:px-10 py-6 md:py-10">

        {tab === 'products' && (
          <div>
            <h2 className="tracking-widest text-xl mb-6">ALL PRODUCTS ({products.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.map(p => (
                <div key={p._id} className="bg-white border border-gray-200 p-6">
                  <div className="bg-gray-100 h-40 mb-4 overflow-hidden">
                    {p.images?.[0] && (
                      <img
                        src={optimizeImage(p.images[0], 400)}
                        alt={p.name}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <p className="text-xs tracking-widest text-gray-500 uppercase mb-1">{p.category}</p>
                  <p className="font-medium mb-1">{p.name}</p>
                  <p className="text-sm mb-1">KSh {p.price}</p>
                  <p className="text-xs text-gray-500 mb-4">Stock: {p.stock}</p>
                  <button
                    onClick={() => deleteProduct(p._id)}
                    className="text-xs tracking-widest text-red-400 hover:text-red-600"
                  >
                    DELETE
                  </button>
                  <button onClick={() => startEdit(p)} className="text-xs tracking-widest text-blue-500 hover:text-blue-700 mr-4">
                   EDIT
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'add product' && (
          <div className="max-w-lg">
            <h2 className="tracking-widest text-xl mb-6">ADD NEW PRODUCT</h2>
            {message && (
              <p className={`text-sm mb-4 tracking-widest ${message.includes('successfully') ? 'text-green-600' : 'text-red-500'}`}>
                {message}
              </p>
            )}

            {[
              { label: 'Product Name', key: 'name' },
              { label: 'Price (KSh)', key: 'price' },
              { label: 'Category', key: 'category' },
              { label: 'Description', key: 'description' },
              { label: 'Stock', key: 'stock' }
            ].map(field => (
              <div key={field.key} className="mb-4">
                <label className="text-xs tracking-widest block mb-2">{field.label.toUpperCase()}</label>
                <input
                  value={form[field.key]}
                  onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>
            ))}

            <div className="mb-6">
              <label className="text-xs tracking-widest block mb-2">
                PRODUCT IMAGES (up to {MAX_IMAGES}, first one is the main photo)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFiles}
                disabled={imageFiles.length >= MAX_IMAGES}
                className="w-full border border-gray-300 px-4 py-3 text-sm"
              />
              {previews.length > 0 && (
                <div className="flex gap-3 flex-wrap mt-3">
                  {previews.map((src, i) => (
                    <div key={src} className="relative w-20 h-20 bg-gray-100 border border-gray-200">
                      <img src={src} alt="" className="w-full h-full object-contain" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute -top-2 -right-2 bg-black text-white w-5 h-5 text-xs rounded-full"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mb-4">
              <label className="text-xs tracking-widest block mb-2">AVAILABLE COLORS (comma separated)</label>
              <input
                value={form.colors}
                onChange={e => setForm({ ...form, colors: e.target.value })}
                placeholder="e.g. Black, Navy, Grey, White"
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>

            <div className="mb-6">
              <label className="text-xs tracking-widest block mb-3">AVAILABLE SIZES</label>
              <div className="mb-2">
                <p className="text-xs text-gray-500 tracking-widest mb-2">CLOTHING</p>
                <div className="flex gap-3 flex-wrap">
                  {['S','M','L','XL','XXL','XXXL','4XL','5XL','6XL'].map(size => (
                    <label key={size} className="flex items-center gap-1 text-xs tracking-widest cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.sizes.includes(size)}
                        onChange={e => {
                          const updated = e.target.checked
                            ? [...form.sizes, size]
                            : form.sizes.filter(s => s !== size)
                          setForm({ ...form, sizes: updated })
                        }}
                      />
                      {size}
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-3">
                <p className="text-xs text-gray-500 tracking-widest mb-2">TROUSER/WAIST</p>
                <div className="flex gap-3 flex-wrap">
                  {['30','32','34','36','38','40','42','44','46'].map(size => (
                    <label key={size} className="flex items-center gap-1 text-xs tracking-widest cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.sizes.includes(size)}
                        onChange={e => {
                          const updated = e.target.checked
                            ? [...form.sizes, size]
                            : form.sizes.filter(s => s !== size)
                          setForm({ ...form, sizes: updated })
                        }}
                      />
                      {size}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-6 flex items-center gap-3">
              <input
                type="checkbox"
                checked={form.isNewIn}
                onChange={e => setForm({ ...form, isNewIn: e.target.checked })}
                id="newIn"
              />
              <label htmlFor="newIn" className="text-xs tracking-widest">MARK AS NEW IN</label>
            </div>
            <button
  onClick={saveProduct}
  disabled={uploading}
  className="w-full bg-black text-white py-4 tracking-widest text-sm hover:bg-[#c9a84c] transition-all disabled:opacity-50"
>
  {uploading ? 'UPLOADING...' : editingId ? 'UPDATE PRODUCT' : 'ADD PRODUCT'}
</button>

          </div>
        )}

        {tab === 'orders' && (
          <div>
            <h2 className="tracking-widest text-xl mb-6">ALL ORDERS ({orders.length})</h2>
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order._id} className="bg-white border border-gray-200 p-4 md:p-6">
                  <div className="flex flex-wrap justify-between items-start mb-4 gap-3">
                    <div>
                      <p className="text-xs tracking-widest text-gray-500">ORDER ID</p>
                      <p className="text-xs md:text-sm font-mono">{order._id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs tracking-widest text-gray-500">TOTAL</p>
                      <p className="font-medium">KSh {order.total}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs tracking-widest text-gray-500">STATUS</p>
                      <p className={`text-xs tracking-widest font-medium ${
                        order.status === 'paid' ? 'text-green-600' : 'text-yellow-600'
                      }`}>{order.status.toUpperCase()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs tracking-widest text-gray-500">CUSTOMER</p>
                      <p className="text-sm">{order.userId?.name || 'Unknown'}</p>
                    </div>
                  </div>

                  {order.customerDetails && (
                    <div className="bg-gray-50 p-4 mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-1">FULL NAME</p>
                        <p className="text-sm">{order.customerDetails.firstName} {order.customerDetails.lastName}</p>
                      </div>
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-1">PHONE</p>
                        <p className="text-sm">{order.customerDetails.phone}</p>
                      </div>
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-1">MPESA NUMBER</p>
                        <p className="text-sm">{order.customerDetails.mpesaPhone}</p>
                      </div>
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-1">ADDRESS</p>
                        <p className="text-sm">{order.customerDetails.address} {order.customerDetails.apartment}</p>
                      </div>
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-1">CITY / TOWN</p>
                        <p className="text-sm">{order.customerDetails.city}</p>
                      </div>
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-1">COUNTRY</p>
                        <p className="text-sm">{order.customerDetails.country}</p>
                      </div>
                    </div>
                  )}

                  <div className="bg-blue-50 p-4 mb-4">
                    <p className="text-xs tracking-widest text-gray-500 mb-1">SHIPPING METHOD</p>
                    <p className="text-sm font-medium">{order.shippingMethod || 'Not specified'}</p>
                    <p className="text-xs text-gray-500 mt-1">Shipping cost: KSh {order.shippingCost || 0}</p>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs tracking-widest text-gray-500 mb-2">ITEMS</p>
                    {order.items.map((item, i) => (
                      <p key={i} className="text-xs text-gray-500 tracking-widest">
                        {item.name} — Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'revenue' && !revenueUnlocked && (
          <div className="max-w-sm mx-auto mt-20 text-center">
            <h2 className="tracking-widest text-xl mb-6">REVENUE ACCESS</h2>
            <input
              type="password"
              placeholder="Enter revenue password"
              className="w-full border border-gray-300 px-4 py-3 text-sm tracking-widest outline-none focus:border-black mb-4"
              onChange={e => setRevenuePass(e.target.value)}
            />
            <button
              onClick={unlockRevenue}
              disabled={checkingRevenue}
             className="w-full bg-black text-white py-4 tracking-widest text-sm hover:bg-[#c9a84c] transition-all disabled:opacity-50"
            >
              {checkingRevenue ? 'CHECKING...' : 'UNLOCK REVENUE'}
            </button>
          </div>
        )}

        {tab === 'revenue' && revenueUnlocked && (
          <div>
            <h2 className="tracking-widest text-xl mb-10">REVENUE OVERVIEW</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white border border-gray-200 p-8">
                <p className="text-xs tracking-widest text-gray-500 mb-2">TOTAL REVENUE</p>
                <p className="text-3xl font-bold">KSh {revenue.toLocaleString()}</p>
              </div>
              <div className="bg-white border border-gray-200 p-8">
                <p className="text-xs tracking-widest text-gray-500 mb-2">TOTAL ORDERS</p>
                <p className="text-3xl font-bold">{orders.length}</p>
              </div>
              <div className="bg-white border border-gray-200 p-8">
                <p className="text-xs tracking-widest text-gray-500 mb-2">PENDING ORDERS</p>
                <p className="text-3xl font-bold">{orders.filter(o => o.status === 'pending').length}</p>
              </div>
            </div>
            <div className="bg-white border border-gray-200 p-8">
              <h3 className="tracking-widest mb-6">RECENT ORDERS</h3>
              {orders.slice(0, 5).map(order => (
                <div key={order._id} className="flex justify-between py-3 border-b border-gray-100 text-sm flex-wrap gap-2">
                  <span className="text-gray-500 text-xs">{new Date(order.createdAt).toLocaleDateString()}</span>
                  <span className="tracking-widest text-xs">{order.userId?.name || 'Customer'}</span>
                  <span className={`text-xs tracking-widest ${order.status === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                    {order.status.toUpperCase()}
                  </span>
                  <span>KSh {order.total}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default Admin