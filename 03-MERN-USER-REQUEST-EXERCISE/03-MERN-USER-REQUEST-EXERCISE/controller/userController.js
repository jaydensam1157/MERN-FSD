const userService = require("../service/userServices");

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const getUserRequests = async (req, res, next) => {
  try {
    const requests = await userService.getUserRequests(req.params.id);
    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const deletedRequests = await userService.deleteUser(req.params.id);
    res.status(200).json({
      success: true,
      message: "User and their requests deleted successfully",
      deletedRequests,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers, getUser, getUserRequests, deleteUser };
