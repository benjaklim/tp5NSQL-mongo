const mongoose = require('mongoose');

const superheroSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  nombreReal: { type: String, required: false },
  anioAparicion: { type: Number, required: true },
  casa: { type: String, enum: ['Marvel', 'DC'], required: true },
  biografia: { type: String, required: true },
  equipamiento: { type: [String], required: false },
  imagenes: { 
    type: [String], 
    required: true, 
    validate: [v => v.length >= 1, 'Debe tener al menos una imagen'] 
  }
});

module.exports = mongoose.model('Superhero', superheroSchema);