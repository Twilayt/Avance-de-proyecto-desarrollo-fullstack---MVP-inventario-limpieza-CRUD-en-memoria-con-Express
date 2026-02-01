const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

//  Arreglo en memoria: INVENTARIO de productos de limpieza (DISMAG)
let productos = [
  {
    "nombre": "Cloro",
    "categoria": "Desinfectante",
    "costo": 28,
    "stock": 15
  },
  {
    "nombre": "Jabón Líquido",
    "categoria": "Jabones",
    "costo": 45,
    "stock": 10
  },
  {
    "nombre": "Desengrasante",
    "categoria": "Multiusos",
    "costo": 55,
    "stock": 8
  }
];

//  GET – Listar productos
app.get('/productos', (req, res) => {
  res.json(productos);
});

//  POST – Crear producto
app.post('/productos', (req, res) => {
  const producto = req.body;

  // Validación básica (solo if, sin librerías extra)
  if (!producto.nombre || !producto.categoria || producto.costo === undefined || producto.stock === undefined) {
    return res.status(400).json({
      mensaje: "Faltan datos. Debes enviar: nombre, categoria, costo, stock"
    });
  }

  productos.push(producto);
  res.status(201).json(producto);
});

// PUT – Actualizar producto (id = índice del arreglo)
app.put('/productos/:id', (req, res) => {
  const id = req.params.id;

  // Validar que el id exista en el arreglo
  if (id < 0 || id >= productos.length) {
    return res.status(404).json({ mensaje: "Producto no encontrado" });
  }

  productos[id] = req.body;
  res.json(productos[id]);
});

// DELETE – Eliminar producto (id = índice del arreglo)
app.delete('/productos/:id', (req, res) => {
  const id = req.params.id;

  // Validar que el id exista en el arreglo
  if (id < 0 || id >= productos.length) {
    return res.status(404).json({ mensaje: "Producto no encontrado" });
  }

  productos.splice(id, 1);
  res.send('Producto eliminado');
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});
