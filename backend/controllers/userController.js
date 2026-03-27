const mongoose = require("mongoose");
const User = require("../models/userModel");

async function getAllUsers(req, res, next) {
  try {
    const filter = {};
    const page = Number.parseInt(req.query.page, 10);
    const limit = Number.parseInt(req.query.limit, 10);
    const hasPagination = Number.isInteger(page) && page > 0 && Number.isInteger(limit) && limit > 0;

    if (req.query.role) {
      filter.role = req.query.role;
    }

    if (req.query.search) {
      filter.name = new RegExp(req.query.search, "i");
    }

    if (hasPagination) {
      const totalCount = await User.countDocuments(filter);
      const totalPages = Math.ceil(totalCount / limit) || 1;
      const users = await User.find(filter)
        .skip((page - 1) * limit)
        .limit(limit);

      return res.status(200).json({
        success: true,
        page,
        limit,
        totalCount,
        totalPages,
        data: users
      });
    }

    const users = await User.find(filter);

    return res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    return next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const userId = req.params.id;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "Identifiant invalide"
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouve"
      });
    }

    return res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    return next(error);
  }
}

async function createUser(req, res, next) {
  try {
    const { name, email, role } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Les champs name et email sont obligatoires"
      });
    }

    const newUser = await User.create({ name, email, role });

    return res.status(201).json({
      success: true,
      data: newUser
    });
  } catch (error) {
    return next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const userId = req.params.id;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "Identifiant invalide"
      });
    }

    const { _id, id, createdAt, ...allowedUpdates } = req.body;

    const updatedUser = await User.findByIdAndUpdate(userId, allowedUpdates, {
      new: true,
      runValidators: true
    });

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouve"
      });
    }

    return res.status(200).json({
      success: true,
      data: updatedUser
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const userId = req.params.id;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "Identifiant invalide"
      });
    }

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouve"
      });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
