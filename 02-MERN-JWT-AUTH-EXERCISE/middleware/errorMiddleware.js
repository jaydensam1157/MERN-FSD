// Unknown routes (also catches POST /api/users)
const notFound = (req, res, next) => {
  res.status(404).json({ success: false, message: "Route not found" });
};

// Must have 4 parameters so Express treats it as an error handler
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";
  let errors;

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
    errors = Object.values(err.errors).map((e) => e.message);
  } else if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid user id";
  } else if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired, please login again";
  } else if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON body";
  } else if (!err.statusCode) {
    console.error(err); // log real server errors (never tokens or secrets)
    statusCode = 500;
    message = "Internal server error";
  }

  const body = { success: false, message };
  if (errors) body.errors = errors;
  res.status(statusCode).json(body);
};

module.exports = { notFound, errorHandler };
