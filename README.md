## API Juegos de Mesa - Taller 1

API REST modular en Express para gestionar una colección de juegos de mesa.

## 🛠️ Ejecución
1. `npm install`
2. `node index.js` (Servidor en puerto 3000)

## ⚡ Thunder Client
- **POST** `http://localhost:3000/api/games/` : Crear juego (enviar JSON en Body).
- **GET** `http://localhost:3000/api/games/` : Ver catálogo completo.
- **GET** `http://localhost:3000/api/games/id` : Búsqueda específica por ID.
- **PUT** `http://localhost:3000/api/games/id` : Editar un juego existente (enviar JSON unicamente con campos a editar en Body).
- **DELETE** `http://localhost:3000/api/games/id` : Eliminar un juego.
