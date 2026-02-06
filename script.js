// ===== SECURITY INITIALIZATION =====
// Ensure security.js is loaded first
if (typeof Security === 'undefined') {
    console.error('Security module not loaded. Please include security.js before this script.');
}

// Disable developer tools detection (basic)
setInterval(() => {
    const start = performance.now();
    debugger;
    const end = performance.now();
    if (end - start > 100) {
        console.warn('Developer tools detected');
        Security.logSecurityEvent('DEVTOOLS_DETECTED', 'Developer tools opened');
    }
}, 1000);

// Prevent eval() and Function() usage
window.eval = function() {
    throw new Error('eval() is disabled for security reasons');
};

// ===== CHATBOT FUNCTIONS =====
let chatHistory = [];
let visitorInfo = {
    name: null,
    email: null,
    destination: null,
    phone: null
};

const botResponses = {
    greeting: [
        "Hello! 👋 Welcome to Abroad Education Hub! I'm your study assistant. What brings you here today?",
        "Hi there! 🎓 Looking to study abroad? I'm here to help! What's your main interest?"
    ],
    destinations: "We offer guidance for 5 amazing destinations:\n🇺🇸 USA\n🇬🇧 UK\n🇨🇦 Canada\n🇦🇺 Australia\n🇩🇪 Germany\n\nWhich one interests you?",
    programs: "We offer comprehensive guides on various programs including Engineering, Business, Medicine, IT, and more. What field interests you?",
    requirements: "I'd love to help you with visa and requirement information! First, could I get your name?",
    contact: "To better assist you, could you provide:\n1. Your full name\n2. Email address\n3. Preferred destination\n4. Phone number (optional)\n\nI can also connect you with our team via the Contact page!",
    help: "I can help you with:\n- Study destination information\n- University recommendations\n- Visa process guidance\n- Scholarship information\n- General inquiries\n\nJust ask me anything! 😊"
};

function initializeChatbot() {
    const messagesContainer = document.getElementById('chatbotMessages');
    const greeting = botResponses.greeting[Math.floor(Math.random() * botResponses.greeting.length)];
    
    addBotMessage(greeting);
    
    // Auto-suggest options
    setTimeout(() => {
        addBotMessage("What would you like to know about? Type your question or choose:\n• Destinations\n• Programs\n• Requirements\n• Contact Team");
    }, 1500);
}

