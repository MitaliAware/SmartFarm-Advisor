const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect MongoDB
mongoose.connect('mongodb://localhost:27017/smartfarming')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Test API
app.get('/', (req, res) => {
  res.send('Smart Farming Backend Running');
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
