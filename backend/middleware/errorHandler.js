function errorHandler(err, req, res, next) {
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Donnees invalides"
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Cet email est deja utilise"
    });
  }

  return res.status(500).json({
    success: false,
    message: "Erreur interne du serveur"
  });
}

module.exports = errorHandler;
