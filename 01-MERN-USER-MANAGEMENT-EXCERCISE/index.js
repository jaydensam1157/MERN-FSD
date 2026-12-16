const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./model/userSchema');




const app = express();
const port = process.env.PORT || 6000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Atlas connected (usermanagement_exercise)'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.get('/', (_req, res) => {
  res.json({ message: 'MERN-FSD API is running' });
});

// POST: Create a new user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newUser = await User.create({ name, email, password });
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET: Fetch all users
app.get('/api/users', async (_req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
