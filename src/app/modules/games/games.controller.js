import gamesService from "./games.service.js";

const allowedStatus = [
    "en perfectas condiciones",
    "ligeramente usado",
    "deteriorado",
];
const dateRegex = /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[012])\/\d{4}$/;

const gamesController = {};

gamesController.getGames = (req, res) => {
    const { status } = req.query;
    const games = gamesService.getGames(status);
    res.status(200).send({ games });
};

gamesController.getGame = (req, res) => {
    const idGame = req.params.idGame;
    const game = gamesService.getGame(idGame);

    if (!game) {
        return res.status(404).send({ msg: "Juego no encontrado" });
    }

    res.status(200).send({ game });
};

gamesController.addGame = (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).send({ msg: "Solicitud incorrecta: proporcione todos los campos obligatorios" });
    }

    const { name, minPlayers, maxPlayers, duration, acquisitionDate, status } = req.body;

    if (
        !name ||
        minPlayers === undefined ||
        maxPlayers === undefined ||
        duration === undefined ||
        !acquisitionDate ||
        !status
    ) {
        return res.status(400).send({
            msg: "Solicitud incorrecta: todos los campos son obligatorios"
        });
    }

    if (typeof minPlayers !== "number" || Number.isNaN(minPlayers) || minPlayers < 1) {
        return res.status(400).send({ msg: "Solicitud incorrecta: minPlayers debe ser un numero >= 1" });
    }
    if (typeof maxPlayers !== "number" || Number.isNaN(maxPlayers) || maxPlayers < minPlayers) {
        return res.status(400).send({ msg: "Solicitud incorrecta: maxPlayers debe ser >= minPlayers" });
    }
    if (typeof duration !== "number" || Number.isNaN(duration) || duration < 1) {
        return res.status(400).send({ msg: "Solicitud incorrecta: duration debe ser un numero >= 1" });
    }
    if (!dateRegex.test(acquisitionDate)) {
        return res.status(400).send({ msg: "Solicitud incorrecta: Formato invalido. Usar DD/MM/YYYY" });
    }
    const normalizedStatus = status ? status.toLowerCase().trim() : "";
    if (!allowedStatus.includes(normalizedStatus)) {
        return res.status(400).send({ msg: `Solicitud incorrecta: Estado invalido. Debe ser uno de: ${allowedStatus.join(", ")}` });
    }

    const game = gamesService.addGame(
        name,
        minPlayers,
        maxPlayers,
        duration,
        acquisitionDate,
        normalizedStatus
    );

    res.status(201).send({
        msg: `Juego ${game.name} añadido exitosamente`
    });
};

gamesController.updateGame = (req, res) => {
    const idGame = req.params.idGame;
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).send({ msg: "Solicitud incorrecta: no se proporcionaron datos para actualizar" });
    }
    const { minPlayers, maxPlayers, acquisitionDate, status } = req.body;
    let dataToUpdate = { ...req.body };

    if (minPlayers !== undefined) {
        if (typeof minPlayers !== "number" || Number.isNaN(minPlayers) || minPlayers < 1) {
            return res.status(400).send({ msg: "Solicitud incorrecta: minPlayers debe ser un numero >= 1" });
        }
    }
    if (maxPlayers !== undefined) {
        const existingGame = gamesService.getGame(idGame);
        const minP = minPlayers !== undefined ? minPlayers : (existingGame ? existingGame.minPlayers : 1);
        if (typeof maxPlayers !== "number" || Number.isNaN(maxPlayers) || maxPlayers < minP) {
            return res.status(400).send({ msg: "Solicitud incorrecta: maxPlayers debe ser >= minPlayers" });
        }
    }
    if (acquisitionDate) {
        if (!dateRegex.test(acquisitionDate)) {
            return res.status(400).send({ msg: "Solicitud incorrecta: Formato invalido. Usar DD/MM/YYYY" });
        }
    }
    if (status) {
        const normalizedStatus = status.toLowerCase().trim();
        if (!allowedStatus.includes(normalizedStatus)) {
            return res.status(400).send({
                msg: `olicitud incorrecta: Estado invalido. Debe ser uno de: ${allowedStatus.join(", ")}`
            });
        }
        dataToUpdate.status = normalizedStatus;
    }
    const updatedGame = gamesService.updateGame(idGame, dataToUpdate);

    if (!updatedGame) {
        return res.status(404).send({ msg: "Juego no encontrado para actualizar" });
    }
    res.status(200).send({
        msg: `Juego ${updatedGame.name} actualizado exitosamente`
    });
};

gamesController.deleteGame = (req, res) => {
    const idGame = req.params.idGame;
    const deleted = gamesService.deleteGame(idGame);

    if (!deleted) {
        return res.status(404).send({ msg: "Juego no encontrado para borrar" });
    }

    res.status(200).send({ msg: `Juego con ID ${idGame} borrado` });
};

export default gamesController;
