// Notifications JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeNotifications();
});

function initializeNotifications() {
    // Initialize filters
    initializeFilters();
    
    // Load notifications
    loadNotifications();
    
    // Initialize delete confirmation
    initializeDeleteConfirmation();
    
    console.log('Notifications system initialized');
}

function initializeFilters() {
    const filters = ['typeFilter', 'statusFilter', 'timeFilter'];
    
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', filterNotifications);
        }
    });
}

function loadNotifications() {
    // Load notifications from localStorage or use demo data
    const notifications = getDemoNotifications();
    displayNotifications(notifications);
}

function getDemoNotifications() {
    return [
        {
            id: 'notif-001',
            type: 'reminder',
            status: 'unread',
            title: 'Appointment Reminder',
            message: 'Your appointment with Dr. Sarah Johnson is tomorrow at 10:00 AM. Please arrive 15 minutes early.',
            time: '2 hours ago',
            date: new Date(Date.now() - 2 * 60 * 60 * 1000),
            icon: 'fas fa-clock',
            color: 'warning'
        },
        {
            id: 'notif-002',
            type: 'message',
            status: 'unread',
            title: 'New Message from Dr. Johnson',
            message: 'Your test results are ready for review. Please check your messages for detailed information.',
            time: '4 hours ago',
            date: new Date(Date.now() - 4 * 60 * 60 * 1000),
            icon: 'fas fa-envelope',
            color: 'info'
        },
        {
            id: 'notif-003',
            type: 'reminder',
            status: 'read',
            title: 'Medication Reminder',
            message: 'Time to take your daily medication. Don\'t forget to take it with food.',
            time: '6 hours ago',
            date: new Date(Date.now() - 6 * 60 * 60 * 1000),
            icon: 'fas fa-pills',
            color: 'success'
        },
        {
            id: 'notif-004',
            type: 'appointment',
            status: 'read',
            title: 'Appointment Confirmed',
            message: 'Your appointment with Dr. Michael Chen has been confirmed for Dec 28, 2024 at 2:30 PM.',
            time: 'Yesterday, 3:15 PM',
            date: new Date(Date.now() - 24 * 60 * 60 * 1000),
            icon: 'fas fa-calendar-check',
            color: 'primary'
        },
        {
            id: 'notif-005',
            type: 'system',
            status: 'read',
            title: 'System Update',
            message: 'HealthCare Pro has been updated with new features. Check out the improved messaging system!',
            time: 'Yesterday, 12:00 PM',
            date: new Date(Date.now() - 30 * 60 * 60 * 1000),
            icon: 'fas fa-cog',
            color: 'secondary'
        },
        {
            id: 'notif-006',
            type: 'system',
            status: 'read',
            title: 'Welcome to HealthCare Pro!',
            message: 'Thank you for joining our healthcare platform. We\'re here to help you manage your health journey effectively.',
            time: '3 days ago',
            date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
            icon: 'fas fa-heart',
            color: 'success'
        }
    ];
}

function displayNotifications(notifications) {
    const notificationsList = document.getElementById('notificationsList');
    const emptyState = document.getElementById('emptyState');
    
    if (!notificationsList) return;

    if (notifications.length === 0) {
        notificationsList.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }

    notificationsList.style.display = 'block';
    if (emptyState) emptyState.style.display = 'none';

    // Group notifications by time period
    const groupedNotifications = groupNotificationsByTime(notifications);
    
    // Clear existing content
    notificationsList.innerHTML = '';
    
    // Display grouped notifications
    Object.keys(groupedNotifications).forEach(timeGroup => {
        if (groupedNotifications[timeGroup].length > 0) {
            const groupSection = createNotificationGroup(timeGroup, groupedNotifications[timeGroup]);
            notificationsList.appendChild(groupSection);
        }
    });
}

