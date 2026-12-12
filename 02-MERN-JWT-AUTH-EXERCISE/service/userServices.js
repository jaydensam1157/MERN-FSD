const mongoose = require("mongoose");
const User = require("../model/userSchema");
const AppError = require("../utils/AppError");

const ALLOWED_FIELDS = ["name", "email", "password", "age", "role"];

const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw new AppError(400, "Invalid user id");
};

const getAllUsers = async () => User.find();

const getUserById = async (id) => {
  checkId(id);
  const user = await User.findById(id);
  if (!user) throw new AppError(404, "User not found");
  return user;
};

const updateUser = async (id, body) => {
  checkId(id);

  const updates = {};
  ALLOWED_FIELDS.forEach((field) => {
    if (body[field] !== undefined) updates[field] = body[field];
  });
  if (Object.keys(updates).length === 0) {
    throw new AppError(400, "No fields provided to update");
  }

  const user = await User.findById(id);
  if (!user) throw new AppError(404, "User not found");

  // set + save() so validation and the password hashing hook both run
  Object.keys(updates).forEach((field) => {
    user[field] = updates[field];
  });
  await user.save();
  return user;
};

const deleteUser = async (id) => {
  checkId(id);
  const user = await User.findByIdAndDelete(id);
  if (!user) throw new AppError(404, "User not found");
  return user;
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
