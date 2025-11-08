require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.use(cors());
app.use(express.json());

// ✅ Define schema and model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});
const User = mongoose.model('User', userSchema);

// ✅ Get all data
app.get('/api/data', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

// ✅ Add new data (with duplicate email check)
app.post('/api/data', async (req, res) => {
  try {
    const { name, email } = req.body;

    // 👉 Step 1: Check if the email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // 👉 Step 2: If not, save new user
    const newUser = new User({ name, email });
    await newUser.save();

    // 👉 Step 3: Send success response
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add data' });
  }
});


app.get('/', (req, res) => {
  res.send('🚀 Backend server is running successfully!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server live at http://localhost:${PORT}`));
