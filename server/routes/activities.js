const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage
let activities = [];

// Get all activities for a work order
router.get('/workorder/:workOrderId', (req, res) => {
  const workOrderActivities = activities.filter(a => a.workOrderId === req.params.workOrderId);
  res.json(workOrderActivities);
});

// Create activity
router.post('/', (req, res) => {
  const activity = {
    id: uuidv4(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  activities.push(activity);
  res.status(201).json(activity);
});

// Update activity
router.put('/:id', (req, res) => {
  const index = activities.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Activity not found' });
  }
  activities[index] = { ...activities[index], ...req.body };
  res.json(activities[index]);
});

// Delete activity
router.delete('/:id', (req, res) => {
  const index = activities.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Activity not found' });
  }
  activities.splice(index, 1);
  res.json({ message: 'Activity deleted' });
});

module.exports = router;

