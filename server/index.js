const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/workorders', require('./routes/workorders'));
app.use('/api/maintenance', require('./routes/maintenance'));
app.use('/api/components', require('./routes/components'));
app.use('/api/equipment', require('./routes/equipment'));
app.use('/api/equipment-categories', require('./routes/equipmentCategories'));
app.use('/api/workcenters', require('./routes/workcenters'));
app.use('/api/activities', require('./routes/activities'));
app.use('/api/teams', require('./routes/teams'));

// Serve static files from React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

