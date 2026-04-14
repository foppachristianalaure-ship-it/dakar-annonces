// index.js
const express = require('express');
const app = express();
const PORT = 3000;
//******nouveau midleware */
app.use(express.json());
const annoncesRouter = require('./routes/annonces');
const categoriesRouter = require('./routes/categories');

app.use('/api/annonces', annoncesRouter);
app.use('/api/categories', categoriesRouter);

app.get('/',(req, res) => {
res.json({
message: 'Bienvenue sur DakarAnnonces !',
version: '2.0.0',
persistance : 'SQLite',
routes: [
'GET /api/annonces',
'GET /api/annonces/:id',
'POST /api/annonces',
'PUT /api/annonces/:id',
'DELETE /api/annonces/:id',
'GET /api/categories'
]
});
});


// Démarrage : synchroniser la base PUIS écouter
const sequelize = require ('./db/sequelize') ;
require ('./models/Annonce') ; // charger le modèle pour que sync () le connaisse
sequelize.sync()
.then (() => {
console.log('Base de données SQLite synchronisée.') ;
app.listen( PORT , () => {
console.log( ` Serveur d é marr é sur http :// localhost :${ PORT } `);
}) ;
})
.catch (err => {
console.error ('Erreur de synchronisation SQLite :', err.message ) ;
process.exit (1) ;
}) ;