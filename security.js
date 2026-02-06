/**
 * SECURITY.JS - Security and Input Validation Module
 * Provides secure coding practices and input sanitization
 * =====================================================
 */

// =====================================================
// 1. INPUT VALIDATION AND SANITIZATION
// =====================================================

/**
 * Sanitize HTML string to prevent XSS attacks
 * @param {string} str - String to sanitize
 * @returns {string} - Sanitized string
 */
function sanitizeHTML(str) {
    if (typeof str !== 'string') return '';
    
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
}

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid phone
 */
function isValidPhone(phone) {
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} - True if valid URL
 */
function isValidURL(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/**
 * Validate username (alphanumeric, underscore, hyphen)
 * @param {string} username - Username to validate
 * @returns {boolean} - True if valid username
 */
function isValidUsername(username) {
    const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
    return usernameRegex.test(username);
}

/**
 * Sanitize filename to prevent path traversal
 * @param {string} filename - Filename to sanitize
 * @returns {string} - Sanitized filename
 */
function sanitizeFilename(filename) {
    return filename.replace(/[^a-zA-Z0-9._-]/g, '');
}

/**
 * Remove dangerous tags and attributes
 * @param {string} html - HTML string to clean
 * @returns {string} - Cleaned HTML
 */
function cleanHTML(html) {
    const dangerousTags = ['script', 'iframe', 'object', 'embed', 'link', 'style'];
    const dangerousAttrs = ['onerror', 'onclick', 'onload', 'onmouseover', 'onmouseout', 'onkeydown', 'onkeyup'];
    
    let cleaned = html;
    
    // Remove dangerous tags
    dangerousTags.forEach(tag => {
        const regex = new RegExp(`<${tag}[^>]*>.*?</${tag}>`, 'gi');
        cleaned = cleaned.replace(regex, '');
    });
    
    // Remove dangerous attributes
    dangerousAttrs.forEach(attr => {
        const regex = new RegExp(`${attr}\\s*=\\s*["\'][^"\']*["\']`, 'gi');
        cleaned = cleaned.replace(regex, '');
    });
    
    return cleaned;
}

/**
 * Escape special characters for safe SQL (basic, client-side only)
 * @param {string} str - String to escape
 * @returns {string} - Escaped string
 */
function escapeSQLString(str) {
    return str.replace(/'/g, "''").replace(/"/g, '""');
}

// =====================================================
// 2. FORM SECURITY
// =====================================================

/**
 * Validate form input before submission
 * @param {string} fieldName - Name of field
 * @param {string} fieldValue - Value to validate
 * @param {string} fieldType - Type of field (email, phone, text, url)
 * @returns {object} - {valid: boolean, error: string}
 */
function validateFormField(fieldName, fieldValue, fieldType) {
    fieldValue = (fieldValue || '').trim();
    
    // Check if required
    if (!fieldValue) {
        return { valid: false, error: `${fieldName} is required` };
    }
    
    // Check length
    if (fieldValue.length > 1000) {
        return { valid: false, error: `${fieldName} is too long (max 1000 characters)` };
    }
    
    // Type-specific validation
    switch(fieldType) {
        case 'email':
            if (!isValidEmail(fieldValue)) {
                return { valid: false, error: 'Invalid email format' };
            }
            break;
            
        case 'phone':
            if (!isValidPhone(fieldValue)) {
                return { valid: false, error: 'Invalid phone format' };
            }
            break;
            
        case 'url':
            if (!isValidURL(fieldValue)) {
                return { valid: false, error: 'Invalid URL format' };
            }
            break;
            
        case 'username':
            if (!isValidUsername(fieldValue)) {
                return { valid: false, error: 'Username must be 3-20 characters (alphanumeric, _, -)' };
            }
            break;
            
        case 'password':
            if (fieldValue.length < 8) {
                return { valid: false, error: 'Password must be at least 8 characters' };
            }
            if (!/[a-z]/.test(fieldValue) || !/[A-Z]/.test(fieldValue) || !/[0-9]/.test(fieldValue)) {
                return { valid: false, error: 'Password must contain uppercase, lowercase, and numbers' };
            }
            break;
            
        default:
            // Basic text validation
            if (/[<>]/g.test(fieldValue)) {
                return { valid: false, error: 'Field contains invalid characters' };
            }
    }
    
    return { valid: true, error: null };
}

/**
 * Validate entire form
 * @param {HTMLFormElement} form - Form element to validate
 * @returns {object} - {valid: boolean, errors: {fieldName: error}}
 */
function validateForm(form) {
    const errors = {};
    let isValid = true;
    
    const formData = new FormData(form);
    
    for (let [name, value] of formData.entries()) {
        const field = form.elements[name];
        const fieldType = field.getAttribute('data-type') || 'text';
        
        const result = validateFormField(name, value, fieldType);
        if (!result.valid) {
            errors[name] = result.error;
            isValid = false;
            
            // Add error class to field
            field.classList.add('form-error');
            
            // Show error message
            const errorElement = document.getElementById(`${name}-error`);
            if (errorElement) {
                errorElement.textContent = result.error;
                errorElement.style.display = 'block';
            }
        } else {
            field.classList.remove('form-error');
            const errorElement = document.getElementById(`${name}-error`);
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        }
    }
    
    return { valid: isValid, errors };
}

// =====================================================
// 3. CSRF PROTECTION
// =====================================================

/**
 * Generate CSRF token
 * @returns {string} - Generated token
 */
function generateCSRFToken() {
    const token = Math.random().toString(36).substr(2) + Date.now().toString(36);
    sessionStorage.setItem('csrf_token', token);
    return token;
}

/**
 * Get CSRF token from storage
 * @returns {string} - CSRF token
 */
function getCSRFToken() {
    let token = sessionStorage.getItem('csrf_token');
    if (!token) {
        token = generateCSRFToken();
    }
    return token;
}

/**
 * Add CSRF token to form
 * @param {HTMLFormElement} form - Form element
 */
function addCSRFTokenToForm(form) {
    const token = getCSRFToken();
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'csrf_token';
    input.value = token;
    form.appendChild(input);
}

// =====================================================
// 4. RATE LIMITING (CLIENT-SIDE)
// =====================================================

const rateLimits = {};

/**
 * Check if action is rate limited
 * @param {string} action - Action identifier
 * @param {number} maxAttempts - Max attempts allowed
 * @param {number} timeWindowMs - Time window in milliseconds
 * @returns {boolean} - True if rate limited
 */
function isRateLimited(action, maxAttempts = 5, timeWindowMs = 60000) {
    const now = Date.now();
    
    if (!rateLimits[action]) {
        rateLimits[action] = [];
    }
    
    // Remove old attempts outside time window
    rateLimits[action] = rateLimits[action].filter(timestamp => now - timestamp < timeWindowMs);
    
    // Check if exceeded limit
    if (rateLimits[action].length >= maxAttempts) {
        return true;
    }
    
    // Add current attempt
    rateLimits[action].push(now);
    return false;
}

/**
 * Reset rate limit for action
 * @param {string} action - Action identifier
 */
function resetRateLimit(action) {
    delete rateLimits[action];
}

// =====================================================
// 5. CONTENT SECURITY
// =====================================================

/**
 * Check if content is safe (no XSS patterns)
 * @param {string} content - Content to check
 * @returns {boolean} - True if safe
 */
function isContentSafe(content) {
    const xssPatterns = [
        /<script[^>]*>.*?<\/script>/gi,
        /javascript:/gi,
        /on\w+\s*=/gi,
        /<iframe/gi,
        /<object/gi,
        /<embed/gi
    ];
    
    return !xssPatterns.some(pattern => pattern.test(content));
}

/**
 * Safely insert HTML content
 * @param {HTMLElement} element - Target element
 * @param {string} html - HTML content to insert
 */
function safeSetHTML(element, html) {
    if (!isContentSafe(html)) {
        console.warn('Unsafe content detected and blocked');
        return;
    }
    element.innerHTML = html;
}

/**
 * Safely set text content
 * @param {HTMLElement} element - Target element
 * @param {string} text - Text content
 */
function safeSetText(element, text) {
    element.textContent = sanitizeHTML(text);
}

// =====================================================
// 6. LOCAL STORAGE SECURITY
// =====================================================

/**
 * Safely store data in localStorage
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @param {boolean} encrypted - Whether to encrypt (basic obfuscation)
 */
function secureSetLocalStorage(key, value, encrypted = false) {
    try {
        let data = JSON.stringify(value);
        if (encrypted) {
            data = btoa(data); // Basic encoding (not true encryption)
        }
        localStorage.setItem(key, data);
    } catch (e) {
        console.error('Failed to set localStorage:', e);
    }
}

/**
 * Safely retrieve data from localStorage
 * @param {string} key - Storage key
 * @param {boolean} encrypted - Whether data is encrypted
 * @returns {*} - Retrieved value or null
 */
function secureGetLocalStorage(key, encrypted = false) {
    try {
        let data = localStorage.getItem(key);
        if (!data) return null;
        
        if (encrypted) {
            data = atob(data); // Basic decoding
        }
        return JSON.parse(data);
    } catch (e) {
        console.error('Failed to get localStorage:', e);
        return null;
    }
}

/**
 * Safely clear localStorage
 * @param {string} key - Specific key to clear, or null for all
 */
function secureClearLocalStorage(key = null) {
    try {
        if (key) {
            localStorage.removeItem(key);
        } else {
            localStorage.clear();
        }
    } catch (e) {
        console.error('Failed to clear localStorage:', e);
    }
}

// =====================================================
// 7. LOGGING AND MONITORING
// =====================================================

/**
 * Log security events
 * @param {string} eventType - Type of event
 * @param {string} message - Event message
 * @param {object} details - Additional details
 */
function logSecurityEvent(eventType, message, details = {}) {
    const event = {
        timestamp: new Date().toISOString(),
        type: eventType,
        message: message,
        userAgent: navigator.userAgent,
        url: window.location.href,
        details: details
    };
    
    // Log to console in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.warn('[SECURITY]', event);
    }
    
    // Send to backend in production (if configured)
    // fetch('/api/security-log', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(event)
    // });
}

// =====================================================
// 8. ANTI-AUTOMATION (BOT PROTECTION)
// =====================================================

/**
 * Detect suspicious bot behavior
 * @returns {boolean} - True if bot-like behavior detected
 */
function detectBotBehavior() {
    // Check for headless browser indicators
    if (navigator.webdriver) return true;
    if (!navigator.plugins || navigator.plugins.length === 0) return true;
    
    // Check for browser capabilities
    if (!window.chrome && !navigator.brave) {
        if (!navigator.userAgent.includes('Firefox')) {
            // Could be bot
            return true;
        }
    }
    
    return false;
}

/**
 * Check for rapid interactions (bot pattern)
 * @returns {boolean} - True if suspicious pattern detected
 */
function detectRapidInteractions() {
    const clickKey = 'last_interaction';
    const now = Date.now();
    const lastInteraction = parseInt(sessionStorage.getItem(clickKey) || '0');
    
    sessionStorage.setItem(clickKey, now.toString());
    
    // If multiple interactions within 100ms, likely automated
    if (lastInteraction && now - lastInteraction < 100) {
        return true;
    }
    
    return false;
}

// =====================================================
// 9. INITIALIZATION
// =====================================================

/**
 * Initialize security measures
 */
function initializeSecurity() {
    // Disable right-click context menu for sensitive elements
    document.querySelectorAll('[data-protected="true"]').forEach(element => {
        element.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });
    });
    
    // Initialize CSRF token
    generateCSRFToken();
    
    // Check for bot behavior on page load
    if (detectBotBehavior()) {
        logSecurityEvent('BOT_DETECTION', 'Possible bot behavior detected');
    }
    
    // Add security headers to AJAX requests
    setupSecureAjax();
    
    // Initialize form validation
    setupFormValidation();
}

