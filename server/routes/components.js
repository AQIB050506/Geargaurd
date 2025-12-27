const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage
let componentCategories = [
  {
    id: '1',
    name: 'Motor',
    responsible: 'Electrician',
    company: 'My Company (New York)'
  },
  {
    id: '2',
    name: 'Pump',
    responsible: 'Mechanic',
    company: 'My Company (San Francisco)'
  },
  {
    id: '3',
    name: 'Sensor',
    responsible: 'Mechanic',
    company: 'My Company (San Francisco)'
  }
];

// Get all component categories
router.get('/', (req, res) => {
  res.json(componentCategories);
});

// Get single component category
router.get('/:id', (req, res) => {
  const component = componentCategories.find(c => c.id === req.params.id);
  if (!component) {
    return res.status(404).json({ message: 'Component category not found' });
  }
  res.json(component);
});

// Create component category
router.post('/', (req, res) => {
  const category = {
    id: uuidv4(),
    ...req.body
  };
  componentCategories.push(category);
  res.status(201).json(category);
});

// Update component category
router.put('/:id', (req, res) => {
  const index = componentCategories.findIndex(c => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Component category not found' });
  }
  componentCategories[index] = { ...componentCategories[index], ...req.body };
  res.json(componentCategories[index]);
});

// Delete component category
router.delete('/:id', (req, res) => {
  const index = componentCategories.findIndex(c => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Component category not found' });
  }
  componentCategories.splice(index, 1);
  res.json({ message: 'Component category deleted' });
});

module.exports = router;

