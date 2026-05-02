let games = [];
let nextId = 1;

const getAll = () => games;

const getById = (id) => games.find(j => j.id === id);

const searchByName = (name) =>
  games.filter(j => j.name.toLowerCase().includes(name.toLowerCase()));

const create = (data) => {
  const newGame = { id: nextId++, ...data };
  games.push(newGame);
  return newGame;
};

const update = (id, data) => {
  const idx = games.findIndex(j => j.id === id);
  if (idx === -1) return null;
  games[idx] = { ...games[idx], ...data, id };
  return games[idx];
};

const remove = (id) => {
  const idx = games.findIndex(j => j.id === id);
  if (idx === -1) return false;
  games.splice(idx, 1);
  return true;
};

module.exports = {
  getAll,
  getById,
  searchByName,
  create,
  update,
  remove,
};