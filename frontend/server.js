const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const db = mysql.createPool({
  host: 'db',
  user: 'acme_user',
  password: 'acme1234',
  database: 'acme_db',
  waitForConnections: true,
  connectionLimit: 10
});

// GET - listar productos
app.get('/api/productos', (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST - agregar producto
app.post('/api/productos', (req, res) => {
  const { nombre, descripcion, precio, stock } = req.body;
  db.query(
    'INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)',
    [nombre, descripcion, precio, stock],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, mensaje: 'Producto agregado correctamente' });
    }
  );
});

app.listen(80, () => {
  console.log('Servidor ERP ACME corriendo en puerto 80');
});
