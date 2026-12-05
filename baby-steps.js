// Exercise 2: Baby Steps
// Objective: Add numbers provided as command-line arguments.

// process.argv is an array containing command-line arguments.
// Index 0 contains the path to Node.js.
// Index 1 contains the path to the JavaScript file.
// Index 2 and onward contain the arguments entered by the user.

// Initialize a variable to store the total.
let sum = 0;

// Loop through the arguments, starting at index 2.
for (let i = 2; i < process.argv.length; i++) {

    // Command-line arguments are strings.
    // Number() converts each argument into a numeric value.
    sum += Number(process.argv[i]);
}

// Display the final sum.
console.log(sum);

