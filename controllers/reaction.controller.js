const Reaction = require("../models/reaction.model");

const getReactions = async (req, res) => {
  try {
    const reactions = await Reaction.find({}).populate('user_id', 'username');
    res.status(200).json(reactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReaction = async (req, res) => {
  try {
    const { id } = req.params;
    const reaction = await Reaction.findById(id).populate('user_id', 'username');
    
    if (!reaction) {
      return res.status(404).json({ message: "Reaction not found" });
    }
    
    res.status(200).json(reaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createReaction = async (req, res) => {
  try {
    const reaction = await Reaction.create(req.body);
    res.status(201).json(reaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateReaction = async (req, res) => {
  try {
    const { id } = req.params;
    const reaction = await Reaction.findByIdAndUpdate(id, req.body);

    if (!reaction) {
      return res.status(404).json({ message: "Reaction not found" });
    }

    const updatedReaction = await Reaction.findById(id);
    res.status(200).json(updatedReaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteReaction = async (req, res) => {
  try {
    const { id } = req.params;
    const reaction = await Reaction.findByIdAndDelete(id);

    if (!reaction) {
      return res.status(404).json({ message: "Reaction not found" });
    }

    res.status(200).json({ message: "Reaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getReactions,
  getReaction,
  createReaction,
  updateReaction,
  deleteReaction
};