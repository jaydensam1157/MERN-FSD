const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../model/userSchema");
const AppError = require("../utils/AppError");

// Authentication: who are you?  (401 on failure)
const protect = async (req, res, next) => {
  try {
    const token = req.cookies && req.cookies.token;
    if (!token) throw new AppError(401, "Not authorized, please login");

    // throws JsonWebTokenError / TokenExpiredError, handled in errorMiddleware
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id || !mongoose.isValidObjectId(decoded.id)) {
      throw new AppError(401, "Invalid token");
    }

    // load from DB on every request: role changes / deletions apply immediately
    const user = await User.findById(decoded.id);
    if (!user) throw new AppError(401, "User no longer exists");

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

// Authorization: allowed roles only (403 on failure)
const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(
      new AppError(403, `Access denied: ${roles.join(" or ")} role required`)
    );
  }
  next();
};

// Authorization: own profile or ADMIN (403 on failure)
const ownProfileOrAdmin = (req, res, next) => {
  const isOwner = req.user._id.toString() === req.params.id;
  const isAdmin = req.user.role === "ADMIN";
  if (!isOwner && !isAdmin) {
    return next(
      new AppError(403, "Access denied: you can only access your own profile")
    );
  }
  next();
};

module.exports = { protect, authorizeRoles, ownProfileOrAdmin };
