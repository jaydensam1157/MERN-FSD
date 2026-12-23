const mongoose = require("mongoose");
const User = require("../model/userSchema");
const Request = require("../model/requestSchema");
const AppError = require("../utils/AppError");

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

const getUserRequests = async (id) => {
  await getUserById(id);
  return Request.find({ user: id }).sort({ createdAt: -1 });
};

const deleteUser = async (id) => {
  const user = await getUserById(id);
  if (user.role === "ADMIN") {
    throw new AppError(403, "ADMIN account cannot be deleted");
  }

  const result = await Request.deleteMany({ user: user._id });
  await user.deleteOne();
  return result.deletedCount;
};

module.exports = { getAllUsers, getUserById, getUserRequests, deleteUser };
