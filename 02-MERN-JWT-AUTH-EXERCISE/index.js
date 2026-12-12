require("dotenv").config(); // must be first

const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoute");
const userRoute = require("./routes/userRoute");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing in .env. Server will not start.");
  process.exit(1);
}

const app = express();

app.use(express.json());
app.use(cookieParser()); // before routes, or req.cookies is undefined

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);

app.use(notFound);      // after all routes
app.use(errorHandler);  // last

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
