const fs = require('node:fs'); // Importa el modulo filesystem

const stats = fs.statSync('./archivo.txt');

console.log(
    stats.isFile(), // true si es un archivo
    stats.isDirectory(), // true si es un directorio
    stats.isSymbolicLink(), // true si es un enlace simbolico
    stats.size // tamaño en bytes
); // true si es un archivo
