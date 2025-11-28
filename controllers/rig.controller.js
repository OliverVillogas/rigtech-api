const Rig = require("../models/rig.model");

const getRigs = async (req, res) => {
  try {
    const rigs = await Rig.find({}).populate('user_id', 'username email');
    res.status(200).json(rigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRig = async (req, res) => {
  try {
    const { id } = req.params;
    const rig = await Rig.findById(id).populate('user_id', 'username email');
    
    if (!rig) {
      return res.status(404).json({ message: "Rig not found" });
    }
    
    res.status(200).json(rig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createRig = async (req, res) => {
  try {
    const rig = await Rig.create(req.body);
    res.status(201).json(rig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateRig = async (req, res) => {
  try {
    const { id } = req.params;
    const rig = await Rig.findByIdAndUpdate(id, req.body);

    if (!rig) {
      return res.status(404).json({ message: "Rig not found" });
    }

    const updatedRig = await Rig.findById(id);
    res.status(200).json(updatedRig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteRig = async (req, res) => {
  try {
    const { id } = req.params;
    const rig = await Rig.findByIdAndDelete(id);

    if (!rig) {
      return res.status(404).json({ message: "Rig not found" });
    }

    res.status(200).json({ message: "Rig deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRigs,
  getRig,
  createRig,
  updateRig,
  deleteRig
};