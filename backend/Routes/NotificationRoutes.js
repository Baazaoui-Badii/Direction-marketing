// backend/Routes/NotificationRoutes.js
const express = require('express');
const router = express.Router();
const notificationController = require('../Controllers/NotificationController');

// Get all notifications for user
router.get('/user/:userId', notificationController.getNotifications);

// Get unread count
router.get('/user/:userId/unread-count', notificationController.getUnreadCount);

// Mark notification as read
router.patch('/:notificationId/read', notificationController.markAsRead);

// Mark all as read
router.patch('/user/:userId/read-all', notificationController.markAllAsRead);

// Delete notification
router.delete('/:notificationId', notificationController.deleteNotification);

// Delete all notifications
router.delete('/user/:userId/all', notificationController.deleteAllNotifications);

module.exports = router;