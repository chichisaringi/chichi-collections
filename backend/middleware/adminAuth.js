import crypto from 'crypto'

const adminAuth = (req, res, next) => {
  const provided = Buffer.from(req.headers['x-admin-password'] || '')
  const expected = Buffer.from(process.env.ADMIN_PASSWORD || '')

  const ok =
    expected.length > 0 &&
    provided.length === expected.length &&
    crypto.timingSafeEqual(provided, expected)

  if (!ok) return res.status(401).json({ message: 'Not authorised' })
  next()
}

export default adminAuth