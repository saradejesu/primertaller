const http = require('http');
const app = require('./src/app/server');

const httpServer = http.createServer(app);

httpServer.listen(app.get("port"), "0.0.0.0", () => {
    console.log(`Server running - Port ${app.get("port")}`);
});