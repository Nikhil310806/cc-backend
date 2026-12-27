const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const adminRoutes = require('./routes/adminRoutes');
const verifierRoutes = require('./routes/verifierRoutes');
const studentRoutes = require('./routes/studentRoutes');
const authRoutes = require('./routes/authRoutes');
const institutionAuthRoutes = require('./routes/institutionAuthRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
 
app.use('/', adminRoutes);
app.use('/', verifierRoutes); 
app.use('/', studentRoutes);
app.use('/', authRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/', institutionAuthRoutes);
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
app.get('/', (req, res) => {
    res.send("Backend is running !!");
});