/**
 * Setup secure AJAX requests
 */
function setupSecureAjax() {
    // Intercept fetch requests
    const originalFetch = window.fetch;
    window.fetch = function(...args) {
        if (args[0] && typeof args[0] === 'string') {
            // Only add CSRF token to non-GET requests
            if (!args[1] || args[1].method !== 'GET') {
                args[1] = args[1] || {};
                args[1].headers = args[1].headers || {};
                args[1].headers['X-CSRF-Token'] = getCSRFToken();
            }
        }
        return originalFetch.apply(this, args);
    };
}

/**
 * Setup form validation listeners
 */
function setupFormValidation() {
    document.querySelectorAll('form[data-validate="true"]').forEach(form => {
        // Add CSRF token
        addCSRFTokenToForm(form);
        
        // Prevent double submission
        form.addEventListener('submit', (e) => {
            if (form.classList.contains('submitting')) {
                e.preventDefault();
                return false;
            }
            
            // Validate form
            const validation = validateForm(form);
            if (!validation.valid) {
                e.preventDefault();
                logSecurityEvent('FORM_VALIDATION_FAILED', 'Form validation failed', validation.errors);
                return false;
            }
            
            // Mark as submitting
            form.classList.add('submitting');
            form.querySelector('button[type="submit"]').disabled = true;
        });
    });
}

// Initialize security when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSecurity);
} else {
    initializeSecurity();
}

// Export functions for use in other scripts
window.Security = {
    sanitizeHTML,
    isValidEmail,
    isValidPhone,
    isValidURL,
    isValidUsername,
    sanitizeFilename,
    cleanHTML,
    validateFormField,
    validateForm,
    getCSRFToken,
    addCSRFTokenToForm,
    isRateLimited,
    isContentSafe,
    safeSetHTML,
    safeSetText,
    secureSetLocalStorage,
    secureGetLocalStorage,
    secureClearLocalStorage,
    logSecurityEvent
};
