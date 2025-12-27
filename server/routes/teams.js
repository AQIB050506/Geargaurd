const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage
let teams = [
  {
    id: '1',
    teamName: 'Internal Maintenance',
    teamMembers: 'Anas Makari',
    company: 'My Company (San Francisco)'
  },
  {
    id: '2',
    teamName: 'Metrology',
    teamMembers: 'Marc Demo',
    company: 'My Company (San Francisco)'
  },
  {
    id: '3',
    teamName: 'Subcontractor',
    teamMembers: 'Maggie Davidson',
    company: 'My Company (San Francisco)'
  }
];

// Get all teams
router.get('/', (req, res) => {
  res.json(teams);
});

// Create team
router.post('/', (req, res) => {
  const team = {
    id: uuidv4(),
    ...req.body
  };
  teams.push(team);
  res.status(201).json(team);
});

// Update team
router.put('/:id', (req, res) => {
  const index = teams.findIndex(t => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Team not found' });
  }
  teams[index] = { ...teams[index], ...req.body };
  res.json(teams[index]);
});

// Delete team
router.delete('/:id', (req, res) => {
  const index = teams.findIndex(t => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Team not found' });
  }
  teams.splice(index, 1);
  res.json({ message: 'Team deleted' });
});

module.exports = router;

