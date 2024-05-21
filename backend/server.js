require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoute = require('./routes/authRoute');
const entrepriseRoute = require('./routes/entreprisesRoute');
const etablissementRoutes = require('./routes/etablissementRoutes');
const regionRoutes = require('./routes/regionRoutes');
const rolesRoutes = require('./routes/rolesRoute');
const intervenantRoutes = require('./routes/intervenantRoutes');
const cors = require('cors');

const app = express();
const port = process.env.PORT_ONE;
connectDB();
app.use(cors());

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use('/api/auth', authRoute);
app.use('/api/entreprise', entrepriseRoute);
app.use('/api/etablissements', etablissementRoutes);
app.use('/api/regions', regionRoutes);
app.use('/api/roles', rolesRoutes);
app.use('/api/intervenant', intervenantRoutes);


app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
