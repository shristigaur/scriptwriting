const jwt = require('jsonwebtoken')

module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'changeme')
    req.user = { id: decoded.id }
    next()
  } catch (err) {
    return res.status(401).json({ msg: 'Token is not valid' })
  }
}
