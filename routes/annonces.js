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

// POST : Créer une annonce
router.post('/', (req, res) => {
    // Vérifie que req.body existe bien (grâce au middleware express.json())
    const { titre, description, prix, categorie, vendeur, ville } = req.body;

    if (!titre || !prix || !categorie || !vendeur || !ville) {
        return res.status(400).json({
            erreur: 'Champs manquants',
            message: 'titre, prix, categorie, vendeur et ville sont obligatoires'
        });
    }

    const nouvelId = annonces.length > 0 ? Math.max(...annonces.map(a => a.id)) + 1 : 1;

    const nouvelleAnnonce = {
        id: nouvelId,
        titre: titre.trim(),
        description: description ? description.trim() : '',
        prix: parseFloat(prix),
        categorie: categorie.trim(),
        vendeur: vendeur.trim(),
        ville: ville.trim(),
        date: new Date().toISOString().slice(0, 10)
    };

    annonces.push(nouvelleAnnonce);
    res.status(201).json(nouvelleAnnonce);
});

// routes  annonces .js ( suite -- ajouter après router . post )
// PUT : Modifier une annonce

// PUT : Modifier (Attention à l'espace dans '/:id ')
router.put('/:id',(req, res) => {
    const id = parseInt(req.params.id);
    const index = annonces.findIndex(a => a.id===id);

    if (index===-1) {
        return res.status(404).json({
            erreur: 'Annonce non trouvée',
            message: `Impossible de modifier l'id ${id}`
        });
    }

    const { titre, description, prix, categorie, vendeur, ville } = req.body;

    if (!titre || !prix || !categorie || !vendeur || !ville) {
        return res.status(400).json({
            erreur: 'Champs manquants'
        });
    }

    annonces[index] = {
        ...annonces[index], // Garde l'ID et la date
        titre: titre.trim(),
        description: description ? description.trim() : '',
        prix: parseFloat(prix),
        categorie: categorie.trim(),
        vendeur: vendeur.trim(),
        ville: ville.trim()
    };

    res.json(annonces[index]);
});

// routes / annonces .js ( suite -- ajouter après router .put)
// DELETE : Supprimer une annonce

// DELETE : Supprimer une annonce
router.delete('/:id', (req,res) => {
    // 1. On récupère l'ID et on le convertit en nombre
    const id = parseInt(req.params.id);

    // 2. On cherche la position de l'annonce dans le tableau
    const index=annonces.findIndex(a =>a.id==id);

    // 3. Si l'annonce n'existe pas (index -1), on renvoie une erreur 404
    if (index === -1) {
        return res.status(404).json({
            erreur: 'Annonce non trouvée',
            message: `Impossible de supprimer : aucune annonce avec l'identifiant ${id}`
        });
    }

    // 4. On supprime l'annonce du tableau (splice modifie le tableau original)
    // [0] permet de récupérer l'objet supprimé car splice renvoie un tableau
    const annonceSupprimee = annonces.splice(index, 1)[0];

    // 5. On confirme la suppression
    res.json({
        message: 'Annonce supprimée avec succès',
        annonce: annonceSupprimee
    });
});

module.exports = router;