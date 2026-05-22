const db = require('../config/db');

const Proyecto = {
    // Obtener todos los proyectos
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM proyectos');
        return rows;
    },

    // Crear un nuevo proyecto
    create: async (data) => {
        const { nombre, enlace, imagen, video } = data;
        const [result] = await db.query(
            'INSERT INTO proyectos (nombre, enlace, imagen, video) VALUES (?, ?, ?, ?)',
            [nombre, enlace, imagen, video]
        );
        return result.insertId;
    }
};

module.exports = Proyecto;