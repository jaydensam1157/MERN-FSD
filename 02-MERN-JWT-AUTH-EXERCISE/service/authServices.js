const User = require("../model/userSchema");
const AppError = require("../utils/AppError");

// Role from the client is ignored on purpose: register always creates a USER
const registerUser = async ({ name, email, password, age }) => {
  const user = await User.create({ name, email, password, age });
  return user;
};

const loginUser = async (email, password) => {
  if (
    !email ||
    !password ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    throw new AppError(400, "Email and password are required");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
    "+password"
  );
  if (!user) throw new AppError(404, "User not found with this email");

  const match = await user.comparePassword(password);
  if (!match) throw new AppError(401, "Incorrect password");

  return user;
};

module.exports = { registerUser, loginUser };
