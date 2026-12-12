const authService = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000, // 1 day, same as JWT_EXPIRES_IN=1d
});

const register = async (req, res, next) => {
  try {
    const { name, email, password, age } = req.body || {};
    const user = await authService.registerUser({ name, email, password, age });
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    const user = await authService.loginUser(email, password);
    const token = generateToken(user._id);

    res.cookie("token", token, cookieOptions());
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: user, // token is NOT in the body
    });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res, next) => {
  try {
    // same options as login, but without maxAge (maxAge would stop the clearing)
    const { maxAge, ...clearOptions } = cookieOptions();
    res.clearCookie("token", clearOptions);
    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};

const me = (req, res) => {
  res.status(200).json({ success: true, data: req.user });
};

module.exports = { register, login, logout, me };
