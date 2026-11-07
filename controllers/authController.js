const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Prepared statements
const insertUser = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)');
const findUserByEmail = db.prepare('SELECT * FROM users WHERE email = ?');

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    insertUser.run(email, hashedPassword);
    res.redirect('/login');
  } catch (error) {
    res.render('error', { mensaje: 'Error al registrar: ' + error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = findUserByEmail.get(email);
    if (!user) return res.render('error', { mensaje: 'Usuario no encontrado' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.render('error', { mensaje: 'Contraseña incorrecta' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    res.cookie('token', token, { httpOnly: true });
    res.redirect('/calendario');
  } catch (error) {
    res.render('error', { mensaje: error.message });
  }
};

exports.logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
};