function groupNotificationsByTime(notifications) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

    const groups = {
        'Today': [],
        'Yesterday': [],
        'This Week': [],
        'Older': []
    };

    notifications.forEach(notification => {
        const notifDate = new Date(notification.date);
        
        if (notifDate >= today) {
            groups['Today'].push(notification);
        } else if (notifDate >= yesterday) {
            groups['Yesterday'].push(notification);
        } else if (notifDate >= thisWeek) {
            groups['This Week'].push(notification);
        } else {
            groups['Older'].push(notification);
        }
    });

    return groups;
}

function createNotificationGroup(timeGroup, notifications) {
    const groupDiv = document.createElement('div');
    groupDiv.className = 'mb-4';
    
    const groupHeader = document.createElement('h5');
    groupHeader.className = 'text-muted mb-3';
    groupHeader.textContent = timeGroup;
    groupDiv.appendChild(groupHeader);
    
    notifications.forEach(notification => {
        const notificationCard = createNotificationCard(notification);
        groupDiv.appendChild(notificationCard);
    });
    
    return groupDiv;
}

function createNotificationCard(notification) {
    const card = document.createElement('div');
    card.className = `card mb-3 border-start border-${notification.color} border-4 notification-item`;
    card.dataset.type = notification.type;
    card.dataset.status = notification.status;
    card.dataset.id = notification.id;
    
    const statusBadgeClass = notification.status === 'unread' ? 
        `bg-${notification.color}` : 'bg-secondary';
    const statusText = notification.status === 'unread' ? 'Unread' : 'Read';
    const titleClass = notification.status === 'unread' ? 'fw-bold' : '';
    
    card.innerHTML = `
        <div class="card-body">
            <div class="d-flex align-items-start">
                <div class="notification-icon me-3">
                    <div class="bg-${notification.color} text-white rounded-circle p-2">
                        <i class="${notification.icon}"></i>
                    </div>
                </div>
                <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h6 class="mb-1 ${titleClass}">${notification.title}</h6>
                            <p class="mb-2 text-muted">${notification.message}</p>
                            <small class="text-muted">
                                <i class="fas fa-clock me-1"></i>${notification.time}
                            </small>
                        </div>
                        <div class="notification-actions">
                            <span class="badge ${statusBadgeClass}">${statusText}</span>
                            <div class="dropdown ms-2">
                                <button class="btn btn-sm btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
                                    <i class="fas fa-ellipsis-v"></i>
                                </button>
                                <ul class="dropdown-menu">
                                    ${notification.status === 'unread' ? 
                                        '<li><a class="dropdown-item" href="#" onclick="markAsRead(this)">Mark as Read</a></li>' : 
                                        '<li><a class="dropdown-item" href="#" onclick="markAsUnread(this)">Mark as Unread</a></li>'
                                    }
                                    ${getNotificationActions(notification)}
                                    <li><a class="dropdown-item" href="#" onclick="deleteNotification(this)">Delete</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function getNotificationActions(notification) {
    switch (notification.type) {
        case 'message':
            return '<li><a class="dropdown-item" href="chat.html">View Message</a></li>';
        case 'appointment':
            return '<li><a class="dropdown-item" href="reservations.html">View Appointment</a></li>';
        default:
            return '';
    }
}

function filterNotifications() {
    const typeFilter = document.getElementById('typeFilter')?.value || '';
    const statusFilter = document.getElementById('statusFilter')?.value || '';
    const timeFilter = document.getElementById('timeFilter')?.value || '';
    
    const notifications = getDemoNotifications();
    
    const filteredNotifications = notifications.filter(notification => {
        // Type filter
        if (typeFilter && notification.type !== typeFilter) {
            return false;
        }
        
        // Status filter
        if (statusFilter && notification.status !== statusFilter) {
            return false;
        }
        
        // Time filter
        if (timeFilter) {
            const now = new Date();
            const notifDate = new Date(notification.date);
            
            switch (timeFilter) {
                case 'today':
                    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                    if (notifDate < today) return false;
                    break;
                case 'week':
                    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                    if (notifDate < weekAgo) return false;
                    break;
                case 'month':
                    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
                    if (notifDate < monthAgo) return false;
                    break;
            }
        }
        
        return true;
    });
    
    displayNotifications(filteredNotifications);
}

function markAsRead(element) {
    const notificationCard = element.closest('.notification-item');
    if (!notificationCard) return;
    
    const badge = notificationCard.querySelector('.badge');
    const title = notificationCard.querySelector('h6');
    
    // Update UI
    badge.className = 'badge bg-secondary';
    badge.textContent = 'Read';
    title.classList.remove('fw-bold');
    
    // Update dataset
    notificationCard.dataset.status = 'read';
    
    // Update dropdown
    const dropdownItem = element;
    dropdownItem.textContent = 'Mark as Unread';
    dropdownItem.setAttribute('onclick', 'markAsUnread(this)');
    
    showToast('Notification marked as read', 'success');
}

function markAsUnread(element) {
    const notificationCard = element.closest('.notification-item');
    if (!notificationCard) return;
    
    const badge = notificationCard.querySelector('.badge');
    const title = notificationCard.querySelector('h6');
    const borderClass = notificationCard.className.match(/border-(\w+)/)[1];
    
    // Update UI
    badge.className = `badge bg-${borderClass}`;
    badge.textContent = 'Unread';
    title.classList.add('fw-bold');
    
    // Update dataset
    notificationCard.dataset.status = 'unread';
    
    // Update dropdown
    const dropdownItem = element;
    dropdownItem.textContent = 'Mark as Read';
    dropdownItem.setAttribute('onclick', 'markAsRead(this)');
    
    showToast('Notification marked as unread', 'info');
}

function deleteNotification(element) {
    const notificationCard = element.closest('.notification-item');
    if (!notificationCard) return;
    
    if (confirm('Are you sure you want to delete this notification?')) {
        notificationCard.remove();
        showToast('Notification deleted', 'info');
        
        // Check if group is empty and remove if necessary
        checkEmptyGroups();
    }
}

function markAllAsRead() {
    const unreadNotifications = document.querySelectorAll('.notification-item[data-status="unread"]');
    
    unreadNotifications.forEach(notification => {
        const badge = notification.querySelector('.badge');
        const title = notification.querySelector('h6');
        
        badge.className = 'badge bg-secondary';
        badge.textContent = 'Read';
        title.classList.remove('fw-bold');
        notification.dataset.status = 'read';
    });
    
    showToast(`${unreadNotifications.length} notifications marked as read`, 'success');
}

function clearAll() {
    if (confirm('Are you sure you want to delete all notifications? This action cannot be undone.')) {
        const notificationsList = document.getElementById('notificationsList');
        const emptyState = document.getElementById('emptyState');
        
        if (notificationsList) notificationsList.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        
        showToast('All notifications cleared', 'info');
    }
}

function checkEmptyGroups() {
    const groups = document.querySelectorAll('#notificationsList > div');
    let hasNotifications = false;
    
    groups.forEach(group => {
        const notifications = group.querySelectorAll('.notification-item');
        if (notifications.length === 0) {
            group.remove();
        } else {
            hasNotifications = true;
        }
    });
    
    if (!hasNotifications) {
        const notificationsList = document.getElementById('notificationsList');
        const emptyState = document.getElementById('emptyState');
        
        if (notificationsList) notificationsList.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    }
}

function initializeDeleteConfirmation() {
    // Add click handlers for delete buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('[onclick*="deleteNotification"]')) {
            e.preventDefault();
            deleteNotification(e.target);
        }
    });
}

function showToast(message, type = 'info') {
    // Use global toast function if available
    if (window.showToast) {
        window.showToast(message, type);
    } else {
        alert(message); // Fallback
    }
}

// Export functions for global access
window.markAsRead = markAsRead;
window.markAsUnread = markAsUnread;
window.deleteNotification = deleteNotification;
window.markAllAsRead = markAllAsRead;
window.clearAll = clearAll;