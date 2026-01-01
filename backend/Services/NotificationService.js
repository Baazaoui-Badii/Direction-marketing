// backend/Services/NotificationService.js
const Notification = require('../Models/Notification');

class NotificationService {
  constructor(io) {
    this.io = io;
  }

  /**
   * Create and emit notification
   */
  async createNotification(data) {
    try {
      const notification = new Notification(data);
      await notification.save();
      
      // Emit to specific user
      this.io.to(`user:${data.userId}`).emit('notification', notification);
      
      return notification;
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }

  /**
   * Notify on decision created
   */
  async notifyDecisionCreated(decision) {
    return this.createNotification({
      userId: decision.userId,
      gameId: decision.gameId,
      roundId: decision.roundId,
      type: 'decision_created',
      title: 'Nouvelle décision marketing créée',
      message: `Votre plan marketing "${decision.brandName}" a été créé avec succès.`,
      priority: 'medium',
      data: {
        decisionId: decision._id,
        brandName: decision.brandName,
        totalCost: decision.totalMonthlyCost,
        campaignCount: decision.selectedCampaigns.length
      },
      relatedEntity: {
        entityType: 'MarketingDecision',
        entityId: decision._id
      }
    });
  }

  /**
   * Notify on decision confirmed
   */
  async notifyDecisionConfirmed(decision) {
    return this.createNotification({
      userId: decision.userId,
      gameId: decision.gameId,
      roundId: decision.roundId,
      type: 'decision_confirmed',
      title: 'Plan marketing confirmé',
      message: `Votre plan marketing "${decision.brandName}" a été confirmé et sera exécuté au prochain round.`,
      priority: 'high',
      data: {
        decisionId: decision._id,
        brandName: decision.brandName,
        totalCost: decision.totalMonthlyCost,
        expectedReach: decision.selectedCampaigns.reduce((sum, c) => 
          sum + (c.nombrePersonnesExposeesParMois || 0), 0
        )
      },
      relatedEntity: {
        entityType: 'MarketingDecision',
        entityId: decision._id
      }
    });
  }

  /**
   * Notify on KPI milestone
   */
  async notifyKPIMilestone(userId, gameId, kpiName, value, milestone) {
    return this.createNotification({
      userId,
      gameId,
      type: 'kpi_milestone',
      title: `Jalon KPI atteint : ${kpiName}`,
      message: `Félicitations ! Votre ${kpiName} a atteint ${value}% (objectif: ${milestone}%)`,
      priority: 'high',
      data: {
        kpiName,
        value,
        milestone
      }
    });
  }

  /**
   * Notify on budget warning
   */
  async notifyBudgetWarning(decision, percentageUsed) {
    return this.createNotification({
      userId: decision.userId,
      gameId: decision.gameId,
      roundId: decision.roundId,
      type: 'budget_warning',
      title: 'Alerte budget',
      message: `Attention ! Vous avez utilisé ${percentageUsed}% de votre budget marketing.`,
      priority: 'urgent',
      data: {
        decisionId: decision._id,
        totalCost: decision.totalMonthlyCost,
        percentageUsed
      },
      relatedEntity: {
        entityType: 'MarketingDecision',
        entityId: decision._id
      }
    });
  }

  /**
   * Notify on campaign started
   */
  async notifyCampaignStarted(decision, campaignName) {
    return this.createNotification({
      userId: decision.userId,
      gameId: decision.gameId,
      roundId: decision.roundId,
      type: 'campaign_started',
      title: 'Campagne démarrée',
      message: `La campagne "${campaignName}" a démarré avec succès.`,
      priority: 'medium',
      data: {
        decisionId: decision._id,
        campaignName
      },
      relatedEntity: {
        entityType: 'MarketingDecision',
        entityId: decision._id
      }
    });
  }

  /**
   * Notify on round started
   */
  async notifyRoundStarted(userId, gameId, roundId, roundNumber) {
    return this.createNotification({
      userId,
      gameId,
      roundId,
      type: 'round_started',
      title: `Round ${roundNumber} démarré`,
      message: `Le round ${roundNumber} a commencé. Vos campagnes marketing sont maintenant actives.`,
      priority: 'high',
      data: {
        roundNumber
      }
    });
  }

  /**
   * Send system notification
   */
  async sendSystemNotification(userId, gameId, title, message, priority = 'medium') {
    return this.createNotification({
      userId,
      gameId,
      type: 'system',
      title,
      message,
      priority,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // Expires in 7 days
    });
  }
}

module.exports = NotificationService;