function addBotMessage(message) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chatbot-message bot-message';
    // Sanitize message content to prevent XSS
    messageDiv.textContent = message;
    const timeSpan = document.createElement('span');
    timeSpan.className = 'message-time';
    timeSpan.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    messageDiv.appendChild(timeSpan);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addUserMessage(message) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chatbot-message user-message';
    // Sanitize user input
    messageDiv.textContent = Security.sanitizeHTML(message);
    const timeSpan = document.createElement('span');
    timeSpan.className = 'message-time';
    timeSpan.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    messageDiv.appendChild(timeSpan);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function sendChatMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addUserMessage(message);
    input.value = '';
    
    // Store message in history
    chatHistory.push({user: message, timestamp: new Date()});
    
    // Process user input and generate response
    setTimeout(() => {
        generateBotResponse(message.toLowerCase());
    }, 500);
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function generateBotResponse(userMessage) {
    let response = '';
    
    // Check for keywords and provide relevant responses
    if (userMessage.includes('hello') || userMessage.includes('hi') || userMessage.includes('hey')) {
        response = "Hello! 👋 How can I help you with your abroad education journey today?";
    } 
    else if (userMessage.includes('destination') || userMessage.includes('country') || userMessage.includes('where')) {
        response = botResponses.destinations;
    }
    else if (userMessage.includes('usa') || userMessage.includes('united states') || userMessage.includes('america')) {
        visitorInfo.destination = 'USA';
        response = "Great! 🇺🇸 The USA offers Ivy League universities, diverse programs, and world-class education. Popular destinations: New York, California, Boston. Would you like more details?";
    }
    else if (userMessage.includes('uk') || userMessage.includes('united kingdom') || userMessage.includes('england')) {
        visitorInfo.destination = 'UK';
        response = "Excellent! 🇬🇧 The UK has Oxford, Cambridge, and LSE. 1-year Master's degrees are popular. Would you like information about specific universities?";
    }
    else if (userMessage.includes('canada')) {
        visitorInfo.destination = 'Canada';
        response = "Perfect! 🇨🇦 Canada is welcoming to international students with great work opportunities. Toronto, Vancouver, Montreal are top cities. Interested?";
    }
    else if (userMessage.includes('australia')) {
        visitorInfo.destination = 'Australia';
        response = "Wonderful! 🇦🇺 Australia has Go8 universities and excellent work rights post-graduation. PR pathways available! Want to know more?";
    }
    else if (userMessage.includes('germany')) {
        visitorInfo.destination = 'Germany';
        response = "Amazing! 🇩🇪 Germany offers tuition-free education! Engineering and technical programs are world-renowned. Interested in engineering?";
    }
    else if (userMessage.includes('program') || userMessage.includes('course') || userMessage.includes('study')) {
        response = botResponses.programs;
    }
    else if (userMessage.includes('visa') || userMessage.includes('requirement') || userMessage.includes('admission')) {
        response = botResponses.requirements;
    }
    else if (userMessage.includes('scholarship') || userMessage.includes('funding') || userMessage.includes('fee')) {
        response = "Great question! 💰 Many scholarships are available based on merit, nationality, and field of study. Would you like me to connect you with our team for personalized guidance?";
    }
    else if (userMessage.includes('contact') || userMessage.includes('team') || userMessage.includes('help')) {
        response = "I'd be happy to connect you! 📞\n\nPlease provide your details:\n• Name\n• Email\n• Preferred Destination\n• Phone (optional)\n\nOr visit our Contact page directly!";
    }
    else if (userMessage.includes('name') || userMessage.includes('i am') || userMessage.includes("i'm")) {
        const nameMatch = userMessage.match(/(?:i am|i'm|name is|called|my name is)\s+([a-zA-Z]+)/i);
        if (nameMatch) {
            visitorInfo.name = nameMatch[1];
            response = `Nice to meet you, ${visitorInfo.name}! 😊 What's your email address? This helps us send you personalized recommendations.`;
        } else {
            response = "Could you please share your name?";
        }
    }
    else if (userMessage.includes('@')) {
        visitorInfo.email = userMessage;
        response = `Great! ${visitorInfo.name || 'Friend'}, I've saved your email. Which destination interests you most?\n• USA\n• UK\n• Canada\n• Australia\n• Germany`;
    }
    else if (userMessage.includes('yes') || userMessage.includes('sure') || userMessage.includes('ok')) {
        response = "Awesome! 🎉 To get you connected with our specialists, could I get your contact information?\n\nOr you can chat with us on WhatsApp using the green button, or visit our Contact page!";
    }
    else if (userMessage.includes('no') || userMessage.includes('nope')) {
        response = "No problem! Feel free to ask if you have any other questions. How else can I help? 😊";
    }
    else if (userMessage.includes('help') || userMessage.includes('?')) {
        response = botResponses.help;
    }
    else {
        // Default intelligent response
        response = `I understand you're asking about "${userMessage}". I can help with destination info, programs, visa requirements, scholarships, and more!\n\nWould you like to know about any specific destination? 🌍`;
    }
    
    addBotMessage(response);
    showNotification();
}

function minimizeChatbot() {
    const widget = document.getElementById('chatbotWidget');
    const icon = document.getElementById('chatbotIcon');
    
    widget.style.animation = 'chatbotSlideOut 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
    setTimeout(() => {
        widget.style.display = 'none';
        icon.style.display = 'flex';
        icon.style.animation = 'iconSlideIn 0.3s ease-out';
    }, 280);
}

function maximizeChatbot() {
    const widget = document.getElementById('chatbotWidget');
    const icon = document.getElementById('chatbotIcon');
    
    icon.style.animation = 'iconSlideOut 0.3s ease-in';
    setTimeout(() => {
        icon.style.display = 'none';
        widget.style.display = 'flex';
        widget.style.animation = 'chatbotSlideIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        document.getElementById('chatbotInput').focus();
    }, 250);
    
    clearNotification();
}

function clearNotification() {
    const notification = document.getElementById('chatbotNotification');
    if (notification) {
        notification.style.display = 'none';
    }
}

function showNotification() {
    const icon = document.getElementById('chatbotIcon');
    const notification = document.getElementById('chatbotNotification');
    
    // Only show notification if chatbot is minimized
    if (icon && icon.style.display !== 'none' && notification) {
        notification.style.display = 'flex';
    }
}

// Initialize chatbot on page load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize chatbot with a small delay
    setTimeout(initializeChatbot, 1000);
});

