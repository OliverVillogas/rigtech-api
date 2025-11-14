const mongoose = require("mongoose");

const UserSchema = mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Please enter username"],
      unique: true
    },
    email: {
      type: String,
      required: [true, "Please enter email"],
      unique: true
    },
    password_hash: {
      type: String,
      required: [true, "Please enter password hash"]
    },
    role: {
      type: String,
      enum: ["user", "administrator"],
      default: "user"
    },
    bio: {
      type: String,
      default: ""
    },
    fecha_registro: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", UserSchema);

module.exports = User;