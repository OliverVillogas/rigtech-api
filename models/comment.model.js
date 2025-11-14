const mongoose = require("mongoose");

const CommentSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    target_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    target_type: {
      type: String,
      enum: ["rig", "post"],
      required: true
    },
    texto: {
      type: String,
      required: [true, "Please enter comment text"]
    },
    fecha_creacion: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const Comment = mongoose.model("Comment", CommentSchema);

module.exports = Comment;