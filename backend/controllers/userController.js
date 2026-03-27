const userModel = require("../models/userModel");

function getAllUsers(req, res) {
  const users = userModel.getAll(req.query.role);

  return res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
}

function getUserById(req, res) {
  const userId = Number.parseInt(req.params.id, 10);
  const user = userModel.getById(userId);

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
}

function createUser(req, res) {
  const { name, email, role } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Les champs name et email sont obligatoires"
    });
  }

  if (userModel.getByEmail(email)) {
    return res.status(409).json({
      success: false,
      message: "Cet email est deja utilise"
    });
  }

  const newUser = userModel.create({ name, email, role });

  return res.status(201).json({
    success: true,
    data: newUser
  });
}

function updateUser(req, res) {
  const userId = Number.parseInt(req.params.id, 10);
  const existingUser = userModel.getById(userId);

  if (!existingUser) {
    return res.status(404).json({
      success: false,
      message: "Utilisateur non trouve"
    });
  }

  if (req.body.email) {
    const userWithSameEmail = userModel.getByEmail(req.body.email);

    if (userWithSameEmail && userWithSameEmail.id !== userId) {
      return res.status(409).json({
        success: false,
        message: "Cet email est deja utilise"
      });
    }
  }

  const updatedUser = userModel.update(userId, req.body);

  return res.status(200).json({
    success: true,
    data: updatedUser
  });
}

function deleteUser(req, res) {
  const userId = Number.parseInt(req.params.id, 10);
  const deleted = userModel.remove(userId);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: "Utilisateur non trouve"
    });
  }

  return res.status(204).send();
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
