const express = require('express');
const router = express.Router();
const gamesRoutes = require('../app/modules/games/games.routes');

router.use('/api/games', gamesRoutes);

router.get('/', (req, res) => {
  res.json({ message: '¡API de juegos de mesa corriendo!' });
});

module.exports = router;