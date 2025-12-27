const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage
let maintenanceRequests = [
  {
    id: '1',
    subject: 'Test activity',
    createdBy: 'Mitchell Admin',
    maintenanceFor: 'Equipment',
    equipmentId: '1',
    equipmentName: 'Acer Laptop/LP/203/19281928',
    category: 'computer',
    requestDate: '2025-12-18',
    maintenanceType: 'Corrective',
    team: '',
    technician: 'Aka Foster',
    scheduledDate: '2025-12-28 14:30:00',
    duration: '00:00',
    priority: 2,
    company: 'My Company (San Francisco)',
    stage: 'New Request',
    employee: 'Mitchell Admin'
  }
];

// Get all maintenance requests
router.get('/', (req, res) => {
  res.json(maintenanceRequests);
});

// Get single maintenance request
router.get('/:id', (req, res) => {
  const request = maintenanceRequests.find(mr => mr.id === req.params.id);
  if (!request) {
    return res.status(404).json({ message: 'Maintenance request not found' });
  }
  res.json(request);
});

// Create maintenance request
router.post('/', (req, res) => {
  const request = {
    id: uuidv4(),
    ...req.body,
    stage: req.body.stage || 'New Request',
    createdAt: new Date().toISOString()
  };
  maintenanceRequests.push(request);
  res.status(201).json(request);
});

// Update maintenance request
router.put('/:id', (req, res) => {
  const index = maintenanceRequests.findIndex(mr => mr.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Maintenance request not found' });
  }
  maintenanceRequests[index] = { ...maintenanceRequests[index], ...req.body };
  res.json(maintenanceRequests[index]);
});

// Delete maintenance request
router.delete('/:id', (req, res) => {
  const index = maintenanceRequests.findIndex(mr => mr.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Maintenance request not found' });
  }
  maintenanceRequests.splice(index, 1);
  res.json({ message: 'Maintenance request deleted' });
});

module.exports = router;

