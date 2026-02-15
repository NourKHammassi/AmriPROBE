const mongoose = require("mongoose");
const { Schema } = mongoose;

const devisSchema = new Schema(
  {
    typeProjet: { type: String, required: true },
    nom: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Devis", devisSchema);
