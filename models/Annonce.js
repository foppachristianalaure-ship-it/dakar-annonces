// models / Annonce .js
const { DataTypes } = require('sequelize') ;
const sequelize = require('../db/sequelize') ;
const Annonce = sequelize.define('Annonce', {
// Sequelize gère automatiquement le champ 'id ' ( INTEGER PRIMARY KEY AUTOINCREMENT )
titre : {
type : DataTypes.STRING,
allowNull : false // champ obligatoire
} ,
description : {
type : DataTypes.TEXT,
allowNull : true // champ optionnel
} ,
prix : {
type : DataTypes.FLOAT,
allowNull : false
} ,
categorie : {
type : DataTypes.STRING,
allowNull : false
} ,
vendeur : {
type : DataTypes.STRING,
allowNull : false
} ,
ville : {
type : DataTypes.STRING,
allowNull : false
},
date : {
type : DataTypes.DATEONLY, // format YYYY -MM -DD , sans heure
allowNull : false,
defaultValue : DataTypes.NOW // date du jour par dé faut
}} , {
tableName : 'annonces', // nom exact de la table SQL ( sinon Sequelize pluralise )
timestamps : false // désactive les colonnes createdAt / updated Atautomatiques
});
module.exports = Annonce;