const express = require('express');
const router = express.Router();
const organizationData = require('../Models/OrganizationStructure');

// Get organization structure by revenue range
router.get('/structure/:range', (req, res) => {
  try {
    const { range } = req.params;
    const structure = organizationData[range];
    
    if (!structure) {
      return res.status(404).json({ message: 'Structure not found' });
    }
    
    res.json(structure);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all available revenue ranges
router.get('/ranges', (req, res) => {
  try {
    const ranges = Object.keys(organizationData).map(key => ({
      key,
      range: organizationData[key].revenueRange
    }));
    res.json(ranges);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Calculate total costs for a structure
router.get('/costs/:range', (req, res) => {
  try {
    const { range } = req.params;
    const structure = organizationData[range];
    
    if (!structure) {
      return res.status(404).json({ message: 'Structure not found' });
    }
    
    const totalSalaryCost = structure.levels.reduce((total, level) => {
      return total + (level.salary === "Non applicable" ? 0 : level.salary * level.staff);
    }, 0);
    
    const totalTrainingCost = structure.levels.reduce((total, level) => {
      return total + (level.trainingBudget * level.staff);
    }, 0);
    
    res.json({
      totalSalaryCost,
      totalTrainingCost,
      totalCost: totalSalaryCost + totalTrainingCost
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;