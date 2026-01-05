const mongoose = require("mongoose");

const AuthSchama = new mongoose.Schema({
  username: {
    type: String,
    require: true,
    unique: true,
  },
  password: {
    type: String,
    require: true,
    unique: true,
  },
});

const AuthModel = mongoose.model("Auth", AuthSchama);

module.exports = AuthModel;
