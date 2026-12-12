const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_REGEX, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false, // never returned by queries unless asked with +password
      minlength: [8, "Password must be at least 8 characters"],
      validate: [
        {
          validator: (v) => /[A-Z]/.test(v),
          message: "Password must contain at least one uppercase letter",
        },
        {
          validator: (v) => /[a-z]/.test(v),
          message: "Password must contain at least one lowercase letter",
        },
        {
          validator: (v) => /[^A-Za-z0-9\s]/.test(v),
          message: "Password must contain at least one special character",
        },
      ],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [18, "Age must be 18 or above"],
    },
    role: {
      type: String,
      enum: { values: ["USER", "ADMIN"], message: "Role must be USER or ADMIN" },
      default: "USER",
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform(doc, ret) {
        delete ret.password; // never send the hash in any response
        return ret;
      },
    },
  }
);

// Validation runs on the plain password first, then this hook hashes it
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model("User", userSchema);
