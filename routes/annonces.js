// routes/annonces.js -- Version Lab 4 Complète (Sequelize)
const express = require('express');
const router = express.Router();
const Annonce = require('../models/Annonce'); // Import du modèle Sequelize
const { Op } = require('sequelize');         // Import des opérateurs Sequelize
/**
 * GET /api/stats : Compter les annonces par catégorie
 * Retourne une liste de catégories avec le nombre d'annonces pour chacune.
 */

router.get('/stats', async (req, res) => {
  try {
    const stats = await Annonce.findAll({
      // 1. On définit les colonnes à récupérer
      attributes: [
        'categorie', 
        [sequelize.fn('COUNT', sequelize.col('id')), 'total_annonces']
      ],
      // 2. On groupe les résultats par nom de catégorie
      group: ['categorie'],
      // 3. On trie par le compte décroissant (les plus représentées en premier)
      order: [[sequelize.literal('total_annonces'), 'DESC']]
    });

    res.json({
      success: true,
      donnees: stats
    });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});
/**
 * GET / : Liste des annonces
 * Gère les filtres (catégorie, ville, prix, recherche), la pagination et le tri.
 */
router.get('/', async (req, res) => {
  try {
    const { categorie, ville, q, prixMax, page, limite, tri } = req.query;

    // --- 1. Logique de Pagination ---
    const limitValue = parseInt(limite) || 10; // Nombre d'éléments par page (défaut 10)
    const pageValue = parseInt(page) || 1;     // Numéro de la page (défaut 1)
    const offsetValue = (pageValue - 1) * limitValue;

    // --- 2. Construction dynamique du filtre WHERE ---
    const where = {};
    if (categorie) where.categorie = categorie;
    if (ville) where.ville = ville;
    if (prixMax) where.prix = { [Op.lte]: parseFloat(prixMax) };
    
    // Recherche textuelle (Titre ou Description)
    if (q) {
      where[Op.or] = [
        { titre: { [Op.like]: `%${q}%` } },
        { description: { [Op.like]: `%${q}%` } }
      ];
    }

    // --- 3. Logique de Tri ---
    let ordre = [['id', 'DESC']]; // Tri par défaut : les plus récents en premier
    if (tri === 'prix_asc') ordre = [['prix', 'ASC']];
    if (tri === 'prix_desc') ordre = [['prix', 'DESC']];
    if (tri === 'date_desc') ordre = [['date', 'DESC']];

    // --- 4. Exécution de la requête ---
    // findAndCountAll est idéal pour la pagination (donne le total + les résultats)
    const { count, rows } = await Annonce.findAndCountAll({
      where,
      limit: limitValue,
      offset: offsetValue,
      order: ordre
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / limitValue),
      currentPage: pageValue,
      annonces: rows
    });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

/**
 * GET /:id : Récupérer une annonce par son identifiant unique
 */
router.get('/:id', async (req, res) => {
  try {
    const annonce = await Annonce.findByPk(req.params.id);
    if (!annonce) {
      return res.status(404).json({
        erreur: 'Annonce non trouvée',
        message: `Aucune annonce avec l'identifiant ${req.params.id}`
      });
    }
    res.json(annonce);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

/**
 * POST / : Créer une nouvelle annonce
 */
router.post('/', async (req, res) => {
  try {
    const { titre, description, prix, categorie, vendeur, ville } = req.body;

    // Validation des champs obligatoires
    if (!titre || !prix || !categorie || !vendeur || !ville) {
      return res.status(400).json({
        erreur: 'Champs manquants',
        message: 'titre, prix, categorie, vendeur et ville sont obligatoires'
      });
    }

    const nouvelleAnnonce = await Annonce.create({
      titre,
      description,
      prix: parseFloat(prix),
      categorie,
      vendeur,
      ville,
      date: new Date() // Ajoute la date actuelle automatiquement
    });

    res.status(201).json(nouvelleAnnonce);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

/**
 * PUT /:id : Modifier une annonce existante
 */
router.put('/:id', async (req, res) => {
  try {
    const annonce = await Annonce.findByPk(req.params.id);
    if (!annonce) {
      return res.status(404).json({
        erreur: 'Annonce non trouvée',
        message: `Impossible de modifier : aucune annonce avec l'identifiant ${req.params.id}`
      });
    }

    const { titre, description, prix, categorie, vendeur, ville } = req.body;

    // Vérification des champs pour la mise à jour
    if (!titre || !prix || !categorie || !vendeur || !ville) {
      return res.status(400).json({
        erreur: 'Champs manquants',
        message: 'Tous les champs sont requis pour une mise à jour complète (PUT)'
      });
    }

    await annonce.update({
      titre,
      description,
      prix: parseFloat(prix),
      categorie,
      vendeur,
      ville
    });

    res.json(annonce);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

/**
 * DELETE /:id : Supprimer une annonce
 */
router.delete('/:id', async (req, res) => {
  try {
    const annonce = await Annonce.findByPk(req.params.id);
    if (!annonce) {
      return res.status(404).json({
        erreur: 'Annonce non trouvée',
        message: `Impossible de supprimer : aucune annonce avec l'identifiant ${req.params.id}`
      });
    }

    await annonce.destroy();
    res.json({
      message: 'Annonce supprimée avec succès',
      annonce: annonce
    });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});


// Exportation du routeur pour index.js
module.exports = router;