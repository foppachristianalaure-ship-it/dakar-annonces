// routes/categories.js
const express = require('express');
const router = express.Router();
const annonces = require('../data/annonces');
// GET /categories - Liste des catégories distinctes
router.get('/', (req, res) => {
// Extraire toutes les catégories (avec doublons)
const toutesCategories = annonces.map(a => a.categorie);
// Supprimer les doublons avec Set
const categoriesUniques = [...new Set(toutesCategories)].sort();
res.json({
total: categoriesUniques.length,
categories: categoriesUniques
});
});
module.exports = router;