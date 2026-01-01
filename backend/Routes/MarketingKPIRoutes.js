// backend/Routes/MarketingKPIRoutes.js
const express = require('express');
const router = express.Router();
const marketingKPIController = require('../Controllers/MarketingKPIController');

// Calculate KPIs from request body
router.post('/calculate', marketingKPIController.calculateKPIs);

// Get KPIs for specific decision
router.get('/decision/:decisionId', marketingKPIController.getDecisionKPIs);

// Compare KPIs across decisions
router.post('/compare', marketingKPIController.compareKPIs);

// Get KPI benchmarks
router.get('/benchmarks', marketingKPIController.getKPIBenchmarks);

module.exports = router;