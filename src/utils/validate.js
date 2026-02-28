// const validator = require("validator");

// function validateSignup(req) {
//   const { name, email, password, gender, age } = req.body;

//   if (!name || name.trim().length < 3) {
//     throw new Error("Valid name is required (min 3 characters)");
//   }

//   if (!email || !validator.isEmail(email)) {
//     throw new Error("Valid email is required");
//   }

//   if (!password || !validator.isStrongPassword(password)) {
//     throw new Error(
//       "Password must contain uppercase, lowercase, number & symbol"
//     );
//   }

//   if (!gender || !["male", "female", "other"].includes(gender)) {
//     throw new Error("Gender must be male, female or other");
//   }

//   if (!age || age < 18 || age > 50) {
//     throw new Error("Age must be between 18 to 50");
//   }
// }

// function validateLogin(req) {
//   const { email, password } = req.body;

//   if (!email || !validator.isEmail(email)) {
//     throw new Error("Valid email is required");
//   }

//   if (!password) {
//     throw new Error("Password is required");
//   }
// }

// module.exports = {
//   validateSignup,
//   validateLogin,
// };