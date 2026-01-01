// src/components/common/NotificationCenter/NotificationCenter.jsx
import React, { useState } from 'react';
import { useNotifications } from '../../../context/NotificationContext';
import './NotificationCenter.css';

const NotificationCenter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllNotifications
  } = useNotifications();

  const toggleNotificationCenter = () => {
    setIsOpen(!isOpen);
  };

  const handleNotificationClick = async (notification) => {
    if (!notification.read) {
      await markAsRead(notification._id);
    }
    
    // Navigate to related entity if applicable
    if (notification.relatedEntity) {
      // Add your navigation logic here
      console.log('Navigate to:', notification.relatedEntity);
    }
  };

  const getNotificationIcon = (type) => {
    const icons = {
      decision_created: '📝',
      decision_confirmed: '✅',
      decision_executed: '🚀',
      kpi_updated: '📊',
      kpi_milestone: '🎯',
      budget_warning: '⚠️',
      campaign_started: '▶️',
      campaign_ended: '⏹️',
      round_started: '🔄',
      round_ended: '🏁',
      system: 'ℹ️'
    };
    return icons[type] || '📢';
  };

  const getPriorityClass = (priority) => {
    const classes = {
      low: 'priority-low',
      medium: 'priority-medium',
      high: 'priority-high',
      urgent: 'priority-urgent'
    };
    return classes[priority] || 'priority-medium';
  };

  const formatTime = (date) => {
    const now = new Date();
    const notifDate = new Date(date);
    const diff = now - notifDate;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `Il y a ${minutes} min`;
    if (hours < 24) return `Il y a ${hours}h`;
    if (days < 7) return `Il y a ${days}j`;
    return notifDate.toLocaleDateString('fr-FR');
  };

  return (
    <>
      {/* Notification Bell */}
      <div className="notification-bell" onClick={toggleNotificationCenter}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
        )}
      </div>

      {/* Notification Panel */}
      {isOpen && (
        <>
          <div className="notification-overlay" onClick={toggleNotificationCenter} />
          <div className="notification-panel">
            <div className="notification-header">
              <h3>Notifications</h3>
              <div className="notification-actions">
                {notifications.length > 0 && (
                  <>
                    {unreadCount > 0 && (
                      <button
                        className="btn-mark-all-read"
                        onClick={markAllAsRead}
                        title="Tout marquer comme lu"
                      >
                        ✓
                      </button>
                    )}
                    <button
                      className="btn-delete-all"
                      onClick={deleteAllNotifications}
                      title="Tout supprimer"
                    >
                      🗑️
                    </button>
                  </>
                )}
                <button
                  className="btn-close"
                  onClick={toggleNotificationCenter}
                >
                  ×
                </button>
              </div>
            </div>

            <div className="notification-list">
              {loading ? (
                <div className="notification-loading">
                  <div className="spinner"></div>
                  <p>Chargement...</p>
                </div>
              ) : notifications.length === 0 ? (
                <div className="notification-empty">
                  <span className="empty-icon">📭</span>
                  <p>Aucune notification</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification._id}
                    className={`notification-item ${!notification.read ? 'unread' : ''} ${getPriorityClass(notification.priority)}`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="notification-icon">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="notification-content">
                      <div className="notification-title">
                        {notification.title}
                        {!notification.read && <span className="unread-dot">●</span>}
                      </div>
                      <div className="notification-message">
                        {notification.message}
                      </div>
                      <div className="notification-time">
                        {formatTime(notification.createdAt)}
                      </div>
                    </div>
                    <button
                      className="btn-delete-notification"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification._id);
                      }}
                      title="Supprimer"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default NotificationCenter;