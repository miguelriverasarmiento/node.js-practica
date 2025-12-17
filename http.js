const http = require("node:http"); // protocolo HTTP
const { findAvailablePort } = require("./free-port.js"); // función para encontrar un puerto disponible

console.log(process.env); // imprimir variables de entorno

const desiredPort = process.env.PORT ?? 3000; // puerto deseado o 3000 por defecto

const server = http.createServer((req, res) => {
  // crear servidor HTTP
  console.log("request received");
  res.end("Hola mundo");
});

findAvailablePort(desiredPort).then((port) => {
  // encontrar un puerto disponible
  server.listen(port, () => {
    // iniciar el servidor
    console.log(`server listening on port http://localhost:${port}`);
  });
});
