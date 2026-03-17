// routes/annonces.js
const express = require('express');
const router = express.Router();
const annonces = require('../data/annonces');
// GET /annonces - Liste avec filtres optionnels
router.get('/', (req, res) => {
// Extraire les paramètres de filtrage depuis req.query


const { categorie, ville, q, prixMax, vendeur } = req.query;
// Partir de la liste complète, puis filtrer progressivement
let resultats = [...annonces];
// Filtre par catégorie (insensible à la casse)
if (categorie) {
resultats = resultats.filter(
a => a.categorie.toLowerCase() === categorie.toLowerCase()
);
}
// Filtre par ville (insensible à la casse)
if (ville) {
resultats = resultats.filter(
a => a.ville.toLowerCase() === ville.toLowerCase()
);
}
// Filtre par mot-clé dans le titre ou la description
if (q) {
const motCle = q.toLowerCase();
resultats = resultats.filter(
a => a.titre.toLowerCase().includes(motCle) ||
a.description.toLowerCase().includes(motCle)
);
}
// Filtre par prix maximum
if (prixMax) {
resultats = resultats.filter(
a => a.prix <= parseInt(prixMax)
);
}
if (vendeur) {
resultats = resultats.filter(
a => a.vendeur.toLowerCase() === vendeur.toLowerCase()
);
}
// Répondre avec les résultats filtrés
res.json({
total: resultats.length,
filtres: { categorie, ville, q, prixMax },
annonces: resultats
});
});
// GET /annonces/:id - Récupérer une annonce par ID
router.get('/:id', (req, res) => {
const id = parseInt(req.params.id);
const annonce = annonces.find(a => a.id === id);
if (!annonce) {
return res.status(404).json({
erreur: 'Annonce non trouvée',
message: `Aucune annonce avec l'identifiant ${id}`
});
}
res.json(annonce);
});
module.exports = router;