// Exercise 5: Filtered LS
// Objective: Display files that match a specified extension.

// Import the file system module to read directories.
const fs = require("fs");

// Import the path module to identify file extensions.
const path = require("path");

// The first user argument contains the directory path.
const directory = process.argv[2];

// The second argument contains the desired file extension.
// Add a period because path.extname() includes it.
const extension = "." + process.argv[3];

// Read the directory asynchronously.
fs.readdir(directory, function (err, files) {

    // Stop the operation if an error occurs.
    if (err) {
        console.error(err);
        return;
    }

    // Loop through every filename in the directory.
    files.forEach(function (file) {

        // Compare the file's extension with the requested one.
        if (path.extname(file) === extension) {

            // Print only the files with matching extensions.
            console.log(file);
        }
    });
});

// References:
// https://nodejs.org/api/fs.html
// https://nodejs.org/api/path.html#pathextnamepath