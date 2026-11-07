const jwt = require('jsonwebtoken');

exports.proteger = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.redirect('/login');
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.clearCookie('token');
    res.redirect('/login');
  }
};

exports.soloAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).send('Acceso denegado: solo administradores');
  }
  next();
};