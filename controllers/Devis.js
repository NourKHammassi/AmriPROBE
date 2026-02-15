const Devis = require("../models/Devis");

exports.createDevis = async (req, res) => {
  try {
    const { typeProjet, nom, phone, email, description } = req.body;

    // Basic validation
    if (!typeProjet || !nom || !phone || !email || !description) {
      return res.status(400).json({ error: "Veuillez remplir tous les champs obligatoires." });
    }

    const newDevis = new Devis({ typeProjet, nom, phone, email, description });
    await newDevis.save();

    res.status(201).json({ message: "Votre demande de contact a bien été envoyée !" });
  } catch (error) {
    console.error("Erreur lors de la création du devis :", error);
    res.status(500).json({ error: "Erreur interne du serveur." });
  }
};
