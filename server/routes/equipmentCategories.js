const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage
let equipmentCategories = [
  {
    id: '1',
    name: 'Computers',
    responsible: 'OdooBot',
    company: 'My Company (San Francisco)'
  },
  {
    id: '2',
    name: 'Software',
    responsible: 'OdooBot',
    company: 'My Company (San Francisco)'
  },
  {
    id: '3',
    name: 'Monitors',
    responsible: 'Mitchell Admin',
    company: 'My Company (San Francisco)'
  }
];

// Get all equipment categories
router.get('/', (req, res) => {
  res.json(equipmentCategories);
});

// Create equipment category
router.post('/', (req, res) => {
  const category = {
    id: uuidv4(),
    ...req.body
  };
  equipmentCategories.push(category);
  res.status(201).json(category);
});

// Update equipment category
router.put('/:id', (req, res) => {
  const index = equipmentCategories.findIndex(ec => ec.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Equipment category not found' });
  }
  equipmentCategories[index] = { ...equipmentCategories[index], ...req.body };
  res.json(equipmentCategories[index]);
});

// Delete equipment category
router.delete('/:id', (req, res) => {
  const index = equipmentCategories.findIndex(ec => ec.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Equipment category not found' });
  }
  equipmentCategories.splice(index, 1);
  res.json({ message: 'Equipment category deleted' });
});

module.exports = router;

