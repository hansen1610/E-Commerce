const Address = require("../models/Address");

exports.getAllAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({ user: req.user.id }).sort("-isDefault -createdAt");
    
    res.status(200).json({
      status: "success",
      results: addresses.length,
      data: {
        addresses,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.createAddress = async (req, res) => {
  try {
    // Add user to the address data
    const newAddress = await Address.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json({
      status: "success",
      data: {
        address: newAddress,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateAddress = async (req, res) => {
  try {
    const address = await Address.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!address) {
      return res.status(404).json({
        status: "fail",
        message: "No address found with that ID for this user",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        address,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteAddress = async (req, res) => {
  try {
    const address = await Address.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!address) {
      return res.status(404).json({
        status: "fail",
        message: "No address found with that ID for this user",
      });
    }

    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
