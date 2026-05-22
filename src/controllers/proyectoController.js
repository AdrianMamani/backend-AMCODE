const Proyecto = require('../models/proyectoModel');

const getProyectos = async (req, res) => {
    try {
        const proyectos = await Proyecto.getAll();
        res.status(200).json(proyectos);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los proyectos: ' + error.message });
    }
};

const createProyecto = async (req, res) => {
    try {
        const { nombre, enlace, video } = req.body;
        
        // Las imágenes van en public/uploads. 
        // Si usas una librería como multer, el nombre del archivo vendrá en req.file.filename
        const imagen = req.file ? `/uploads/${req.file.filename}` : req.body.imagen || null;

        if (!nombre) {
            return res.status(400).json({ error: 'El nombre del proyecto es obligatorio' });
        }

        const id = await Proyecto.create({ nombre, enlace, imagen, video });
        res.status(201).json({ message: 'Proyecto creado exitosamente', id });
    } catch (error) {
        res.status(500).json({ error: 'Error al crear el proyecto: ' + error.message });
    }
};

module.exports = {
    getProyectos,
    createProyecto
};