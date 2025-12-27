const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage
let workCenters = [
  {
    id: '1',
    workCenter: 'Assembly 1',
    code: '',
    tag: '',
    alternativeWorkCenters: 'Assembly 2',
    costPerHour: 1.00,
    capacityTimeEfficiency: 100.00,
    oeeTarget: 34.59
  },
  {
    id: '2',
    workCenter: 'Drill 1',
    code: '',
    tag: '',
    alternativeWorkCenters: 'Drill 2',
    costPerHour: 1.00,
    capacityTimeEfficiency: 100.00,
    oeeTarget: 90.00
  }
];

// Get all work centers
router.get('/', (req, res) => {
  res.json(workCenters);
});

// Get single work center
router.get('/:id', (req, res) => {
  const workCenter = workCenters.find(wc => wc.id === req.params.id);
  if (!workCenter) {
    return res.status(404).json({ message: 'Work center not found' });
  }
  res.json(workCenter);
});

// Create work center
router.post('/', (req, res) => {
  const workCenter = {
    id: uuidv4(),
    ...req.body
  };
  workCenters.push(workCenter);
  res.status(201).json(workCenter);
});

// Update work center
router.put('/:id', (req, res) => {
  const index = workCenters.findIndex(wc => wc.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Work center not found' });
  }
  workCenters[index] = { ...workCenters[index], ...req.body };
  res.json(workCenters[index]);
});

// Delete work center
router.delete('/:id', (req, res) => {
  const index = workCenters.findIndex(wc => wc.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Work center not found' });
  }
  workCenters.splice(index, 1);
  res.json({ message: 'Work center deleted' });
});

module.exports = router;

