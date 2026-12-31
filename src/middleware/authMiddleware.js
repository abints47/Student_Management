const jwt = require('jsonwebtoken');

// Verify the "Authorization: Bearer <token>" header and attach the decoded payload to req.user
const protect = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided.' });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized, token is invalid or expired.' });
  }
};

module.exports = protect;
