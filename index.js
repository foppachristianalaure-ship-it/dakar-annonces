// 1. Importer Express
const express =require ('express') ;
// 2. C r e r l'application Express
const app =express() ;
// 3. D f i n i r le port d' coute
const PORT = 3000;
// 4. D f i n i r notre p r e m i r e route
app.get ('/', ( req , res ) => {
res.send ('Bienvenue sur DakarAnnonces !') ;
}) ;
// 5. D m a r r e r le serveur
app.listen ( PORT , () => {
console.log (` Serveur d m a r r sur http :// localhost :${ PORT } `);
console.log ('Appuyez sur Ctrl +C pour a r r t e r le serveur ') ;
}) ;