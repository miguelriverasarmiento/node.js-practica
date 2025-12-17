// Esto solo en los modulos nativos que no tienen promesas nativas
// const { promisify } = require('node:util');
// const readFilePromise = promisify(fs.readFile);

const fs = require("node:fs/promises");

console.log("Leyendo el primer archivo...");
fs.readFile("./archivo.txt", "utf-8").then((text) => {
  // lectura asíncrona, devuelve una promesa
  console.log("Primer texto:", text);
});

console.log("-> Hacer cosas mientras se lee el archivo...");

console.log("Leyendo el segundo archivo...");
fs.readFile("./archivo2.txt", "utf-8").then((text) => {
  console.log("Segundo texto:", text);
});
