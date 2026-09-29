import crypto from 'crypto'

const revenueAuth = (req, res, next) => {
  const provided = Buffer.from(req.headers['x-revenue-password'] || '')
  const expected = Buffer.from(process.env.REVENUE_PASSWORD || '')

  const ok =
    expected.length > 0 &&
    provided.length === expected.length &&
    crypto.timingSafeEqual(provided, expected)

  if (!ok) return res.status(401).json({ message: 'Not authorised' })
  next()
}

export default revenueAuth