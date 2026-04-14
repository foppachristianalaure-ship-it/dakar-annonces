// routes/categories.js -- version Lab 4 (Sequelize)
const express = require('express');
const router = express.Router();
const Annonce = require('../models/Annonce');

// GET /categories - liste des catégories distinctes
router.get('/', async (req, res) => {
  try {
    const annonces = await Annonce.findAll({
      attributes: ['categorie'] // sélectionner seulement la colonne categorie
    });

    // Extraire et dédoublonner les catégories
    const categories = [...new Set(annonces.map(a => a.categorie))].sort();

    res.json({
      total: categories.length,
      categories: categories
    });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

module.exports = router;