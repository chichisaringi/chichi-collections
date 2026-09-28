import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const SHIPPING_ZONES = [
  {
    id: 'pickup',
    label: 'Shop Pickup',
    price: 0,
    description: 'Free — collect from our shop'
  },
  {
    id: 'zone_a',
    label: 'Zone A — CBD and within CBD',
    price: 100,
    description: 'CBD and within CBD'
  },
  {
    id: 'matatu',
    label: 'Matatu Parcel',
    price: 150,
    description: 'Strictly within Nairobi, Thika town and Thika Makongeni. Please identify your preferred sacco if any above'
  },
  {
    id: 'zone_b',
    label: 'Zone B',
    price: 250,
    description: 'Upperhill, Integrity Center, Highway Mall'
  },
  {
    id: 'zone_c',
    label: 'Zone C',
    price: 300,
    description: 'Kilimani, Kileleshwa, Westlands, Lang\'ata, Nairobi West, South C, South B, Madaraka, Hurlingham, Mbagathi, Strathmore, KNH, Statehouse rd'
  },
  {
    id: 'outside_1',
    label: 'Outside Nairobi Zone 1',
    price: 350,
    description: 'Nakuru, Nyeri, Machakos, Makueni, Narok, Nanyuki, Kisumu, Bungoma, Isiolo, Mombasa and all other Kenyan counties except Zone 2'
  },
  {
    id: 'zone_d',
    label: 'Zone D',
    price: 350,
    description: 'Lavington, Imara Daima, TRM Drive, Ngong road (upto Apple woods), Junction Mall, Garden City, Roasters, Garden Estate'
  },
  {
    id: 'zone_e',
    label: 'Zone E',
    price: 400,
    description: 'Nyayo, Donholm, Embakasi, Buruburu, Village Market, Race course, USIU, Mirema Drive, Lumumba Drive, Gigiri, Industrial Area'
  },
  {
    id: 'zone_f',
    label: 'Zone F',
    price: 450,
    description: 'Kahawa Sukari, Kahawa Wendani, Ridgeways, Thindgws, Naivasha road (upto liri)'
  },
  {
    id: 'zone_g',
    label: 'Zone G',
    price: 500,
    description: 'Karen, Two rivers Mall, Roslyn Rivera, Kitusuru, Quickmart Ruaka'
  },
  {
    id: 'outside_2',
    label: 'Outside Nairobi Zone 2',
    price: 600,
    description: 'Moyale, Garissa, Wajir'
  },
  {
    id: 'zone_h',
    label: 'Zone H',
    price: 600,
    description: 'Gashie, Lower Kabete, Utawala, Gateway Mall, Syokimau great walls, Katani Syokimau, Wangige'
  },
  {
    id: 'zone_i',
    label: 'Zone I',
    price: 700,
    description: 'Rongai town, Maasai lounge'
  },
  {
    id: 'zone_j',
    label: 'Zone J',
    price: 1000,
    description: 'Kitengela'
  },
  {
    id: 'international',
    label: 'International Shipping',
    price: 0,
    description: 'WhatsApp us for a shipping quote'
  },
]

