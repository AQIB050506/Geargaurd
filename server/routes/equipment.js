const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage
let equipment = [
  {
    id: '1',
    name: 'Samsung Monitor 15"',
    equipmentCategory: 'Monitors',
    company: 'My Company (San Francisco)',
    usedBy: 'Employee',
    maintenanceTeam: 'Internal Maintenance',
    assignedDate: '2025-12-24',
    technician: 'Mitchell Admin',
    employee: 'Tejas Modi',
    department: 'Admin',
    serialNumber: 'MT/125/22778837',
    scrapDate: '',
    usedInLocation: '',
    workCenter: '',
    description: ''
  },
  {
    id: '2',
    name: 'Acer Laptop',
    equipmentCategory: 'Computers',
    company: 'My Company (San Francisco)',
    usedBy: 'Employee',
    maintenanceTeam: 'Internal Maintenance',
    assignedDate: '2025-12-20',
    technician: 'Marc Demo',
    employee: 'Bhaumik P',
    department: 'Technician',
    serialNumber: 'MT/122/11112222',
    scrapDate: '',
    usedInLocation: '',
    workCenter: '',
    description: ''
  }
];

// Get all equipment
router.get('/', (req, res) => {
  res.json(equipment);
});

// Get single equipment
router.get('/:id', (req, res) => {
  const item = equipment.find(eq => eq.id === req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'Equipment not found' });
  }
  res.json(item);
});

// Create equipment
router.post('/', (req, res) => {
  const item = {
    id: uuidv4(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  equipment.push(item);
  res.status(201).json(item);
});

// Update equipment
router.put('/:id', (req, res) => {
  const index = equipment.findIndex(eq => eq.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Equipment not found' });
  }
  equipment[index] = { ...equipment[index], ...req.body };
  res.json(equipment[index]);
});

// Delete equipment
router.delete('/:id', (req, res) => {
  const index = equipment.findIndex(eq => eq.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Equipment not found' });
  }
  equipment.splice(index, 1);
  res.json({ message: 'Equipment deleted' });
});

module.exports = router;