// Newsletter Modal Functions
function openNewsletterModal() {
    const modal = document.getElementById('newsletterModal');
    const overlay = document.getElementById('newsletterOverlay');
    if (modal) {
        modal.style.display = 'block';
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeNewsletterModal() {
    const modal = document.getElementById('newsletterModal');
    const overlay = document.getElementById('newsletterOverlay');
    if (modal) {
        modal.style.display = 'none';
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function handleNewsletterSubmit(event) {
    event.preventDefault();
    const name = event.target.querySelector('input[placeholder="Your Name"]').value;
    alert(`Thank you ${name}! You've been subscribed. Check your email for updates.`);
    event.target.reset();
    closeNewsletterModal();
}

// Open newsletter modal after 5 seconds on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        openNewsletterModal();
    }, 5000);
});

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeNewsletterModal();
    }
});

// Interactive World Map Functions
const countryData = {
    usa: {
        name: 'United States',
        flag: '🇺🇸',
        info: '150+ Universities | Ivy League',
        link: 'usa.html'
    },
    uk: {
        name: 'United Kingdom',
        flag: '🇬🇧',
        info: '100+ Universities | Oxford/Cambridge',
        link: 'uk.html'
    },
    canada: {
        name: 'Canada',
        flag: '🇨🇦',
        info: '85+ Universities | Safe & Welcoming',
        link: 'canada.html'
    },
    germany: {
        name: 'Germany',
        flag: '🇩🇪',
        info: '80+ Universities | Free Tuition',
        link: 'germany.html'
    },
    australia: {
        name: 'Australia',
        flag: '🇦🇺',
        info: '40+ Universities | Research Hub',
        link: 'australia.html'
    }
};

function initializeInteractiveMap() {
    const countryRegions = document.querySelectorAll('.country-region');
    const popup = document.getElementById('countryPopup');
    const popupFlag = document.getElementById('popupFlag');
    const popupTitle = document.getElementById('popupTitle');
    const popupInfo = document.getElementById('popupInfo');
    const mapContainer = document.querySelector('.interactive-map-container');
    
    if (!countryRegions.length) return;
    
    countryRegions.forEach(region => {
        region.addEventListener('mouseenter', (e) => {
            const country = region.getAttribute('data-country');
            const data = countryData[country];
            
            if (data) {
                // Update popup content
                popupFlag.textContent = data.flag;
                popupTitle.textContent = data.name;
                popupInfo.textContent = data.info;
                
                // Position popup near the country region
                const rect = region.getBoundingClientRect();
                const containerRect = mapContainer.getBoundingClientRect();
                
                popup.style.display = 'block';
                popup.style.left = (rect.left - containerRect.left + rect.width / 2) + 'px';
                popup.style.top = (rect.top - containerRect.top - 80) + 'px';
                popup.style.transform = 'translateX(-50%)';
            }
        });
        
        region.addEventListener('mouseleave', () => {
            popup.style.display = 'none';
        });
        
        region.addEventListener('click', () => {
            const country = region.getAttribute('data-country');
            const data = countryData[country];
            
            if (data) {
                window.location.href = data.link;
            }
        });
    });
    
    // Hide popup on mouse leave from container
    mapContainer.addEventListener('mouseleave', () => {
        popup.style.display = 'none';
    });
}

