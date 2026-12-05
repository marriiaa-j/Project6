// Exercise 4: My First Async I/O!
// Objective: Read a file asynchronously and count its newlines.

// Import the built-in file system module.
const fs = require("fs");

// Retrieve the file path provided by the user.
const filePath = process.argv[2];

// readFile() reads a file asynchronously, allowing Node.js
// to perform other operations while waiting for the file.

// The callback function executes when the reading finishes.
fs.readFile(filePath, "utf8", function (err, data) {

    // Check whether an error occurred while reading the file.
    if (err) {
        console.error(err);
        return;
    }

    // Count the newline characters in the file.
    const newlineCount = data.split("\n").length - 1;

    // Display the result after the file has been read.
    console.log(newlineCount);
});

// Reference:
// https://nodejs.org/api/fs.html#fsreadfilepath-options-callback