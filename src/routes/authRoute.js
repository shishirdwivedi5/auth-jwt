const express = require("express");
const routes = express.Router();
const { RegisterFun } = require("../controllers/auth.controller");
const { LoginFun } = require("../controllers/auth.controller");
const { UserFun } = require("../controllers/auth.controller");

routes.post("/register", RegisterFun);
routes.post("/login", LoginFun);
routes.get("/user", UserFun);

module.exports = routes;
