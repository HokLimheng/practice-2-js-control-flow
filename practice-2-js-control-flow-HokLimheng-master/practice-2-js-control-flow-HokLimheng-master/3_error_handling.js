try {
  let result = undefinedVar; // Causes error
} catch (error) {
  console.log("Error:", error.message); // Error: undefinedVar is not defined
} finally {
  console.log("This runs regardless");
}


// throw custom error 
try {
  throw new Error("Custom error");
} catch (error) {
  console.log(error.message); // Custom error
}