let electionData = null;

async function fetchData() {
    try {
        const response = await fetch('/api/data');
        electionData = await response.json();
        renderContent();
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function renderContent() {
    if (!electionData) return;

    // Render Process Section
    const processContainer = document.getElementById('process-container');
    processContainer.innerHTML = electionData.phases.map(phase => `
        <div class="process-card">
            <h2>${phase.title}</h2>
            <p>${phase.description}</p>
            <ul>
                ${phase.steps.map(step => `<li>${step}</li>`).join('')}
            </ul>
        </div>
    `).join('');

    // Render Timeline Section
    const timelineContainer = document.getElementById('timeline-container');
    timelineContainer.innerHTML = electionData.phases.map(phase => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <h3>${phase.title}</h3>
                <p>${phase.description}</p>
            </div>
        </div>
    `).join('');

    // Render FAQ Section
    renderFAQs(electionData.faqs);
}

function renderFAQs(faqs) {
    const faqContainer = document.getElementById('faq-container');
    faqContainer.innerHTML = faqs.map(faq => `
        <div class="faq-item">
            <h3>${faq.question}</h3>
            <p>${faq.answer}</p>
        </div>
    `).join('');
}

// Navigation Logic
function navigateTo(sectionId) {
    // Update Sidebar
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === sectionId) {
            item.classList.add('active');
        }
    });

    // Update Sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.remove('active-section');
        section.classList.add('hidden-section');
    });

    const activeSection = document.getElementById(`${sectionId}-section`);
    activeSection.classList.remove('hidden-section');
    activeSection.classList.add('active-section');

    // Update Title
    const titles = {
        'home': 'Welcome Back, Citizen',
        'process': 'Election Journey Phases',
        'timeline': 'Interactive Timeline',
        'ask': 'Assistant Q&A'
    };
    document.getElementById('section-title').innerText = titles[sectionId];
}

// Event Listeners
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.section));
});

// Chat Logic
const chatInput = document.getElementById('chat-input');
const sendButton = document.getElementById('send-button');
const chatHistory = document.getElementById('chat-history');

async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Append User Message
    appendMessage('user', message);
    chatInput.value = '';

    // Append Loading State
    const loadingId = 'loading-' + Date.now();
    appendMessage('bot', '...', loadingId);

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message })
        });
        const data = await response.json();
        
        // Remove loading and append response
        document.getElementById(loadingId).remove();
        if (data.response) {
            appendMessage('bot', data.response);
        } else {
            appendMessage('bot', 'Error: ' + (data.error || 'Something went wrong'));
        }
    } catch (error) {
        document.getElementById(loadingId).remove();
        appendMessage('bot', 'Error: Could not connect to AI assistant.');
    }
}

function appendMessage(sender, text, id = null) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${sender}-message`;
    if (id) msgDiv.id = id;
    msgDiv.innerText = text;
    chatHistory.appendChild(msgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Event Listeners
sendButton.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Initialize
window.onload = fetchData;
