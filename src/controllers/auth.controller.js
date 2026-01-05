const AuthModel = require("../models/auth.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

async function RegisterFun(req, res) {
  const { username, password } = req.body;

  const HashPassword = await bcrypt.hash(password, 10);

  const set = await AuthModel.create({
    username: username,
    password: HashPassword,
  });

  const RegToken = jwt.sign(
    {
      id: set._id,
    },
    process.env.JWT_URL
  );

  res.cookie("token", RegToken);

  res.status(200).json({
    message: "user register sussefully",
  });
}

async function LoginFun(req, res) {
  const { username, password } = req.body;

  const user = await AuthModel.findOne({
    username: username,
  });

  if (!user) {
    return res.status(404).json({ message: "invailde usename " });
  }

  const isMatchPass = await bcrypt.compare(password, user.password);

  if (!isMatchPass) {
    return res.status(401).json({ message: " password not match " });
  }
  const passToken = jwt.sign({ id: user._id }, process.env.JWT_URL);
  res.cookie("token", passToken);

  res.status(200).json({
    message: "login sussefully",
  });
}

async function UserFun(req, res) {
  const { username, password } = req.body;
  const { token } = req.cookies;

  const user = await AuthModel.findOne({
    username: username,
  });

  if (!user) {
    return res.status(401).json({ message: "user not match" });
  }

  const passCheck = await bcrypt.compare(password, user.password);

  if (!passCheck) {
    return res.status(401).json({ message: "invalid username pasword " });
  }

  const checkjwtuser = jwt.verify(token, process.env.JWT_URL);

  if (!checkjwtuser) {
    return res.status(401).json({ message: "not authorise" });
  }

  res.status(200).json({ message: "login sussefull",  });
}

module.exports = {
  RegisterFun,
  LoginFun,
  UserFun,
};
