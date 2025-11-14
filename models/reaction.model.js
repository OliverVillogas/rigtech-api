const mongoose = require("mongoose");

const ReactionSchema = mongoose.Schema(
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
      enum: ["rig", "post", "comment"],
      required: true
    },
    tipo_reaccion: {
      type: String,
      enum: ["like", "love", "fire", "heart"],
      required: true
    },
    fecha_reaccion: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const Reaction = mongoose.model("Reaction", ReactionSchema);

module.exports = Reaction;