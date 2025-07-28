const db = require("../models");
const Locker = db.locker;
const { Op } = require('sequelize');



exports.addLocker = async (req, res) => {
  try {
    const { description, location, number } = req.body;

    if (!number || !description || !location) {
      return res.status(400).send({ message: "All fields are required!" });
    }

    const existingNumber = await Locker.findOne({ where: { number } });
    if (existingNumber) {
      return res.status(409).send({ message: "A locker with this number already exists." });
    }


    const newLocker = await Locker.create({
      description,
      location,
      number
    });


    return res.status(201).json({
      locker: newLocker,
      message: "Locker created successfully!"
    });

  } catch (err) {
    return res.status(500).send({ message: err.message || "Internal server error" });
  }
};

exports.getAll = async (req, res) => {
  try {
    const lockers = await Locker.findAll();
    res.status(200).json({ data: lockers });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const id = req.params.id;
    const lockers = await Locker.findByPk(id);

    if (!lockers) {
      return res.status(404).json({ error: "Locker not found" });
    }

    res.status(200).json({ data: lockers });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.update = async (req, res) => {
  try {
    const { number, description, location } = req.body;
    const id = req.params.id;


    if (!number || !description || !location) {
      return res.status(400).json({ message: 'All fields are required.' });
    }


    const [updated] = await Locker.update(
      { number, description, location },
      { where: { id } }
    );

    if (updated) {
      const updatedLocker = await Locker.findByPk(id);
      return res.status(200).json({
        message: 'Locker updated successfully!',
        data: updatedLocker,
      });
    } else {
      return res.status(404).json({ message: 'Locker not found.' });
    }
  } catch (error) {
    console.error('Error during update:', error);

    res.status(500).json({
      message: "An error occurred while updating the locker",
      error: error.message || 'Internal server error'
    });
  }
};




exports.delete = async (req, res) => {
  const deleting = await Locker.destroy({ where: { id: req.params.id } });
  const status = deleting ? 200 : 404;
  const message = deleting ? "Locker deleted" : "Locker not found";
  return res.status(status).json({ message: message });
};
