// backend/Routes/MarketingChatbotRoute.js
const express = require('express');
const router = express.Router();
const { askChatbot } = require('../faqMarketing/Chatbot');

router.post('/', askChatbot);

module.exports = router;