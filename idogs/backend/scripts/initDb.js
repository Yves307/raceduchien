// Initialise la base de données : exécute schema.sql puis crée le compte admin par défaut
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { pool } = require('../db');

async function main() {
  const schemaPath = path.join(__dirname, '..', 'schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  console.log('Exécution du schéma SQL...');
  await pool.query(schemaSql);

  const adminEmail = 'admin@idogs.mg';
  const adminPasswordEnClair = 'admin123';
  const hash = await bcrypt.hash(adminPasswordEnClair, 10);

  await pool.query(
    `INSERT INTO utilisateurs (nom, email, mot_de_passe, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO NOTHING`,
    ['Administrateur IDogs', adminEmail, hash]
  );

  console.log('Base de données initialisée avec succès.');
  console.log(`Compte admin -> email: ${adminEmail} / mot de passe: ${adminPasswordEnClair}`);
  console.log('Pense à changer ce mot de passe après ta première connexion.');

  await pool.end();
}

main().catch((err) => {
  console.error("Erreur lors de l'initialisation de la base de données :", err);
  process.exit(1);
});
