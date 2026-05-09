CREATE DATABASE IF NOT EXISTS acme_db;
USE acme_db;

CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO productos (nombre, descripcion, precio, stock) VALUES
('Martillo', 'Martillo de acero 500g', 4990, 50),
('Destornillador', 'Destornillador Phillips #2', 2490, 100),
('Taladro', 'Taladro eléctrico 600W', 49990, 20);
