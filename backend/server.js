require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoute = require('./routes/authRoute');
const cors = require('cors');

const app = express();
const port = process.env.PORT_ONE;
connectDB();
app.use(cors());

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use('/api/auth', authRoute);

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
