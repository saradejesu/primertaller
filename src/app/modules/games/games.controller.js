const GameService = require('./games.service');

exports.getGames = (req, res) => {
  const { name } = req.query;
  if (name) {
    const found = GameService.searchByName(name);
    return res.json(found);
  }
  return res.json(GameService.getAll());
};

exports.getGameById = (req, res) => {
  const id = Number(req.params.id);
  const game = GameService.getById(id);
  if (!game) return res.status(404).json({ error: 'Juego no encontrado' });
  res.json(game);
};

exports.createGame = (req, res) => {
  const { name, minPlayers, maxPlayers, duration, boughtAt, status } = req.body;
  if (!name || !minPlayers || !maxPlayers || !duration || !boughtAt || !status) {
    return res.status(400).json({
      error: 'Faltan campos obligatorios: name, minPlayers, maxPlayers, duration, boughtAt, status'
    });
  }
  const newGame = GameService.create({ name, minPlayers, maxPlayers, duration, boughtAt, status });
  res.status(201).json(newGame);
};

exports.updateGame = (req, res) => {
  const id = Number(req.params.id);
  const updated = GameService.update(id, req.body);
  if (!updated) return res.status(404).json({ error: 'Juego no encontrado' });
  res.json(updated);
};

exports.deleteGame = (req, res) => {
  const ok = GameService.remove(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: 'Juego no encontrado' });
  res.status(204).send();
};