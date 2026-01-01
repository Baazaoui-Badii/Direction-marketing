// backend/Models/MarketingDecision.js
const mongoose = require('mongoose');

const marketingDecisionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  roundId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Round',
    required: true
  },
  gameId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Game',
    required: true
  },
  
  // Branding Information
  brandName: {
    type: String,
    required: true,
    trim: true
  },
  logo: {
    type: String, // URL or base64
    default: null
  },
  
  // Budget Selection
  budgetTier: {
    type: String,
    enum: ['bas', 'moyenne', 'haut'],
    required: true
  },
  
  // Selected Campaigns (array of campaign objects)
  selectedCampaigns: [{
    packName: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    theme: String,
    totalMonthlyPrice: {
      type: Number,
      required: true
    },
    averageCoverageRate: Number,
    notorietéContribution: Number,
    tauxIntérêt: Number,
    tauxAchat: Number,
    tauxFidélisation: Number,
    tauxRecommandation: Number,
    scoreImage: Number,
    audience: String,
    vuesEcoutesParticipantsParJour: Number,
    nombrePersonnesExposeesParMois: Number,
    nomFictif: String,
    detailsPacks: String,
    panelTypesContent: String
  }],
  
  // Financial Summary
  totalMonthlyCost: {
    type: Number,
    required: true
  },
  totalAnnualCost: {
    type: Number,
    required: true
  },
  
  // Additional Marketing Data for KPI Calculations
  marketingData: {
    // For web traffic
    visitorsSeO: { type: Number, default: 0 },
    visitorsSea: { type: Number, default: 0 },
    socialMediaReferrals: { type: Number, default: 0 },
    
    // For leads and conversions
    leadsSMS: { type: Number, default: 0 },
    leadsGoogleAds: { type: Number, default: 0 },
    leadsEvents: { type: Number, default: 0 },
    leadsWebsite: { type: Number, default: 0 },
    conversions: { type: Number, default: 0 },
    
    // For engagement
    socialMediaInteractions: { type: Number, default: 0 },
    subscribers: { type: Number, default: 0 },
    
    // For email campaigns
    emailsSent: { type: Number, default: 0 },
    emailsOpened: { type: Number, default: 0 },
    
    // For reputation
    positiveReviews: { type: Number, default: 0 },
    negativeReviews: { type: Number, default: 0 },
    savAmount: { type: Number, default: 0 },
    avgSavCost: { type: Number, default: 100 },
    
    // For partnerships
    numberOfPartnerships: { type: Number, default: 0 },
    numberOfInfluencers: { type: Number, default: 0 },
    
    // For content
    numberOfPublications: { type: Number, default: 0 },
    numberOfMarketStudies: { type: Number, default: 0 },
    
    // For satisfaction
    satisfiedCustomers: { type: Number, default: 0 },
    surveyedCustomers: { type: Number, default: 0 }
  },
  
  // Calculated KPIs (stored for historical tracking)
  calculatedKPIs: {
    notoriete: Number,
    notePerceptionQualite: Number,
    investissementMarketing: Number,
    reputation: Number,
    traficWeb: Number,
    nombreLeads: Number,
    tauxConversion: Number,
    cac: Number,
    tauxEngagement: Number,
    nombreCampagnes: Number,
    roi: Number,
    ctr: Number,
    positionnementSEO: Number,
    tauxOuvertureEmail: Number,
    nombrePublications: Number,
    tauxSatisfaction: Number,
    nombrePartenariats: Number,
    nombreEtudesMarche: Number
  },
  
  // Status
  status: {
    type: String,
    enum: ['draft', 'confirmed', 'executed'],
    default: 'draft'
  },
  
  // Timestamps
  confirmedAt: Date,
  executedAt: Date

}, { 
  timestamps: true 
});

// Index for efficient queries
marketingDecisionSchema.index({ userId: 1, roundId: 1, gameId: 1 });
marketingDecisionSchema.index({ status: 1 });

// Method to calculate total campaign count
marketingDecisionSchema.methods.getCampaignCount = function() {
  return this.selectedCampaigns.length;
};

// Method to get total monthly reach
marketingDecisionSchema.methods.getTotalMonthlyReach = function() {
  return this.selectedCampaigns.reduce((sum, campaign) => 
    sum + (campaign.nombrePersonnesExposeesParMois || 0), 0
  );
};

module.exports = mongoose.model('MarketingDecision', marketingDecisionSchema);