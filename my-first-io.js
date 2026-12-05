// Exercise 3: My First I/O!
// Objective: Read a file synchronously and count its newlines.

// Import the built-in file system module.
// This module allows Node.js to interact with files.
const fs = require("fs");

// Obtain the file path from the command-line arguments.
const filePath = process.argv[2];

// readFileSync() reads the entire file before continuing.
// The utf8 encoding returns the contents as a string.
const content = fs.readFileSync(filePath, "utf8");

// Split the string wherever a newline character appears.
// Subtract one because the number of sections is one
// greater than the number of newline characters.
const newlineCount = content.split("\n").length - 1;

// Print the number of newline characters.
console.log(newlineCount);

// Reference:
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options