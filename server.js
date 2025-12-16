const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Datos en memoria (simula una base de datos)
let posts = [
  { id: 1, nombre: "Tutorial de React", tipo: "post" },
  { id: 2, nombre: "Propuesta Temporal de TC39", tipo: "post" },
  { id: 3, nombre: "Nuevo Post", tipo: "post" }
];

let nextId = 4;

/* =========================
   GET - Listar todos
========================= */
app.get('/api/posts', (req, res) => {
  res.json(posts);
});

/* =========================
   POST - Crear nuevo
========================= */
app.post('/api/posts', (req, res) => {
  const { nombre, tipo } = req.body;

  if (!nombre || !tipo) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }

  const nuevo = { id: nextId++, nombre, tipo };
  posts.push(nuevo);

  res.status(201).json(nuevo);
});

/* =========================
   PUT - Actualizar
========================= */
app.put('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, tipo } = req.body;

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  // Actualizar solo los campos enviados
  if (nombre) post.nombre = nombre;
  if (tipo) post.tipo = tipo;

  res.json(post);
});

/* =========================
   DELETE - Eliminar
========================= */
app.delete('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = posts.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  const eliminado = posts.splice(index, 1);
  res.json({ mensaje: "Post eliminado correctamente", post: eliminado[0] });
});

// Iniciar servidor
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
