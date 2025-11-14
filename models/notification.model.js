const mongoose = require("mongoose");

const NotificationSchema = mongoose.Schema(
  {
    user_id_receptor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    user_id_emisor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    tipo: {
      type: String,
      enum: ["comment", "reaction", "follow"],
      required: true
    },
    target_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    leida: {
      type: Boolean,
      default: false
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

const Notification = mongoose.model("Notification", NotificationSchema);

module.exports = Notification;