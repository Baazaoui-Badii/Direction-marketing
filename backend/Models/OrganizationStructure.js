const organizationData = {
  "0-150": {
    revenueRange: "0 - 150 K TND",
    levels: [
      {
        level: 1,
        role: "PDG et Directeur Marketing",
        type: "Joueur",
        responsibilities: [
          "Stratégie globale",
          "Choix des canaux marketing", 
          "Validation des budgets et KPI (notoriété, conversions)"
        ],
        staff: 1,
        salary: "Non applicable",
        software: [
          "Google Analytics (gratuit)",
          "Trello (gratuit)", 
          "Mailchimp (freemium)"
        ],
        trainingBudget: 1500,
        trainingThemes: [
          "Bases du marketing digital",
          "Gestion des réseaux sociaux",
          "Suivi des conversions (Google Analytics)",
          "Création de contenu low-cost"
        ],
        trainingPrices: [500, 300, 400, 300],
        skillLevels: { N1: 25, N2: 25, N3: 50 },
        skillDistribution: { N1: 25, N2: 0, N3: 0 }
      },
      {
        level: 2,
        role: "Responsable Marketing",
        type: "Responsables",
        responsibilities: [
          "Gestion des campagnes low-cost",
          "Coordination des actions marketing",
          "Suivi des KPI (exposition, notoriété, conversions)",
          "Gestion des réseaux sociaux et promotions SMS"
        ],
        staff: 1,
        salary: 1950,
        software: [
          "Google Analytics (gratuit)",
          "Canva Free (visuels)",
          "CapCut Free (vidéos)",
          "Mailchimp (freemium, SMS/e-mail)"
        ],
        trainingBudget: 1300,
        trainingThemes: [
          "Google Ads (bases)",
          "Gestion des campagnes SMS",
          "Création de contenu (Canva, CapCut)",
          "Analyse des KPI de conversion"
        ],
        trainingPrices: [400, 350, 300, 450],
        skillLevels: { N1: 25, N2: 25, N3: 50 },
        skillDistribution: { N1: 0, N2: 25, N3: 0 }
      },
      {
        level: 3,
        role: "Assistant Marketing",
        type: "Agents Opérationnels",
        responsibilities: [
          "Support pour la création de contenu (réseaux sociaux, blog)",
          "Gestion des campagnes locales (SMS, marketing mobile)",
          "Suivi des leads générés"
        ],
        staff: 1,
        salary: 1130,
        software: [
          "Canva Free (visuels)",
          "CapCut Free (vidéos)",
          "WordPress (blog gratuit)"
        ],
        trainingBudget: 1000,
        trainingThemes: [
          "Création de contenu digital (posts, vidéos)",
          "Gestion des réseaux sociaux organiques",
          "Bases du suivi des leads"
        ],
        trainingPrices: [300, 250, 200],
        skillLevels: { N1: 25, N2: 25, N3: 25 },
        skillDistribution: { N1: 0, N2: 0, N3: 25 }
      }
    ]
  },
  
  "150-300": {
    revenueRange: "150 - 300 K TND",
    levels: [
      {
        level: 1,
        role: "PDG et Directeur Marketing",
        type: "Joueur",
        responsibilities: [
          "Supervision stratégique",
          "Choix des canaux marketing",
          "Validation des budgets et KPI (notoriété, conversions)"
        ],
        staff: 1,
        salary: "Non applicable",
        software: [
          "Google Analytics (gratuit)",
          "Asana (freemium)",
          "Mailchimp (freemium)"
        ],
        trainingBudget: 2000,
        trainingThemes: [
          "Stratégie marketing digital",
          "Gestion de campagnes payantes",
          "Analyse avancée des KPI",
          "Bases du SEO"
        ],
        trainingPrices: [700, 600, 800, 500],
        skillLevels: { N1: 50, N2: 50, N3: 75 },
        skillDistribution: { N1: 50, N2: 0, N3: 0 }
      },
      {
        level: 2,
        role: "Responsable Marketing",
        type: "Responsables",
        responsibilities: [
          "Coordination des campagnes",
          "Gestion des canaux payants (Google Ads, réseaux sociaux sponsorisés)",
          "Suivi des KPI (notoriété, conversions)"
        ],
        staff: 1,
        salary: 2600,
        software: [
          "Google Analytics (gratuit)",
          "SEMrush (150 TND/mois, SEO/SEA)",
          "Mailchimp (freemium, SMS/e-mail)",
          "Asana (freemium)"
        ],
        trainingBudget: 1800,
        trainingThemes: [
          "Google Ads (niveau intermédiaire)",
          "SEO (SEMrush)",
          "Gestion des campagnes SMS/e-mail",
          "Analyse des conversions"
        ],
        trainingPrices: [600, 700, 500, 650],
        skillLevels: { N1: 50, N2: 50, N3: 50 },
        skillDistribution: { N1: 0, N2: 50, N3: 0 }
      },
      {
        level: 2,
        role: "Responsable Communication",
        type: "Responsables",
        responsibilities: [
          "Création de contenu (réseaux sociaux, blog)",
          "Gestion de la visibilité digitale",
          "Coordination avec micro-influenceurs"
        ],
        staff: 1,
        salary: 2150,
        software: [
          "Canva Pro (50 TND/mois, visuels)",
          "CapCut Pro (30 TND/mois, vidéos)",
          "WordPress + Yoast SEO (20 TND/mois)"
        ],
        trainingBudget: 1500,
        trainingThemes: [
          "Création de contenu avancée (Canva Pro, CapCut Pro)",
          "Gestion des réseaux sociaux sponsorisés",
          "Collaboration avec influenceurs",
          "Bases du SEO (Yoast)"
        ],
        trainingPrices: [550, 600, 450, 400],
        skillLevels: { N1: 50, N2: 50, N3: 25 },
        skillDistribution: { N1: 0, N2: 50, N3: 0 }
      },
      {
        level: 3,
        role: "Chargé de Communication Digitale",
        type: "Agents Opérationnels",
        responsibilities: [
          "Gestion quotidienne des réseaux sociaux",
          "Création de contenu digital (posts, vidéos courtes)"
        ],
        staff: 1,
        salary: 1320,
        software: [
          "Canva Pro (50 TND/mois, visuels)",
          "CapCut Pro (30 TND/mois, vidéos)",
          "WordPress + Yoast SEO (20 TND/mois)"
        ],
        trainingBudget: 1100,
        trainingThemes: [
          "Création de contenu digital (posts, vidéos)",
          "Gestion des réseaux sociaux sponsorisés",
          "Bases du SEO"
        ],
        trainingPrices: [400, 450, 300],
        skillLevels: { N1: 50, N2: 50, N3: 25 },
        skillDistribution: { N1: 0, N2: 0, N3: 50 }
      },
      {
        level: 3,
        role: "Assistant Campagnes",
        type: "Agents Opérationnels",
        responsibilities: [
          "Support pour les campagnes publicitaires (SMS, Google Ads)",
          "Gestion des promotions locales",
          "Suivi des leads"
        ],
        staff: 1,
        salary: 1320,
        software: [
          "Mailchimp (freemium, SMS/e-mail)",
          "Google Ads (interface utilisateur)"
        ],
        trainingBudget: 1100,
        trainingThemes: [
          "Gestion des campagnes SMS/e-mail",
          "Bases de Google Ads",
          "Suivi des leads et conversions"
        ],
        trainingPrices: [350, 400, 300],
        skillLevels: { N1: 25, N2: 25, N3: 25 },
        skillDistribution: { N1: 0, N2: 0, N3: 50 }
      }
    ]
  },
  
  "300+": {
    revenueRange: "plus de 300 K TND",
    levels: [
      {
        level: 1,
        role: "PDG et Directeur Marketing",
        type: "Joueur",
        responsibilities: [
          "Supervision stratégique",
          "Choix des canaux marketing",
          "Validation des budgets et KPI (notoriété, conversions, ROI)"
        ],
        staff: 1,
        salary: "Non applicable",
        software: [
          "HubSpot Marketing Hub (200 TND/mois, CRM)",
          "SEMrush (150 TND/mois, SEO/SEA)",
          "Monday.com (100 TND/mois, gestion)"
        ],
        trainingBudget: 2900,
        trainingThemes: [
          "Stratégie marketing avancée",
          "Gestion multi-canaux",
          "Analyse des KPI et ROI",
          "Marketing automation"
        ],
        trainingPrices: [1000, 900, 1100, 800],
        skillLevels: { N1: 75, N2: 75, N3: 75 },
        skillDistribution: { N1: 75, N2: 0, N3: 0 }
      },
      {
        level: 2,
        role: "Responsable Marketing",
        type: "Responsables",
        responsibilities: [
          "Coordination des campagnes",
          "Gestion du budget marketing",
          "Suivi des KPI (notoriété, conversions, ROI)",
          "Supervision des équipes opérationnelles"
        ],
        staff: 1,
        salary: 3000,
        software: [
          "HubSpot Marketing Hub (200 TND/mois, CRM)",
          "SEMrush (150 TND/mois, SEO/SEA)",
          "Monday.com (100 TND/mois, gestion)"
        ],
        trainingBudget: 2000,
        trainingThemes: [
          "Gestion de campagnes payantes (Google Ads, SEA)",
          "Marketing automation (HubSpot)",
          "Analyse avancée des KPI",
          "Gestion d'équipe"
        ],
        trainingPrices: [800, 900, 1000, 700],
        skillLevels: { N1: 75, N2: 50, N3: 75 },
        skillDistribution: { N1: 0, N2: 75, N3: 0 }
      },
      {
        level: 2,
        role: "Responsable Communication Digitale",
        type: "Responsables",
        responsibilities: [
          "Gestion des canaux digitaux (réseaux sociaux, Google Ads, SEO/SEA)",
          "Coordination avec influenceurs et partenaires",
          "Stratégie de contenu digital"
        ],
        staff: 1,
        salary: 3000,
        software: [
          "Adobe Express (100 TND/mois, visuels)",
          "SEMrush (150 TND/mois, SEO/SEA)",
          "WordPress + Yoast SEO (50 TND/mois)"
        ],
        trainingBudget: 1900,
        trainingThemes: [
          "SEO/SEA avancé (SEMrush)",
          "Gestion de contenu premium (Adobe Express)",
          "Collaboration avec influenceurs/partenaires",
          "Stratégie de contenu digital"
        ],
        trainingPrices: [900, 800, 600, 700],
        skillLevels: { N1: 75, N2: 75, N3: 50 },
        skillDistribution: { N1: 0, N2: 75, N3: 0 }
      },
      {
        level: 3,
        role: "Chargé de Communication Digitale",
        type: "Agents Opérationnels",
        responsibilities: [
          "Gestion quotidienne des réseaux sociaux",
          "Création de contenu (posts, vidéos, blog premium)",
          "Suivi des performances digitales"
        ],
        staff: 1,
        salary: 1950,
        software: [
          "Adobe Express (100 TND/mois, visuels)",
          "CapCut Pro (30 TND/mois, vidéos)",
          "WordPress + Yoast SEO (50 TND/mois)"
        ],
        trainingBudget: 1200,
        trainingThemes: [
          "Création de contenu avancée (Adobe Express, CapCut Pro)",
          "Gestion des réseaux sociaux sponsorisés",
          "SEO (Yoast)",
          "Suivi des performances digitales"
        ],
        trainingPrices: [700, 600, 500, 550],
        skillLevels: { N1: 75, N2: 50, N3: 50 },
        skillDistribution: { N1: 0, N2: 0, N3: 75 }
      },
      {
        level: 3,
        role: "Chargé de Campagnes Publicitaires",
        type: "Agents Opérationnels",
        responsibilities: [
          "Planification et gestion des campagnes payantes (Google Ads, SEA, sponsoring)",
          "Suivi des leads et conversions",
          "Coordination avec prestataires externes"
        ],
        staff: 1,
        salary: 1950,
        software: [
          "Google Ads (interface utilisateur)",
          "SEMrush (150 TND/mois, SEA)",
          "HubSpot Marketing Hub (200 TND/mois, CRM)"
        ],
        trainingBudget: 1100,
        trainingThemes: [
          "Google Ads/SEA avancé",
          "Gestion des campagnes multi-canaux",
          "Suivi des leads et conversions",
          "Coordination avec prestataires"
        ],
        trainingPrices: [800, 700, 600, 500],
        skillLevels: { N1: 75, N2: 50, N3: 50 },
        skillDistribution: { N1: 0, N2: 0, N3: 75 }
      },
      {
        level: 3,
        role: "Assistant Marketing",
        type: "Agents Opérationnels",
        responsibilities: [
          "Support logistique pour campagnes et événements",
          "Création de contenu simple (posts, e-mails)",
          "Suivi des promotions (SMS, e-mail)"
        ],
        staff: 2,
        salary: 1100,
        software: [
          "Mailchimp (freemium, SMS/e-mail)",
          "Canva Pro (50 TND/mois, visuels)",
          "CapCut Pro (30 TND/mois, vidéos)"
        ],
        trainingBudget: 900,
        trainingThemes: [
          "Gestion des campagnes SMS/e-mail (Mailchimp)",
          "Création de contenu simple (Canva Pro, CapCut Pro)",
          "Logistique d'événements",
          "Suivi des promotions"
        ],
        trainingPrices: [400, 350, 300, 250],
        skillLevels: { N1: 25, N2: 25, N3: 25 },
        skillDistribution: { N1: 0, N2: 0, N3: 50 }
      }
    ]
  }
};

module.exports = organizationData;