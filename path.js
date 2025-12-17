const path = require('node:path');

console.log(path.sep); // Output: / (on POSIX) or \ (on Windows)

const filePath = path.join('foo', 'bar', 'baz.txt');
console.log(filePath); // Output: foo/bar/baz.txt (on POSIX) or foo\bar\baz.txt (on Windows)

const base = path.basename("/foo/bar/baz.txt");
console.log(base); // Output: baz.txt

const filename = path.basename("/foo/bar/baz.txt", ".txt");
console.log(filename); // Output: baz

const extension = path.extname("index.html");
console.log(extension); // Output: .html