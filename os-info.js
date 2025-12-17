// Sistema clasico de modulos de node.js, commonjs
const os = require('node:os'); // Importa el modulo os

console.log(os.platform()); // Muestra la plataforma del sistema operativo
console.log(os.release()); // Muestra informacion de los nucleos del procesador
console.log(os.cpus()); // Muestra informacion de los nucleos del procesador
console.log(os.freemem())// Muestra la memoria libre del sistema
console.log(os.totalmem()); // Muestra la memoria libre del sistema
console.log(os.homedir()); // Muestra el directorio home del usuario
console.log(os.uptime() / 60 / 60); // Muestra el tiempo que lleva encendido el sistema