// Initialize map when DOM is ready
document.addEventListener('DOMContentLoaded', initializeInteractiveMap);

// Job Filtering Functions
function filterJobs() {
    const searchInput = document.getElementById('searchInput');
    const countryFilter = document.getElementById('countryFilter');
    const typeFilter = document.getElementById('typeFilter');
    const jobCards = document.querySelectorAll('.job-card');
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const selectedCountry = countryFilter ? countryFilter.value : '';
    const selectedType = typeFilter ? typeFilter.value : '';
    
    jobCards.forEach(card => {
        const jobText = card.textContent.toLowerCase();
        const jobCountry = card.getAttribute('data-country');
        const jobType = card.getAttribute('data-type');
        
        let matches = true;
        
        if (searchTerm && !jobText.includes(searchTerm)) {
            matches = false;
        }
        
        if (selectedCountry && jobCountry !== selectedCountry) {
            matches = false;
        }
        
        if (selectedType && jobType !== selectedType) {
            matches = false;
        }
        
        card.style.display = matches ? 'block' : 'none';
    });
}

// Blog Filtering Functions
function filterBlogs() {
    const searchInput = document.getElementById('blogSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const blogCards = document.querySelectorAll('.blog-card');
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const selectedCategory = categoryFilter ? categoryFilter.value : '';
    
    blogCards.forEach(card => {
        const blogText = card.textContent.toLowerCase();
        const blogCategory = card.getAttribute('data-category');
        
        let matches = true;
        
        if (searchTerm && !blogText.includes(searchTerm)) {
            matches = false;
        }
        
        if (selectedCategory && blogCategory !== selectedCategory) {
            matches = false;
        }
        
        card.style.display = matches ? 'block' : 'none';
    });
}

// Newsletter Subscription Handler
function handleSubscribe(event) {
    event.preventDefault();
    const emailInput = event.target.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    if (email) {
        alert('🎉 Thank you for subscribing! Check your email for updates.');
        emailInput.value = '';
        event.target.reset();
    }
}

// Blog Post Submission Handler (Admin Only)
function submitBlogPost(event) {
    event.preventDefault();
    
    const title = document.getElementById('postTitle').value;
    const author = document.getElementById('postAuthor').value;
    const category = document.getElementById('postCategory').value;
    const tags = document.getElementById('postTags').value;
    const content = document.getElementById('postContent').value;
    const date = document.getElementById('postDate').value;
    
    // Validation
    if (!title || !author || !category || !content || !date || !tags) {
        alert('⚠️ Please fill in all required fields.');
        return;
    }
    
    if (content.length < 100) {
        alert('⚠️ Post content must be at least 100 characters long.');
        return;
    }
    
    // In a real application, this would send to a backend server
    // For now, we'll show a success message and reset the form
    console.log('Blog Post Submitted:', {
        title,
        author,
        category,
        tags,
        content,
        date,
        submittedAt: new Date().toISOString()
    });
    
    alert(`✅ Blog post "${title}" has been successfully submitted for moderation!\n\nEditor: ${author}\nCategory: ${category}\nPublish Date: ${date}\n\nYour post will be reviewed and published shortly.`);
    
    // Reset form
    event.target.reset();
    
    // Clear individual inputs to ensure full reset
    document.getElementById('postTitle').value = '';
    document.getElementById('postAuthor').value = '';
    document.getElementById('postCategory').value = '';
    document.getElementById('postTags').value = '';
    document.getElementById('postContent').value = '';
    document.getElementById('postDate').value = '';
}

// Contact Form Submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    }
});

// ===== ADVANCED UNIVERSITY FILTERS =====
let currentFilters = {
    country: 'all',
    type: 'all',
    course: '',
    year: 'all'
};

