const express = require("express");
const cors = require("cors");
const path = require("path");
const proyectoRoutes = require("./routes/proyectoRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Hacer accesible la carpeta public/uploads para las imágenes desde el navegador
app.use(express.static(path.join(__dirname, "../public")));

// Rutas de la API REST
app.use("/api/proyectos", proyectoRoutes);

module.exports = app;