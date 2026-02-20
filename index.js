const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Puerto obligatorio para Render
const PORT = process.env.PORT || 3000;

// Base de datos simulada en memoria
let users = [
  { id: 1, name: "Juan", email: "juan@test.com" },
  { id: 2, name: "Maria", email: "maria@test.com" }
];

// Ruta raíz
app.get("/", (req, res) => {
  res.json({ message: "Servidor funcionando 🚀" });
});

// Obtener todos los usuarios
app.get("/users", (req, res) => {
  res.json(users);
});

// Crear usuario
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name y email son requeridos" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// Eliminar usuario
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  users = users.filter(user => user.id !== id);

  res.json({ message: "Usuario eliminado" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