function Checkout() {
  const [cart, setCart] = useState([])
  const [shipping, setShipping] = useState('pickup')
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '',
    address: '', apartment: '', city: '', postalCode: '', mpesaPhone: ''
  })
  const navigate = useNavigate()

  useEffect(() => {
    const saved = localStorage.getItem('cart')
    if (saved) setCart(JSON.parse(saved))
  }, [])

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const selectedZone = SHIPPING_ZONES.find(z => z.id === shipping)
  const shippingCost = selectedZone?.price || 0
  const total = subtotal + shippingCost

  const handleMpesa = async () => {
    if (!form.firstName || !form.phone || !form.mpesaPhone) {
      alert('Please fill in your name, phone and Mpesa number')
      return
    }
    const user = JSON.parse(localStorage.getItem('user'))
    const token = localStorage.getItem('token')
    if (!user || !token) return navigate('/login')

    const res = await fetch('https://chichi-collections.onrender.com/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        items: cart,
        total,
        shippingMethod: selectedZone?.label,
        shippingCost,
        customerDetails: form
      })
    })

    const data = await res.json()
    if (res.ok) {
      localStorage.removeItem('cart')
      alert(`Order placed! ✅\n\nPay KSh ${total.toLocaleString()} via Mpesa:\nPaybill: 400200\nAccount: 1133388\nAmount: KSh ${total.toLocaleString()}\n\nYou will receive a prompt on your phone.\nYour order will be confirmed once payment is received.`)
      navigate('/account')
    }
  }

  const handleMpesa = async () => {
  if (!form.firstName || !form.phone || !form.mpesaPhone) {
    alert('Please fill in your name, phone and Mpesa number')
    return
  }
  const user = JSON.parse(localStorage.getItem('user'))
  const token = localStorage.getItem('token')
  if (!user || !token) return navigate('/login')

  try {
    const res = await fetch('https://chichi-collections.onrender.com/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        items: cart,
        shippingId: shipping,
        customerDetails: form
      })
    })

    const data = await res.json()
    if (res.ok) {
      // Use the total the server calculated, not the one on screen
      const finalTotal = data.order.total
      localStorage.removeItem('cart')
      alert(`Order placed! ✅\n\nPay KSh ${finalTotal.toLocaleString()} via Mpesa:\nPaybill: 400200\nAccount: 1133388\nAmount: KSh ${finalTotal.toLocaleString()}\n\nYour order will be confirmed once payment is received.`)
      navigate('/account')
    } else {
      alert(data.message || 'Could not place your order. Please try again.')
    }
  } catch {
    alert('Could not reach the server. Try again in a moment.')
  }
}

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        {/* LEFT */}
        <div>
          <h1 className="text-2xl tracking-widest mb-8">CHECKOUT</h1>

          {/* Contact */}
          <div className="mb-8">
            <h2 className="tracking-widest text-xs mb-4 text-gray-500">CONTACT</h2>
            <input
              placeholder="Email or mobile phone number"
              className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black mb-3"
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>

          {/* Delivery toggle */}
          <div className="mb-8">
            <h2 className="tracking-widest text-xs mb-4 text-gray-500">DELIVERY</h2>
            <div className="grid grid-cols-2 border border-gray-300 mb-6">
              <button className="py-3 text-xs tracking-widest border-r border-gray-300 bg-black text-white">
                SHIP
              </button>
              <button
                onClick={() => setShipping('pickup')}
                className={`py-3 text-xs tracking-widest ${shipping === 'pickup' ? 'bg-black text-white' : 'bg-white text-black'}`}
              >
                PICKUP
              </button>
            </div>

            <div className="mb-4">
              <label className="text-xs tracking-widest block mb-2">COUNTRY / REGION</label>
              <input
                defaultValue="Kenya"
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs tracking-widest block mb-2">FIRST NAME</label>
                <input
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                  onChange={e => setForm({ ...form, firstName: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs tracking-widest block mb-2">LAST NAME</label>
                <input
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                  onChange={e => setForm({ ...form, lastName: e.target.value })}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs tracking-widest block mb-2">ADDRESS</label>
              <input
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                onChange={e => setForm({ ...form, address: e.target.value })}
              />
            </div>

            <div className="mb-4">
              <label className="text-xs tracking-widest block mb-2">APARTMENT, SUITE, ETC. (OPTIONAL)</label>
              <input
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                onChange={e => setForm({ ...form, apartment: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs tracking-widest block mb-2">CITY</label>
                <input
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                  onChange={e => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs tracking-widest block mb-2">POSTAL CODE (OPTIONAL)</label>
                <input
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                  onChange={e => setForm({ ...form, postalCode: e.target.value })}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs tracking-widest block mb-2">PHONE</label>
              <input
                placeholder="07XXXXXXXX"
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          {/* Shipping Method */}
          <div className="mb-8">
            <h2 className="tracking-widest text-xs mb-4 text-gray-500">SHIPPING METHOD</h2>
            <div className="border border-gray-200 divide-y divide-gray-200">
              {SHIPPING_ZONES.map(zone => (
                <label
                  key={zone.id}
                  className={`flex items-start justify-between p-4 cursor-pointer transition-all ${
                    shipping === zone.id ? 'bg-gray-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      value={zone.id}
                      checked={shipping === zone.id}
                      onChange={() => setShipping(zone.id)}
                      className="mt-1"
                    />
                    <div>
                      <p className="text-sm font-medium tracking-widest">{zone.label}</p>
                      <p className="text-xs text-gray-500 mt-1">{zone.description}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium ml-4 whitespace-nowrap">
                    {zone.id === 'pickup' ? 'FREE' : zone.id === 'international' ? 'Quote' : `KSh ${zone.price}`}
                  </p>
                </label>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className="mb-8">
            <h2 className="tracking-widest text-xs mb-4 text-gray-500">PAYMENT</h2>
            <p className="text-xs text-gray-500 tracking-widest mb-4">All transactions are secure and encrypted.</p>

            <div className="border border-gray-200 p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm tracking-widest font-medium">MPESA</p>
                <div className="bg-green-600 text-white text-xs px-3 py-1 tracking-widest">M-PESA</div>
              </div>
              <div className="bg-green-50 border border-green-200 p-3 mb-4">
                <p className="text-xs text-green-800 tracking-widest">
                  Paybill: 400200 | Account: 1133388
                </p>
                <p className="text-xs text-green-700 mt-1">You will receive a prompt on your phone to enter your M-Pesa PIN.</p>
              </div>
              <label className="text-xs tracking-widest block mb-2">M-PESA PHONE NUMBER</label>
              <input
                placeholder="e.g. 2547XXXXXXXX"
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                onChange={e => setForm({ ...form, mpesaPhone: e.target.value })}
              />
            </div>
          </div>

          {/* Billing */}
          <div className="mb-8">
            <h2 className="tracking-widest text-xs mb-4 text-gray-500">BILLING ADDRESS</h2>
            <label className="flex items-center gap-3 p-4 border border-gray-200 cursor-pointer">
              <input type="radio" name="billing" defaultChecked />
              <p className="text-sm tracking-widest">Same as shipping address</p>
            </label>
          </div>

          {shipping === 'international' ? (
            <button
              onClick={handleWhatsapp}
              className="w-full bg-green-600 text-white py-4 tracking-widest text-sm hover:bg-green-700 transition-all"
            >
              WHATSAPP US FOR SHIPPING QUOTE
            </button>
          ) : (
            <button
              onClick={handleMpesa}
              className="w-full bg-black text-white py-4 tracking-widest text-sm hover:bg-[#c9a84c] transition-all"
            >
              PAY KSh {total.toLocaleString()} VIA MPESA
            </button>
          )}
        </div>

        {/* RIGHT — Order Summary */}
        <div>
          <div className="sticky top-10">
            <h2 className="tracking-widest text-xs mb-6 text-gray-500">ORDER SUMMARY</h2>
            <div className="border border-gray-200 p-6">
              {cart.map((item, i) => (
                <div key={i} className="flex justify-between items-start py-3 border-b border-gray-100">
                  <div className="flex gap-4">
                    <div className="bg-gray-100 w-16 h-16 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm tracking-widest">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">Size: {item.size}</p>
                      <p className="text-xs text-gray-500">Color: {item.color}</p>
                      <p className="text-xs text-gray-500">x{item.quantity}</p>
                    </div>
                  </div>
                  <p className="text-sm">KSh {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}

              <div className="mt-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="tracking-widest text-gray-500">SUBTOTAL</span>
                  <span>KSh {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="tracking-widest text-gray-500">SHIPPING</span>
                  <span>
                    {shipping === 'pickup' ? 'FREE' : shipping === 'international' ? 'TBD' : `KSh ${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between font-medium text-lg border-t border-gray-200 pt-4">
                  <span className="tracking-widest">TOTAL</span>
                  <span className="text-[#c9a84c]">KSh {total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Checkout