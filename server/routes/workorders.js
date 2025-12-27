const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage (replace with database in production)
let workOrders = [
  {
    id: '1',
    name: 'Motor Maintenance',
    component: 'Motor',
    workCategory: 'Preventive',
    company: 'My Company (New York)',
    assignedTo: 'John Doe',
    status: 'In Progress',
    dueDate: '2024-02-15',
    maintenanceType: 'Scheduled',
    startDate: '2024-02-01',
    endDate: '2024-02-15'
  },
  {
    id: '2',
    name: 'Pump Inspection',
    component: 'Pump',
    workCategory: 'Corrective',
    company: 'My Company (San Francisco)',
    assignedTo: 'Jane Smith',
    status: 'Pending',
    dueDate: '2024-02-20',
    maintenanceType: 'Emergency',
    startDate: '2024-02-10',
    endDate: '2024-02-20'
  }
];

// Get all work orders
router.get('/', (req, res) => {
  res.json(workOrders);
});

// Get single work order
router.get('/:id', (req, res) => {
  const workOrder = workOrders.find(wo => wo.id === req.params.id);
  if (!workOrder) {
    return res.status(404).json({ message: 'Work order not found' });
  }
  res.json(workOrder);
});

// Create work order
router.post('/', (req, res) => {
  const workOrder = {
    id: uuidv4(),
    ...req.body,
    status: req.body.status || 'Pending',
    createdAt: new Date().toISOString()
  };
  workOrders.push(workOrder);
  res.status(201).json(workOrder);
});

// Update work order
router.put('/:id', (req, res) => {
  const index = workOrders.findIndex(wo => wo.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Work order not found' });
  }
  workOrders[index] = { ...workOrders[index], ...req.body };
  res.json(workOrders[index]);
});

// Delete work order
router.delete('/:id', (req, res) => {
  const index = workOrders.findIndex(wo => wo.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Work order not found' });
  }
  workOrders.splice(index, 1);
  res.json({ message: 'Work order deleted' });
});

module.exports = router;

