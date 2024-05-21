require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const connectDB = require('./config/db')

const app = express()
const port = process.env.PORT_ONE

connectDB()
app.use(express.json())

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  })