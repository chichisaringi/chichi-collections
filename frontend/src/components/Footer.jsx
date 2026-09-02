import { useTranslation } from 'react-i18next'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-black text-white px-6 md:px-10 py-12 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

        {/* Brand */}
        <div>
          <h3 className="text-lg font-bold tracking-widest mb-4">
            CHICHI COLLECTIONS
          </h3>

          <p className="text-xs text-gray-400 tracking-widest leading-relaxed">
            PREMIUM MEN'S ATTIRE. NAIROBI, KENYA.
          </p>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="text-xs tracking-widest font-medium mb-4 text-white">
            SHOP
          </h4>

          <div className="flex flex-col gap-3">
            <a
              href="/products"
              className="text-xs text-gray-400 tracking-widest hover:text-[#c9a84c] transition-all"
            >
              NEW IN
            </a>

            <a
              href="/products"
              className="text-xs text-gray-400 tracking-widest hover:text-[#c9a84c] transition-all"
            >
              ALL PRODUCTS
            </a>

            <a
              href="/cart"
              className="text-xs text-gray-400 tracking-widest hover:text-[#c9a84c] transition-all"
            >
              CART
            </a>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-xs tracking-widest font-medium mb-4 text-white">
            FOLLOW US
          </h4>

          <div className="flex flex-col gap-3">
            <a
              href="https://www.instagram.com/chichicollections254?igsi=OWtqbHB4ajU5NXY1&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gray-400 tracking-widest hover:text-[#c9a84c] transition-all"
            >
              INSTAGRAM
            </a>

            <a
              href="https://www.tiktok.com/@chichicollections254?_r=1&_t=ZS-99OPSEcKHYK"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gray-400 tracking-widest hover:text-[#c9a84c] transition-all"
            >
              TIKTOK
            </a>

            <a
              href="https://www.facebook.com/share/1DMXJrr7ie/?mibextid=wwXIfr"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gray-400 tracking-widest hover:text-[#c9a84c] transition-all"
            >
              FACEBOOK
            </a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

        <p className="text-xs text-gray-500 tracking-widest">
          © 2026 CHICHI COLLECTIONS. ALL RIGHTS RESERVED.
        </p>

        <p className="text-xs text-gray-500 tracking-widest">
          WEBSITE BY{' '}
          <a
            href="https://chichis-portfolio.netlify.app/"
            target="_blank"
            rel="noreferrer"
            className="text-[#c9a84c] hover:text-white transition-all"
          >
            CHICHI
          </a>
        </p>

      </div>
    </footer>
  )
}

export default Footer
