require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoute = require('./routes/authRoute');

connectDB();

const app = express();
const port = process.env.PORT_ONE;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use('/api/auth', authRoute);

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
