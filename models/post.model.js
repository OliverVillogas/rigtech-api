const mongoose = require("mongoose");

const PostSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    tipo: {
      type: String,
      enum: ["texto", "imagen", "video"],
      required: true
    },
    contenido_url: {
      type: String,
      default: null
    },
    texto: {
      type: String,
      default: ""
    },
    fecha_publicacion: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const Post = mongoose.model("Post", PostSchema);

module.exports = Post;