module.exports = (app) => {
  const users = require("../controllers/user.controller.js");
  const auth = require("../middlewares/auth.js");
  const { uploadAvatar } = require("../multer/upload");
  const deleteImg = require('../multer/delete');

  const permissions = require("../middlewares/permissions.js");

  var router = require("express").Router();

  router.post(
    "/",
    auth.isAuthenticated,
    permissions.authorize(["ADMIN"]),
    users.addNewUser
  );

  router.post('/upload', uploadAvatar.single('file'), (req, res) => {
    if (req.file) {
      res.json({
        message: 'Avatar subido con éxito.',
        filepath: `/uploads/${req.file.filename}`,
      });
    } else {
      res.status(400).json({ message: 'Ningun archivo enviado.' });
    }
  });

  router.delete('/delete-avatar/:filename', async (req, res) => {
    try {
      const { filename } = req.params;

      if (!filename) {
        return res.status(400).json({ message: 'Filename is required' });
      }

      await deleteImg(filename);

      res.json({ message: 'Old image deleted successfully' });

    } catch (error) {
      console.error('Error deleting file:', error.message);
      res.status(500).json({ message: error.message || 'Error deleting the image' });
    }
  });

  router.get(
    "/",
    auth.isAuthenticated,
    permissions.authorize(["ADMIN"]),
    users.getAll
  );

  router.get(
    "/:id",
    auth.isAuthenticated,
    permissions.authorize(["ADMIN"]),
    users.findOneById
  );

  router.get(
    "/username/:username",
    permissions.authorize(["ADMIN"]),
    auth.isAuthenticated,
    users.getByUsername
  );

  router.get(
    "/settings/:id",
    permissions.authorize(["ADMIN"]),
    auth.isAuthenticated,
    users.getUserSettings
  );

  router.get(
    "/verify/:uniqueString",
    permissions.authorize(["TEACHER", "ADMIN", "MANAGER"]),
    auth.isAuthenticated,
    users.verifyUserByUniqueString
  );

  router.put(
    "/:id",
    auth.isAuthenticated,
    permissions.authorize(["ADMIN"]),
    users.update
  );

  router.delete(
    "/:id",
    auth.isAuthenticated,
    permissions.authorize(["ADMIN"]),
    users.delete
  );

  router.post("/signin", auth.signin);

  router.get("/validateSession", auth.isAuthenticated, (req, res) => {
    if (req.session && req.session.user) {
      return res.status(200).json({ user: req.session.user });
    }
    return res.status(401).json({ message: "Session expired or invalid" });
  });

  router.put(
    "/password/:id",
    auth.isAuthenticated,
    permissions.authorize(["ADMIN", "TEACHER", "MANAGER"]),
    users.updatePassword
  );

  router.put(
    "/own-password/:id",
    auth.isAuthenticated,
    permissions.authorize(["TEACHER"]),
    users.updateOwnPassword
  );

  router.post('/upload', uploadAvatar.single('file'), permissions.authorize(["ADMIN", "TEACHER", "MANAGER"]), (req, res) => {
    if (req.file) {
      res.json({
        message: 'Imagen de perfil subida con éxito.',
        filepath: `/uploads/${req.file.filename}`,
      });
    } else {
      res.status(400).json({ message: 'Ningun archivo enviado.' });
    }
  });

  router.delete('/delete-avatar/:filename', permissions.authorize(["ADMIN", "TEACHER", "MANAGER"]), async (req, res) => {
    try {
      const { filename } = req.params;

      if (!filename) {
        return res.status(400).json({ message: 'Filename is required' });
      }

      await deleteImg(filename);

      res.json({ message: 'Old image deleted successfully' });

    } catch (error) {
      console.error('Error deleting file:', error.message);
      res.status(500).json({ message: error.message || 'Error deleting the image' });
    }
  });


  router.put(
    "/update-avatar/:id",
    auth.isAuthenticated,
    permissions.authorize(["TEACHER", "ADMIN", "MANAGER"]),
    users.updateAvatar
  );

  app.use("/api/users", router);
};
