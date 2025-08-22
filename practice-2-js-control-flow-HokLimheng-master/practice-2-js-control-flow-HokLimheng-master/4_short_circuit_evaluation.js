// &&: Executes the second operand if the first is true.
let isValid = true;
isValid && console.log("Valid"); // Valid

// ||: Returns the first truthy value or the last value.
let name = "";
console.log(name || "Default"); // Default

// ?? : Returns the right-hand operand when the left-hand operand is null or undefined.
let value = null;
console.log(value ?? "Fallback"); // Fallback