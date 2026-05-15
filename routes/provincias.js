const express = require('express');
const router = express.Router();
const Provincia = require('../models/provincia');

// Obtener todas las provincias
router.get('/', async (req, res) => {
    try {
        const provincias = await Provincia.findAll();
        res.json(provincias);
    } catch (error) {
        console.error('Error al obtener provincias:', error);
        res.status(500).json({ error: 'Error al obtener provincias' });
    }
});

// Obtener una provincia por ID
router.get('/:id', async (req, res) => {
    try {
        const provincia = await Provincia.findByPk(req.params.id);
        if (provincia) {
            res.json(provincia);
        } else {
            res.status(404).json({ error: 'Provincia no encontrada' });
        }
    } catch (error) {
        console.error('Error al obtener provincia:', error);
        res.status(500).json({ error: 'Error al obtener provincia' });
    }
});

// Crear una nueva provincia
router.post('/', async (req, res) => {
 try {
        const { nombre } = req.body;

        const existente = await Provincia.findOne({
            where: { nombre }
        });

        if (existente) {
            return res.status(409).json({
                error: 'Ya existe una provincia con ese nombre'
            });
        }

        const nuevaProvincia = await Provincia.create(req.body);
        res.status(201).json(nuevaProvincia);
    } catch (error) {
        console.error('Error al crear provincia:', error);
        res.status(500).json({ error: 'Error al crear provincia' });
    }
});

// Actualizar una provincia existente
router.put('/:id', async (req, res) => {
    try {
        const provincia = await Provincia.findByPk(req.params.id);
        if (provincia) {
            await provincia.update(req.body);
            res.json(provincia);
        } else {
            res.status(404).json({ error: 'Provincia no encontrada' });
        }
    } catch (error) {
        console.error('Error al actualizar provincia:', error);
        res.status(500).json({ error: 'Error al actualizar provincia' });
    }
});

// Eliminar una provincia
router.delete('/:id', async (req, res) => {
    try {
        const provincia = await Provincia.findByPk(req.params.id);
        if (provincia) {
            await provincia.destroy();
            res.json({ message: 'Provincia eliminada correctamente' });
        } else {
            res.status(404).json({ error: 'Provincia no encontrada' });
        }
    } catch (error) {
        console.error('Error al eliminar provincia:', error);
        res.status(500).json({ error: 'Error al eliminar provincia' });
    }
});

module.exports = router;