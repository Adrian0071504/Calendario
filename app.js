require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const db = require('./config/database');
const nodemailer = require('nodemailer');
const cron = require('node-cron');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(cookieParser());
app.set('view engine', 'ejs');

app.use('/', require('./routes/auth'));
app.use('/', require('./routes/notas'));
app.get('/', (req, res) => res.redirect('/calendario'));

// ===== CRON: Notificaciones diarias =====
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const selectNotasHoy = db.prepare(
  'SELECT n.*, u.email FROM notas n JOIN users u ON u.id = n.user_id WHERE n.fecha = ? AND n.notificado = 0'
);
const marcarNotificado = db.prepare('UPDATE notas SET notificado = 1 WHERE id = ?');

cron.schedule('0 8 * * *', async () => {
  console.log('Ejecutando cron de notificaciones...');
  const hoy = new Date().toISOString().split('T')[0];
  try {
    const notasHoy = selectNotasHoy.all(hoy);
    for (const nota of notasHoy) {
      await transporter.sendMail({
        from: '"Calendario" <tu_correo@gmail.com>',
        to: nota.email,
        subject: 'Recordatorio: nota para hoy',
        text: `Tu nota para hoy ${nota.fecha}: ${nota.texto}`
      });
      marcarNotificado.run(nota.id);
      console.log(`Email enviado a ${nota.email}`);
    }
  } catch (error) {
    console.error('Error en cron:', error);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));