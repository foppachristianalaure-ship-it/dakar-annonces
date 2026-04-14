// db/ seed .js
// Script à exé cuter une seule fois pour pré-remplir la base
const sequelize = require ('./sequelize') ;
const Annonce = require ('../models/Annonce') ;
const donneesInitiales = [
{ titre : 'iPhone 13 Pro - Très bon état',
description : "Vendu avec chargeur et boîte d'origine . Aucune rayure .",
prix : 350000 , categorie : 'Téléphones',
vendeur : 'Moussa Ndiaye', ville : 'Dakar', date : '2025-01-10' },
{ titre : 'Cours particuliers Maths / Info - L1 et L2',
description : 'Étudiant en Master disponible les soirs et weekends.',
prix : 5000 , categorie : 'Cours',
vendeur : 'Fatou Diallo', ville : 'Dakar', date : '2025-01-12' },
{ titre : 'Cherche colocataire - Appartement Sacré-Coeur',
description : "2 pièces , 80m2 , calme , proche de l'université.",
prix : 75000 , categorie : 'Logement',
vendeur : 'Ibrahima Sow ', ville : 'Dakar', date : '2025-01-14' } ,
{ titre : 'Vélo VTT - Bon état général',
description : 'Idéal pour les trajets campus.21 vitesses.',
prix : 45000 , categorie : 'Transport ',
vendeur : 'Aminata Ba', ville : 'Thiès', date : '2025-01-15' } ,
{ titre : 'Calculatrice scientifique TI -84 ',
description : 'Indispensable pour les maths et la physique .',
prix : 12000 , categorie : 'Maté riel scolaire ',
vendeur : 'Omar Diop', ville : 'Dakar ', date : '2025-01-17' } ,
{ titre : 'Cours de fran çais - niveau dé butant et intermédiaire ',
description : " Professeur certifié, 3 ans d'expé rience .",
prix : 8000 , categorie : 'Cours',
vendeur : 'Aïda Ndiaye', ville : 'Saint - Louis', date : '2025-01-18' }
];
sequelize.sync()
.then ( async() => {
const count = await Annonce.count() ;
if(count > 0) {
console.log(` Base déjà peuplee (${count}annonces).Seeding ignoré.`) ;
} else {
await Annonce.bulkCreate(donneesInitiales) ;
console.log(` ${donneesInitiales.length} annonces insérées avec succès. `) ;
}
})
.catch ( err => console.error ('Erreur de seeding :', err.message ) )
.finally(() => sequelize.close () ) ;