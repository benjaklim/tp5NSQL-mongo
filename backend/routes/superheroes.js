const express = require('express');
const router = express.Router();
const Superhero = require('../models/Superhero');

// 1. OBTENER todos los superhéroes (o filtrar por casa mediante query params)
router.get('/', async (req, res) => {
  try {
    // Si nos pasan "?casa=Marvel" en la URL, filtramos. Si no, trae todos.
    const filtro = req.query.casa ? { casa: req.query.casa } : {};
    const superheroes = await Superhero.find(filtro);
    res.json(superheroes);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los superhéroes' });
  }
});

// 2. OBTENER un solo superhéroe por su ID (Para la vista de detalle)
router.get('/:id', async (req, res) => {
  try {
    const superhero = await Superhero.findById(req.params.id);
    if (!superhero) return res.status(404).json({ error: 'Superhéroe no encontrado' });
    res.json(superhero);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar el superhéroe' });
  }
});

// 3. CARGAR (Crear) un nuevo superhéroe
router.post('/', async (req, res) => {
  try {
    const nuevoSuperhero = new Superhero(req.body);
    const superGuardado = await nuevoSuperhero.save();
    res.status(201).json(superGuardado);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear el superhéroe', detalle: error.message });
  }
});

// 4. ACTUALIZAR un superhéroe existente
router.put('/:id', async (req, res) => {
  try {
    const superActualizado = await Superhero.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } // Esto es para que nos devuelva el objeto ya modificado
    );
    if (!superActualizado) return res.status(404).json({ error: 'Superhéroe no encontrado' });
    res.json(superActualizado);
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar' });
  }
});

// 5. ELIMINAR un superhéroe
router.delete('/:id', async (req, res) => {
  try {
    const superEliminado = await Superhero.findByIdAndDelete(req.params.id);
    if (!superEliminado) return res.status(404).json({ error: 'Superhéroe no encontrado' });
    res.json({ mensaje: 'Superhéroe eliminado con éxito' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar' });
  }
});

module.exports = router;