// Helper function to flatten the universities database
function getFlatUniversitiesList() {
    const flatList = [];
    if (!universitiesDatabase) return flatList;
    
    for (const [countryCode, universities] of Object.entries(universitiesDatabase)) {
        universities.forEach(uni => {
            flatList.push({
                ...uni,
                country_code: countryCode,
                state_province: uni.state || uni.county || uni.city || 'N/A',
                country: getCountryName(countryCode) || countryCode
            });
        });
    }
    return flatList;
}

// Mapping of country codes to country names
const countryCodeMap = {
    'US': 'United States',
    'GB': 'United Kingdom',
    'CA': 'Canada',
    'AU': 'Australia',
    'DE': 'Germany',
    'IN': 'India',
    'CN': 'China',
    'JP': 'Japan',
    'KR': 'South Korea',
    'FR': 'France',
    'ES': 'Spain',
    'NL': 'Netherlands',
    'BR': 'Brazil',
    'MX': 'Mexico',
    'AR': 'Argentina',
    'RU': 'Russia',
    'IT': 'Italy',
    'SE': 'Sweden',
    'NO': 'Norway',
    'AT': 'Austria',
    'CH': 'Switzerland',
    'PT': 'Portugal',
    'GR': 'Greece',
    'TR': 'Turkey',
    'ZA': 'South Africa',
    'TH': 'Thailand',
    'PH': 'Philippines',
    'ID': 'Indonesia',
    'VN': 'Vietnam',
    'MY': 'Malaysia',
    'PK': 'Pakistan',
    'BD': 'Bangladesh',
    'NG': 'Nigeria',
    'KE': 'Kenya',
    'EG': 'Egypt',
    'MA': 'Morocco',
    'PL': 'Poland',
    'CZ': 'Czech Republic',
    'HU': 'Hungary',
    'UA': 'Ukraine',
    'RO': 'Romania',
    'IL': 'Israel'
};

function getCountryName(code) {
    return countryCodeMap[code] || code;
}

function filterSearchByCountry(countryCode) {
    // Update filter state
    currentFilters.country = countryCode;
    
    // Update button states - select all buttons in search-filters div
    const filterButtons = document.querySelectorAll('.search-filters .filter-btn-modern, .search-filters [onclick*="filterSearchByCountry"]');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
    });
    
    // Get the clicked button and update it
    const clickedBtn = event.currentTarget || event.target;
    let buttonElement = clickedBtn;
    
    // If a child element was clicked, get the button parent
    while (buttonElement && buttonElement.tagName !== 'BUTTON') {
        buttonElement = buttonElement.parentElement;
    }
    
    if (buttonElement) {
        buttonElement.classList.add('active');
        buttonElement.setAttribute('aria-pressed', 'true');
    }
    
    // Apply all active filters
    applyAllFilters();
}

function filterByType(type) {
    currentFilters.type = type;
    
    // Update button states
    const clickedBtn = event.currentTarget || event.target;
    let buttonElement = clickedBtn;
    
    // If a child element was clicked, get the button parent
    while (buttonElement && buttonElement.tagName !== 'BUTTON') {
        buttonElement = buttonElement.parentElement;
    }
    
    // Find the parent filter group and update all buttons in it
    const filterGroup = buttonElement.closest('.filter-group');
    if (filterGroup) {
        filterGroup.querySelectorAll('.filter-chip').forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        buttonElement.classList.add('active');
        buttonElement.setAttribute('aria-pressed', 'true');
    }
    
    // Apply all active filters
    applyAllFilters();
}

function filterByCourse(course) {
    currentFilters.course = course;
    applyAllFilters();
}

function filterByYear(year) {
    currentFilters.year = year;
    
    // Update button states
    const clickedBtn = event.currentTarget || event.target;
    let buttonElement = clickedBtn;
    
    // If a child element was clicked, get the button parent
    while (buttonElement && buttonElement.tagName !== 'BUTTON') {
        buttonElement = buttonElement.parentElement;
    }
    
    // Find the parent filter group and update all buttons in it
    const filterGroup = buttonElement.closest('.filter-group');
    if (filterGroup) {
        filterGroup.querySelectorAll('.filter-chip').forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        buttonElement.classList.add('active');
        buttonElement.setAttribute('aria-pressed', 'true');
    }
    
    // Apply all active filters
    applyAllFilters();
}

