class GeminiChatBot {
    constructor() {
        this.apiKey = 'AIzaSyCKL8eHPo_zf3w3vkqB5vtypp5hn9oV1dI';
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.chatMessages = document.getElementById('chatMessages');
        this.typingIndicator = document.getElementById('typingIndicator');
        
        this.initializeEventListeners();
        this.setInitialTime();
    }

    initializeEventListeners() {
        // Send button click event
        this.sendButton.addEventListener('click', () => this.sendMessage());
        
        // Enter key press event
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Auto-resize input
        this.messageInput.addEventListener('input', () => {
            this.sendButton.disabled = this.messageInput.value.trim() === '';
        });
        
        // Initial state
        this.sendButton.disabled = true;
    }

    setInitialTime() {
        const initialMessage = document.querySelector('.bot-message .message-time');
        if (initialMessage) {
            initialMessage.textContent = this.getCurrentTime();
        }
    }

    getCurrentTime() {
        return new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    async sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message) return;

        // Add user message to chat
        this.addMessage(message, 'user');
        
        // Clear input and disable send button
        this.messageInput.value = '';
        this.sendButton.disabled = true;
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            // Send request to Gemini API
            const response = await this.callGeminiAPI(message);
            
            // Hide typing indicator
            this.hideTypingIndicator();
            
            // Add bot response to chat
            this.addMessage(response, 'bot');
            
        } catch (error) {
            console.error('Error:', error);
            this.hideTypingIndicator();
            this.addMessage('Maaf, terjadi kesalahan. Silakan coba lagi.', 'bot');
        }
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const currentTime = this.getCurrentTime();
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas ${sender === 'user' ? 'fa-user' : 'fa-robot'}"></i>
            </div>
            <div class="message-content">
                <p>${this.formatMessage(text)}</p>
                <span class="message-time">${currentTime}</span>
            </div>
        `;
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    formatMessage(text) {
        // Basic formatting for better readability
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold text
            .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic text
            .replace(/\n/g, '<br>') // Line breaks
            .replace(/```(.*?)```/gs, '<code>$1</code>') // Code blocks
            .replace(/`(.*?)`/g, '<code>$1</code>'); // Inline code
    }

    async callGeminiAPI(message) {
        const requestBody = {
            contents: [{
                parts: [{
                    text: message
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 1024,
            },
            safetySettings: [
                {
                    category: "HARM_CATEGORY_HARASSMENT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_HATE_SPEECH",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                }
            ]
        };

        const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`API Error: ${errorData.error?.message || 'Unknown error'}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Unexpected API response format');
        }
    }

    showTypingIndicator() {
        this.typingIndicator.style.display = 'flex';
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        this.typingIndicator.style.display = 'none';
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }
}

// Initialize the chatbot when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new GeminiChatBot();
});

// Add some utility functions for better UX
document.addEventListener('DOMContentLoaded', () => {
    // Add visual feedback for button interactions
    const sendButton = document.getElementById('sendButton');
    const messageInput = document.getElementById('messageInput');
    
    // Add loading state to send button
    sendButton.addEventListener('click', function() {
        if (!this.disabled) {
            this.innerHTML = '<i class="fas fa-spinner loading"></i>';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-paper-plane"></i>';
            }, 1000);
        }
    });
    
    // Add focus effect to input
    messageInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    messageInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
    
    // Add welcome animation
    setTimeout(() => {
        const firstMessage = document.querySelector('.bot-message');
        if (firstMessage) {
            firstMessage.style.animation = 'fadeInUp 0.6s ease-out';
        }
    }, 500);
});

// Error handling for network issues
window.addEventListener('offline', () => {
    const chatContainer = document.querySelector('.chat-container');
    const offlineNotification = document.createElement('div');
    offlineNotification.className = 'offline-notification';
    offlineNotification.innerHTML = `
        <p><i class="fas fa-wifi"></i> Koneksi internet terputus</p>
    `;
    offlineNotification.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        background: #ef4444;
        color: white;
        padding: 10px;
        text-align: center;
        font-size: 14px;
        z-index: 1000;
    `;
    chatContainer.prepend(offlineNotification);
});

window.addEventListener('online', () => {
    const offlineNotification = document.querySelector('.offline-notification');
    if (offlineNotification) {
        offlineNotification.remove();
    }
});