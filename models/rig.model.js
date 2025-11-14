const mongoose = require("mongoose");

const RigSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    titulo: {
      type: String,
      required: [true, "Please enter rig title"]
    },
    descripcion: {
      type: String,
      default: ""
    },
    componentes: [
      {
        tipo: String,
        modelo: String
      }
    ],
    imagen_principal_url: {
      type: String,
      default: ""
    },
    rendimiento: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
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

const Rig = mongoose.model("Rig", RigSchema);

module.exports = Rig;