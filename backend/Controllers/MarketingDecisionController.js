// backend/Controllers/MarketingDecisionController.js
const MarketingDecision = require('../Models/MarketingDecision');
const NotificationService = require('../Services/NotificationService');
const { calculateAllMarketingKPIs } = require('../Utils/MarketingKPICalculator');

/**
 * Create or Update Marketing Decision
 */
exports.createOrUpdateDecision = async (req, res) => {
  try {
    const { userId, roundId, gameId } = req.body;

    if (!userId || !roundId || !gameId) {
      return res.status(400).json({
        success: false,
        message: 'userId, roundId et gameId sont requis'
      });
    }

    // Check if decision already exists
    const existingDecision = await MarketingDecision.findOne({
      userId,
      roundId,
      gameId
    });

    if (existingDecision) {
      // Update existing decision
      Object.assign(existingDecision, req.body);
      
      // Recalculate KPIs if marketingData is provided
      if (req.body.marketingData) {
        const kpis = calculateAllMarketingKPIs(existingDecision);
        existingDecision.calculatedKPIs = kpis;
      }
      
      await existingDecision.save();

      return res.status(200).json({
        success: true,
        message: 'Décision marketing mise à jour avec succès',
        data: existingDecision
      });
    } else {
      // Create new decision
      const decision = new MarketingDecision(req.body);
      
      // Calculate initial KPIs
      if (req.body.marketingData) {
        const kpis = calculateAllMarketingKPIs(decision);
        decision.calculatedKPIs = kpis;
      }
      
      await decision.save();

       // Send notification
      const notificationService = req.app.get('notificationService');
      await notificationService.notifyDecisionCreated(decision);

      return res.status(201).json({
        success: true,
        message: 'Décision marketing créée avec succès',
        data: decision
      });
    }
  } catch (error) {
    console.error('Erreur création/mise à jour décision marketing:', error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get all marketing decisions with filters
 */
exports.getDecisions = async (req, res) => {
  try {
    const { gameId, userId, roundId, status } = req.query;
    const filter = {};

    if (gameId) filter.gameId = gameId;
    if (userId) filter.userId = userId;
    if (roundId) filter.roundId = roundId;
    if (status) filter.status = status;

    const decisions = await MarketingDecision.find(filter)
      .sort('-createdAt')
      .populate('userId', 'name email')
      .populate('roundId', 'name number')
      .populate('gameId', 'name');

    res.status(200).json({
      success: true,
      count: decisions.length,
      data: decisions
    });
  } catch (error) {
    console.error('Erreur récupération décisions:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get single marketing decision by ID
 */
exports.getDecision = async (req, res) => {
  try {
    const decision = await MarketingDecision.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('roundId', 'name number')
      .populate('gameId', 'name');

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Décision marketing non trouvée'
      });
    }

    res.status(200).json({
      success: true,
      data: decision
    });
  } catch (error) {
    console.error('Erreur récupération décision:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get decision by user and round
 */
exports.getDecisionByUserAndRound = async (req, res) => {
  try {
    const { userId, roundId } = req.params;

    const decision = await MarketingDecision.findOne({
      userId,
      roundId
    })
      .populate('userId', 'name email')
      .populate('roundId', 'name number')
      .populate('gameId', 'name');

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Aucune décision trouvée pour cet utilisateur et ce round'
      });
    }

    res.status(200).json({
      success: true,
      data: decision
    });
  } catch (error) {
    console.error('Erreur récupération décision:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Update decision status
 */
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['draft', 'confirmed', 'executed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Statut invalide'
      });
    }

    const decision = await MarketingDecision.findById(id);

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Décision non trouvée'
      });
    }

    decision.status = status;
    
    if (status === 'confirmed' && !decision.confirmedAt) {
      decision.confirmedAt = new Date();
    }
    
    if (status === 'executed' && !decision.executedAt) {
      decision.executedAt = new Date();
    }

    await decision.save();

    // Send notification based on status
    const notificationService = req.app.get('notificationService');
    if (status === 'confirmed') {
      await notificationService.notifyDecisionConfirmed(decision);
    }

    res.status(200).json({
      success: true,
      message: 'Statut mis à jour avec succès',
      data: decision
    });
  } catch (error) {
    console.error('Erreur mise à jour statut:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Delete marketing decision
 */
exports.deleteDecision = async (req, res) => {
  try {
    const { id } = req.params;

    const decision = await MarketingDecision.findById(id);

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Décision non trouvée'
      });
    }

    // Only allow deletion if status is draft
    if (decision.status !== 'draft') {
      return res.status(400).json({
        success: false,
        message: 'Seules les décisions en brouillon peuvent être supprimées'
      });
    }

    await MarketingDecision.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Décision supprimée avec succès'
    });
  } catch (error) {
    console.error('Erreur suppression décision:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get decision statistics
 */
exports.getDecisionStats = async (req, res) => {
  try {
    const { gameId } = req.params;

    const stats = await MarketingDecision.aggregate([
      { $match: { gameId: gameId } },
      {
        $group: {
          _id: '$budgetTier',
          count: { $sum: 1 },
          avgMonthlyCost: { $avg: '$totalMonthlyCost' },
          avgCampaignCount: { $avg: { $size: '$selectedCampaigns' } }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Erreur récupération statistiques:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Recalculate KPIs for a decision
 */
exports.recalculateKPIs = async (req, res) => {
  try {
    const { id } = req.params;
    const { organizationCosts, totalRevenue } = req.body;

    const decision = await MarketingDecision.findById(id);

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Décision non trouvée'
      });
    }

    const kpis = calculateAllMarketingKPIs(
      decision, 
      organizationCosts || {}, 
      totalRevenue || 0
    );
    
    decision.calculatedKPIs = kpis;
    await decision.save();

    res.status(200).json({
      success: true,
      message: 'KPIs recalculés avec succès',
      data: {
        decision,
        kpis
      }
    });
  } catch (error) {
    console.error('Erreur recalcul KPIs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};