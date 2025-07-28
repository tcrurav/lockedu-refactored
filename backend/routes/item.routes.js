module.exports = (app) => {
  const items = require("../controllers/item.controller.js");
  const permissions = require("../middlewares/permissions.js");
  const auth = require("../middlewares/auth.js");

  var router = require("express").Router();

  router.post(
    "/",
    permissions.authorize(["ADMIN"]),
    auth.isAuthenticated,
    items.addItem
  );

  router.get("/", permissions.authorize(["ADMIN", "TEACHER", "MANAGER"]), auth.isAuthenticated, items.getAll);

  router.put("/:id", permissions.authorize(["ADMIN"]), auth.isAuthenticated, items.update);

  router.delete("/:id", permissions.authorize(["ADMIN"]), auth.isAuthenticated, items.delete);

  router.get("/box/:id", permissions.authorize(["ADMIN", "TEACHER", "MANAGER"]), auth.isAuthenticated, items.getBoxItems);

  app.use("/api/items", router);
};
