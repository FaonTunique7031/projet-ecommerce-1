// Chat functionality JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeChat();
});

function initializeChat() {
    // Initialize message form
    const messageForm = document.getElementById('messageForm');
    if (messageForm) {
        messageForm.addEventListener('submit', sendMessage);
    }

    // Initialize conversation switching
    initializeConversations();
    
    // Auto-scroll to bottom of messages
    scrollToBottom();
    
    // Simulate typing indicator
    simulateTyping();
    
    console.log('Chat system initialized');
}

function initializeConversations() {
    const conversationItems = document.querySelectorAll('.conversation-item');
    
    conversationItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all conversations
            conversationItems.forEach(conv => conv.classList.remove('active'));
            
            // Add active class to clicked conversation
            this.classList.add('active');
            
            // Load conversation messages
            const doctorId = this.dataset.doctor;
            loadConversation(doctorId);
        });
    });
}

function loadConversation(doctorId) {
    // Get doctor info
    const doctorInfo = getDoctorInfo(doctorId);
    
    // Update chat header
    updateChatHeader(doctorInfo);
    
    // Load messages for this conversation
    loadMessages(doctorId);
}

function getDoctorInfo(doctorId) {
    const doctors = {
        'dr-johnson': {
            name: 'Dr. Sarah Johnson',
            specialty: 'Cardiologist',
            status: 'Online'
        },
        'dr-chen': {
            name: 'Dr. Michael Chen',
            specialty: 'Neurologist',
            status: 'Away'
        },
        'dr-rodriguez': {
            name: 'Dr. Emily Rodriguez',
            specialty: 'Pediatrician',
            status: 'Offline'
        }
    };
    
    return doctors[doctorId] || doctors['dr-johnson'];
}

function updateChatHeader(doctorInfo) {
    const chatHeader = document.querySelector('.chat-header');
    if (!chatHeader) return;
    
    const doctorName = chatHeader.querySelector('h5');
    const doctorSpecialty = chatHeader.querySelector('small');
    
    if (doctorName) doctorName.textContent = doctorInfo.name;
    if (doctorSpecialty) {
        doctorSpecialty.textContent = `${doctorInfo.specialty} • ${doctorInfo.status}`;
    }
}

function loadMessages(doctorId) {
    // Demo messages for different doctors
    const messagesByDoctor = {
        'dr-johnson': [
            {
                type: 'received',
                sender: 'Dr. Sarah Johnson',
                content: 'Hello John! I\'ve received your test results. Everything looks good overall, but I\'d like to discuss a few points with you.',
                time: '2:30 PM',
                isDoctor: true
            },
            {
                type: 'received',
                sender: 'Dr. Sarah Johnson',
                content: 'Your cholesterol levels are slightly elevated. I recommend reducing saturated fat intake, increasing physical activity to 30 minutes daily, and a follow-up in 3 months.',
                time: '2:31 PM',
                isDoctor: true
            },
            {
                type: 'sent',
                sender: 'You',
                content: 'Thank you, Dr. Johnson! I\'ll start implementing these changes right away. Should I schedule the follow-up appointment now?',
                time: '2:45 PM',
                isDoctor: false
            },
            {
                type: 'received',
                sender: 'Dr. Sarah Johnson',
                content: 'Yes, please schedule it for 3 months from now. My assistant will send you the appointment link. Do you have any other questions about the results?',
                time: '2:47 PM',
                isDoctor: true
            }
        ],
        'dr-chen': [
            {
                type: 'received',
                sender: 'Dr. Michael Chen',
                content: 'Hello! How have you been feeling since our last consultation?',
                time: '1 day ago',
                isDoctor: true
            },
            {
                type: 'sent',
                sender: 'You',
                content: 'Much better, thank you! The medication seems to be working well.',
                time: '1 day ago',
                isDoctor: false
            }
        ],
        'dr-rodriguez': [
            {
                type: 'received',
                sender: 'Dr. Emily Rodriguez',
                content: 'Thank you for providing the additional information about your child\'s symptoms.',
                time: '3 days ago',
                isDoctor: true
            }
        ]
    };
    
    const messages = messagesByDoctor[doctorId] || messagesByDoctor['dr-johnson'];
    displayMessages(messages);
}

function displayMessages(messages) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    // Clear existing messages (except typing indicator)
    const typingIndicator = chatMessages.querySelector('.typing-indicator');
    chatMessages.innerHTML = '';
    if (typingIndicator) {
        chatMessages.appendChild(typingIndicator);
    }
    
    messages.forEach(message => {
        const messageElement = createMessageElement(message);
        chatMessages.insertBefore(messageElement, typingIndicator);
    });
    
    scrollToBottom();
}

function createMessageElement(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${message.type} mb-3`;
    
    const alignmentClass = message.type === 'sent' ? 'justify-content-end' : '';
    const iconClass = message.isDoctor ? 'fas fa-user-md text-primary' : 'fas fa-user text-primary';
    const bgClass = message.type === 'sent' ? 'bg-primary text-white' : 'bg-light';
    
    messageDiv.innerHTML = `
        <div class="d-flex align-items-start ${alignmentClass}">
            ${message.type === 'received' ? `<i class="${iconClass} me-2 mt-1"></i>` : ''}
            <div class="message-content ${bgClass} rounded p-3">
                <div class="mb-1">
                    <strong>${message.sender}</strong>
                    <small class="text-muted ms-2">${message.time}</small>
                </div>
                <p class="mb-0">${message.content}</p>
            </div>
            ${message.type === 'sent' ? `<i class="${iconClass} ms-2 mt-1"></i>` : ''}
        </div>
    `;
    
    return messageDiv;
}

function sendMessage(e) {
    e.preventDefault();
    
    const messageInput = document.getElementById('messageInput');
    const messageText = messageInput.value.trim();
    
    if (!messageText) return;
    
    // Create and display user message
    const userMessage = {
        type: 'sent',
        sender: 'You',
        content: messageText,
        time: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        }),
        isDoctor: false
    };
    
    addMessageToChat(userMessage);
    
    // Clear input
    messageInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate doctor response after a delay
    setTimeout(() => {
        hideTypingIndicator();
        
        const responses = [
            "Thank you for your message. I'll review this information and get back to you shortly.",
            "I understand your concern. Let me check your medical history and provide appropriate guidance.",
            "That's great to hear! Please continue with the current treatment plan.",
            "I'd like to schedule a follow-up appointment to discuss this further. When would be convenient for you?",
            "Based on what you've described, I recommend continuing your current medication. Please monitor your symptoms."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const doctorMessage = {
            type: 'received',
            sender: 'Dr. Sarah Johnson',
            content: randomResponse,
            time: new Date().toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            }),
            isDoctor: true
        };
        
        addMessageToChat(doctorMessage);
    }, 2000 + Math.random() * 2000); // Random delay between 2-4 seconds
}

function addMessageToChat(message) {
    const chatMessages = document.getElementById('chatMessages');
    const typingIndicator = chatMessages.querySelector('.typing-indicator');
    const messageElement = createMessageElement(message);
    
    chatMessages.insertBefore(messageElement, typingIndicator);
    scrollToBottom();
}

function showTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.style.display = 'block';
        scrollToBottom();
    }
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.style.display = 'none';
    }
}

function simulateTyping() {
    // Occasionally show typing indicator for demo purposes
    setInterval(() => {
        if (Math.random() < 0.1) { // 10% chance every 10 seconds
            showTypingIndicator();
            setTimeout(hideTypingIndicator, 3000);
        }
    }, 10000);
}

function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Export functions for global access
window.loadConversation = loadConversation;
window.sendMessage = sendMessage;