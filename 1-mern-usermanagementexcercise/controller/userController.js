const User = require("../models/User");

const getUsers = async (req, res) => {
	try {
		const users = await User.find();
		return res.status(200).json(users);
	} catch (error) {
		return res.status(500).json({ message: "Failed to fetch users" });
	}
};

const getUserById = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}
		return res.status(200).json(user);
	} catch (error) {
		return res.status(400).json({ message: "Invalid user ID" });
	}
};

const createUser = async (req, res) => {
	try {
		const user = await User.create(req.body);
		return res.status(201).json(user);
	} catch (error) {
		if (error.name === "ValidationError" || error.code === 11000) {
			return res.status(400).json({ message: error.message });
		}
		return res.status(500).json({ message: "Failed to create user" });
	}
};

const updateUser = async (req, res) => {
	try {
		const user = await User.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		});
		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}
		return res.status(200).json(user);
	} catch (error) {
		if (error.name === "ValidationError" || error.code === 11000) {
			return res.status(400).json({ message: error.message });
		}
		return res.status(400).json({ message: "Unable to update user" });
	}
};

const deleteUser = async (req, res) => {
	try {
		const user = await User.findByIdAndDelete(req.params.id);
		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}
		return res.status(200).json({ message: "User deleted successfully" });
	} catch (error) {
		return res.status(400).json({ message: "Invalid user ID" });
	}
};

module.exports = {
	getUsers,
	getUserById,
	createUser,
	updateUser,
	deleteUser,
};
