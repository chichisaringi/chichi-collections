// The real shipping prices. The server trusts this list, never the browser.
export const SHIPPING_ZONES = [
  { id: 'pickup', label: 'Shop Pickup', price: 0 },
  { id: 'zone_a', label: 'Zone A — CBD and within CBD', price: 100 },
  { id: 'matatu', label: 'Matatu Parcel', price: 150 },
  { id: 'zone_b', label: 'Zone B', price: 250 },
  { id: 'zone_c', label: 'Zone C', price: 300 },
  { id: 'outside_1', label: 'Outside Nairobi Zone 1', price: 350 },
  { id: 'zone_d', label: 'Zone D', price: 350 },
  { id: 'zone_e', label: 'Zone E', price: 400 },
  { id: 'zone_f', label: 'Zone F', price: 450 },
  { id: 'zone_g', label: 'Zone G', price: 500 },
  { id: 'outside_2', label: 'Outside Nairobi Zone 2', price: 600 },
  { id: 'zone_h', label: 'Zone H', price: 600 },
  { id: 'zone_i', label: 'Zone I', price: 700 },
  { id: 'zone_j', label: 'Zone J', price: 1000 },
]
// International is left out on purpose: it's a WhatsApp quote, not a checkout order.