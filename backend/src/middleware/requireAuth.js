import jwt from 'jsonwebtoken'

export function requireAuth(request, response, next) {
  const authorization = request.get('authorization') || ''
  const [scheme, token] = authorization.split(' ')
  if (scheme !== 'Bearer' || !token) {
    response.status(401).json({ error: 'A valid bearer token is required.' })
    return
  }

  try {
    request.auth = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    response.status(401).json({ error: 'The session is invalid or has expired.' })
  }
}
