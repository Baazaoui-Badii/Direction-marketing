// backend/Routes/MarketingDecisionRoutes.js
const express = require('express');
const router = express.Router();
const marketingDecisionController = require('../Controllers/MarketingDecisionController');

// Create or update decision
router.post('/', marketingDecisionController.createOrUpdateDecision);

// Get all decisions with filters
router.get('/', marketingDecisionController.getDecisions);

// Get single decision
router.get('/:id', marketingDecisionController.getDecision);

// Get decision by user and round
router.get('/user/:userId/round/:roundId', marketingDecisionController.getDecisionByUserAndRound);

// Update decision status
router.patch('/:id/status', marketingDecisionController.updateStatus);

// Delete decision
router.delete('/:id', marketingDecisionController.deleteDecision);

// Get decision statistics
router.get('/stats/:gameId', marketingDecisionController.getDecisionStats);

// Recalculate KPIs
router.post('/:id/recalculate-kpis', marketingDecisionController.recalculateKPIs);

module.exports = router;