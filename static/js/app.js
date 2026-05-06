document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const micBtn = document.getElementById('mic-btn');
    const typingIndicator = document.getElementById('typing-indicator');
    const languageSelect = document.getElementById('language-select');
    
    let chatHistory = [];
    
    // Check Speech Recognition support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    
    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        
        recognition.onstart = () => {
            micBtn.classList.add('recording');
            userInput.placeholder = "Listening...";
        };
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            userInput.value = transcript;
            sendMessage();
        };
        
        recognition.onspeechend = () => {
            recognition.stop();
            micBtn.classList.remove('recording');
            userInput.placeholder = "Type a message or use voice...";
        };
        
        recognition.onerror = (event) => {
            console.error(event.error);
            micBtn.classList.remove('recording');
            userInput.placeholder = "Type a message or use voice...";
        };
    } else {
        micBtn.style.display = 'none';
        console.warn("Speech Recognition API not supported in this browser.");
    }
    
    // Set recognition language based on select
    const updateRecognitionLang = () => {
        if(recognition) {
            const langMap = {
                'English': 'en-US',
                'Hindi': 'hi-IN',
                'Marathi': 'mr-IN'
            };
            recognition.lang = langMap[languageSelect.value] || 'en-US';
        }
    };
    languageSelect.addEventListener('change', updateRecognitionLang);
    updateRecognitionLang();
    
    // Mic Button Click
    micBtn.addEventListener('click', () => {
        if (recognition) {
            if (micBtn.classList.contains('recording')) {
                recognition.stop();
            } else {
                recognition.start();
            }
        }
    });
    
    // Text to Speech
    const speakText = (text) => {
        if (!window.speechSynthesis) return;
        
        // Stop any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        
        const langMap = {
            'English': 'en-US',
            'Hindi': 'hi-IN',
            'Marathi': 'mr-IN'
        };
        utterance.lang = langMap[languageSelect.value] || 'en-US';
        
        // Optional: try to find a nice voice
        const voices = window.speechSynthesis.getVoices();
        let targetLang = utterance.lang.split('-')[0]; // e.g. 'en', 'hi'
        let voice = voices.find(v => v.lang.startsWith(targetLang) && v.name.includes('Female')) || 
                      voices.find(v => v.lang.startsWith(targetLang));
        
        // Fallback to Hindi if Marathi voice is not found (both use Devanagari script)
        if (!voice && targetLang === 'mr') {
            voice = voices.find(v => v.lang.startsWith('hi') && v.name.includes('Female')) || 
                    voices.find(v => v.lang.startsWith('hi'));
        }
        
        if (voice) {
            utterance.voice = voice;
        }
        
        window.speechSynthesis.speak(utterance);
    };
    
    // Ensure voices are loaded (Chrome bug workaround)
    if (window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.getVoices();
        };
    }
    
    // Append message to UI
    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message slide-in`;
        
        let iconHtml = '';
        if (sender === 'user') {
            iconHtml = '<div class="avatar"><i class="fa-solid fa-user"></i></div>';
        } else {
            iconHtml = '<div class="avatar"><i class="fa-solid fa-robot"></i></div>';
        }
        
        // Simple markdown parsing for bold text
        const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
        msgDiv.innerHTML = `
            ${iconHtml}
            <div class="message-content">
                <p>${formattedText.replace(/\\n/g, '<br>')}</p>
            </div>
        `;
        
        chatBox.appendChild(msgDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    };
    
    // Send message to Backend
    const sendMessage = async () => {
        const text = userInput.value.trim();
        if (!text) return;
        
        // Add to UI
        appendMessage(text, 'user');
        
        // Update history
        chatHistory.push({ role: 'user', parts: text });
        
        userInput.value = '';
        typingIndicator.classList.remove('hidden');
        chatBox.scrollTop = chatBox.scrollHeight;
        
        try {
            const response = await fetch('/api/chat/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: text,
                    language: languageSelect.value,
                    history: chatHistory
                })
            });
            
            const data = await response.json();
            typingIndicator.classList.add('hidden');
            
            if (response.ok) {
                appendMessage(data.response, 'bot');
                chatHistory.push({ role: 'model', parts: data.response });
                speakText(data.response);
            } else {
                appendMessage("Sorry, I encountered an error: " + data.error, 'bot');
            }
        } catch (error) {
            typingIndicator.classList.add('hidden');
            appendMessage("Network error. Please try again later.", 'bot');
        }
    };
    
    // Event Listeners
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
});
