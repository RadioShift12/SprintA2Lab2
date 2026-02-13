console.log("Step 1");
let radius = 5;
let circumference = 2 * Math.PI * radius;
console.log("Circumference:", circumference);


console.log("Step 2");
// Absolute value
console.log("Absolute value of -10:", Math.abs(-10));
// Floor to nearest integer
console.log("Floor of 3.9:", Math.floor(3.9));
// Ceiling to nearest integer
console.log("Ceiling of 4.2:", Math.ceil(4.2));
// Random number (0–1)
console.log("Random number:", Math.random());


console.log("PART 3");
console.log("Step 1");
// Current date
let today = new Date();
console.log("Current Date:", today);
let friendlyDate = today.toDateString();
console.log("Friendly Date:", friendlyDate);


console.log("PART 4");
let text = "hello world";
// Uppercase
console.log("Uppercase:", text.toUpperCase());
// Slice (0 to 5)
console.log("Slice:", text.slice(0, 5));
// Includes "world"
console.log("Includes 'world':", text.includes("world"));


console.log("PART 5");
let num = 123.456;
// Two decimal places
console.log("Two decimals:", num.toFixed(2));
// Convert string to integer
let stringNum = "123.456";
console.log("Converted to integer:", parseInt(stringNum));
