require('dotenv').config()
const express = require("express")
const connectDB = require("./database/db")
const cookieParser  = require("cookie-parser")
const app = express()
app.use(cookieParser())
app.use(express.json())
connectDB()

const authRoute = require("./routes/authRoute")
app.use("/auth", authRoute)


module.exports = app