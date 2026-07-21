const multer = require('multer');
const path = require('path');

// Stocke les images directement sur le serveur (aucune image externe / aucun autre site)
function creerUpload(sousDossier) {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, '..', 'uploads', sousDossier));
    },
    filename: (req, file, cb) => {
      const suffixe = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, suffixe + path.extname(file.originalname));
    },
  });

  const filtreFichier = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Seules les images sont autorisées.'));
    }
  };

  return multer({ storage, fileFilter: filtreFichier, limits: { fileSize: 8 * 1024 * 1024 } });
}

module.exports = { creerUpload };