function applyAllFilters() {
    const resultsContainer = document.getElementById('resultsContainer');
    const searchResults = document.getElementById('searchResults');
    
    if (!resultsContainer) return;
    
    // Get flat list of universities
    const allUniversities = getFlatUniversitiesList();
    
    // Filter universities based on current filter settings
    let filtered = allUniversities.filter(uni => {
        // Country filter
        if (currentFilters.country !== 'all' && uni.country_code !== currentFilters.country) {
            return false;
        }
        
        // Type filter
        if (currentFilters.type !== 'all' && uni.type !== currentFilters.type) {
            return false;
        }
        
        // Course filter
        if (currentFilters.course && (!uni.courses || !uni.courses.some(c => c.toLowerCase().includes(currentFilters.course.toLowerCase())))) {
            return false;
        }
        
        // Year filter
        if (currentFilters.year !== 'all' && uni.founded) {
            const year = parseInt(uni.founded);
            if (currentFilters.year === 'modern' && year < 2000) return false;
            if (currentFilters.year === 'recent' && year < 1950) return false;
            if (currentFilters.year === 'historic' && year >= 1950) return false;
        }
        
        return true;
    });
    
    // Display filtered results
    displayFilteredUniversities(filtered);
    
    // Show search results container
    if (filtered.length > 0 && searchResults) {
        searchResults.style.display = 'block';
    }
}

function displayFilteredUniversities(universities) {
    const resultsContainer = document.getElementById('resultsContainer');
    if (!resultsContainer) return;
    
    resultsContainer.innerHTML = '';
    
    if (universities.length === 0) {
        resultsContainer.innerHTML = '<div class="no-results-message">No universities found matching your filters. Try adjusting your search criteria.</div>';
        return;
    }
    
    const gridContainer = document.createElement('div');
    gridContainer.className = 'filtered-universities-grid';
    
    universities.forEach(uni => {
        const card = createUniversityCard(uni);
        gridContainer.appendChild(card);
    });
    
    resultsContainer.appendChild(gridContainer);
    
    // Update results counter
    const counter = document.getElementById('resultsCount');
    if (counter) {
        counter.textContent = `Showing ${universities.length} ${universities.length === 1 ? 'university' : 'universities'}`;
    }
}

function createUniversityCard(uni) {
    const card = document.createElement('div');
    card.className = 'university-card';
    
    const coursesHtml = uni.courses && uni.courses.length > 0 
        ? `<p class="detail-item"><strong>📚 Programs:</strong> ${uni.courses.slice(0, 3).join(', ')}${uni.courses.length > 3 ? '...' : ''}</p>`
        : '';
    
    const websiteHtml = uni.website 
        ? `<p class="detail-item"><strong>🔗 Website:</strong> <a href="${uni.website}" target="_blank" rel="noopener">Visit University</a></p>`
        : '';
    
    const foundedHtml = uni.founded
        ? `<p class="detail-item"><strong>📅 Founded:</strong> ${uni.founded}</p>`
        : '';
    
    card.innerHTML = `
        <div class="university-header">
            <h3 class="university-name">${uni.name}</h3>
            <span class="university-type ${uni.type === 'Public' ? 'public' : 'private'}">
                ${uni.type === 'Public' ? '🏫' : '💼'} ${uni.type}
            </span>
        </div>
        <div class="university-details">
            <p class="detail-item"><strong>📍 Location:</strong> ${uni.state_province}, ${uni.country}</p>
            <p class="detail-item"><strong>🌐 Domain:</strong> <a href="https://${uni.domain}" target="_blank" rel="noopener">${uni.domain}</a></p>
            ${websiteHtml}
            ${foundedHtml}
            ${coursesHtml}
        </div>
    `;
    return card;
}
