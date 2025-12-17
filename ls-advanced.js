const fs = require("node:fs/promises");
const path = require("node:path");
const pc = require("picocolors");

const folder = process.argv[2] ?? "."; // directorio a listar, por defecto el actual

async function ls(folder) {
  // función para listar archivos en un directorio
  let files; // array para almacenar los nombres de los archivos
  try {
    files = await fs.readdir(folder); // leer el contenido del directorio
  } catch {
    console.error(pc.red(`❌ No se pudo leer el directorio ${folder}`)); // manejar error
    process.exit(1); // salir del proceso con código de error
  }

  const filesPromises = files.map(async (file) => {
    // mapear cada archivo a una promesa que obtiene su información
    const filePath = path.join(folder, file); // ruta completa del archivo
    let stats; // variable para almacenar la información del archivo

    try {
      stats = await fs.stat(filePath); // obtener la información del archivo
    } catch {
      console.error(`No se pudo leer el archivo ${filePath}`); // manejar error
      process.exit(1); // salir del proceso con código de error
    }

    const isDirectory = stats.isDirectory(); // verificar si es un directorio
    const fileType = isDirectory ? "d" : "f"; // tipo de archivo: directorio o archivo regular
    const fileSize = stats.size.toString(); // tamaño del archivo en bytes
    const fileModified = stats.mtime.toLocaleString(); // fecha de última modificación

    return `${pc.bgMagenta(fileType)} ${pc.blue(file.padEnd(20))} ${pc.green(
      fileSize.padStart(10) // alinear a la derecha
    )} ${pc.yellow(fileModified)}`; // formatear la información del archivo
  });

  const filesInfo = await Promise.all(filesPromises); // esperar a que todas las promesas se resuelvan

  filesInfo.forEach((fileInfo) => console.log(fileInfo)); // imprimir la información de cada archivo
}

ls(folder); // llamar a la función para listar archivos en el directorio especificado
