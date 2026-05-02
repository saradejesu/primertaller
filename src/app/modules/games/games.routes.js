const express = require('express');
const ctrl = require('./games.controller');
const router = express.Router();

router.get('/', ctrl.getGames);
router.get('/:id', ctrl.getGameById);
router.post('/', ctrl.createGame);
router.put('/:id', ctrl.updateGame);
router.delete('/:id', ctrl.deleteGame);

module.exports = router;