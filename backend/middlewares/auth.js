const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const utils = require("../utils");

const db = require("../models");
const User = db.user;

const validateSigninInput = (user, pwd) => {
  if (!user || !pwd) {
    throw new Error("Fields cannot be empty.");
  }
};

exports.signin = async (req, res) => {
  try {
    const { username, password } = req.body;

    validateSigninInput(username, password);
    const user = await authenticateUser(username, password);

    const token = utils.generateToken(user);
    const userObj = utils.getCleanUser(user);

    res.status(200).json({ user: userObj, access_token: token });
  } catch (err) {
    const status = err.message === 'Fields cannot be empty.' ? 400 : 401;
    res.status(status).json({ error: true, message: err.message });
  }
};



const authenticateUser = async (email, pwd) => {
  const data = await User.findOne({ where: { username: email } });
  if (!data || !bcrypt.compare(pwd, data.password)) {
    throw new Error("Invalid password.");
  }
  return data;
};

const verifyToken = (token) => {
  if (!token) {
    throw new Error("Token does not exist. It is required.");
  }
  return jwt.verify(token, process.env.JWT_SECRET);

};

const findUserById = async (id) => {
  const user = await User.findByPk(id);
  if (!user) {
    throw new Error("User not found.");
  }
  return user;
};

exports.isAuthenticated = async (req, res, next) => {
  try {
    const t = req.headers.authorization?.split(" ")[1];

    const decoded = verifyToken(t);
    const user = await findUserById(decoded.id);

    req.user = {
      id: user.id,
      username: user.username,
      role: user.role,
    };

    next();
  } catch (err) {
    const status = err.message === "invalid token" ? 401 : 500;
    res.status(status).json({ error: true, message: err.message });
  }
};
