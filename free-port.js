const net = require("node:net");

function findAvailablePort(desiredPort) {
  // Función para encontrar un puerto disponible
  return new Promise((resolve, reject) => {
    // Devolver una promesa
    const server = net.createServer(); // Crear un servidor TCP

    server.listen(desiredPort, () => {
      // Intentar escuchar en el puerto deseado
      const { port } = server.address(); // Obtener el puerto asignado
      server.close(() => {
        // Cerrar el servidor
        resolve(port); // Devolver el puerto disponible
      });
    });

    server.on("error", (err) => {
      // Manejar errores
      if (err.code === "EADDRINUSE") {
        // Si el puerto está en uso
        findAvailablePort(0).then((port) => resolve(port)); // Buscar un puerto aleatorio disponible
      } else {
        reject(err); // Rechazar la promesa con el error
      }
    });
  });
}

module.exports = { findAvailablePort };
