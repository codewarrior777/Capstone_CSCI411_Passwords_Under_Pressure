// =======================
// 🔐 PASSWORD UNDER PRESSURE - SECURITY SYSTEM
// =======================

// Security configuration
const SECURITY_CONFIG = {
    enableDebugProtection: true,
    enableTamperProtection: true,
    enableIntrusionDetection: true,
    maxPasswordLength: 100
};

// Main security system
const securitySystem = {
    intrusionAttempts: 0,
    lastIntrusionTime: 0,
    
    triggerIntrusionAlert: function(reason) {
        this.intrusionAttempts++;
        this.lastIntrusionTime = Date.now();
        
        console.warn(`🚨 INTRUSION DETECTED: ${reason}`);
        this.showVisualAlert(reason);
    },
    
    showVisualAlert: function(reason) {
        const alert = document.createElement('div');
        alert.className = 'ids-alert';
        alert.innerHTML = `
            🚨 SECURITY ALERT<br>
            <small>${reason}</small>
        `;
        document.body.appendChild(alert);
        
        setTimeout(() => alert.remove(), 5000);
    }
};

// Password strength analyzer
function analyzePasswordStrength(password) {
    if (!password) return { strength: 0, crackTime: 'instant', recommendations: [] };
    
    let score = 0;
    const recommendations = [];
    
    // Length check
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 2;
    
    // Character variety
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^a-zA-Z0-9]/.test(password)) score += 2;
    
    // Entropy and patterns
    if (!/(.)\1{2,}/.test(password)) score += 1; // No repeated chars
    if (!/(123|abc|password|admin)/i.test(password)) score += 2; // No common patterns
    
    // Crack time estimation
    let crackTime;
    if (score <= 3) crackTime = 'instant';
    else if (score <= 5) crackTime = 'minutes';
    else if (score <= 7) crackTime = 'days';
    else if (score <= 9) crackTime = 'years';
    else crackTime = 'centuries';
    
    // Get current language safely
    const currentLang = window.currentLanguage || 'en';
    const t = translations[currentLang];
    
    // Recommendations
    if (password.length < 8) recommendations.push(t.minLength);
    if (!/[A-Z]/.test(password)) recommendations.push(t.useUppercase);
    if (!/[0-9]/.test(password)) recommendations.push(t.useNumbers);
    if (!/[^a-zA-Z0-9]/.test(password)) recommendations.push(t.useSpecialChars);
    if (/(123|abc)/i.test(password)) recommendations.push('Avoid sequential patterns');
    
    return {
        strength: Math.min(score, 10),
        crackTime: crackTime,
        recommendations: recommendations
    };
}

// Password generator
function generatePassword(length = 12, options = {}) {
    const {
        uppercase = true,
        lowercase = true,
        numbers = true,
        symbols = true
    } = options;
    
    const chars = {
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        numbers: '0123456789',
        symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    };
    
    let characterPool = '';
    if (lowercase) characterPool += chars.lowercase;
    if (uppercase) characterPool += chars.uppercase;
    if (numbers) characterPool += chars.numbers;
    if (symbols) characterPool += chars.symbols;
    
    if (!characterPool) return '';
    
    let password = '';
    const poolLength = characterPool.length;
    
    // Ensure at least one character from each selected set
    if (uppercase) password += chars.uppercase[Math.floor(Math.random() * chars.uppercase.length)];
    if (lowercase) password += chars.lowercase[Math.floor(Math.random() * chars.lowercase.length)];
    if (numbers) password += chars.numbers[Math.floor(Math.random() * chars.numbers.length)];
    if (symbols) password += chars.symbols[Math.floor(Math.random() * chars.symbols.length)];
    
    // Fill the rest randomly
    while (password.length < length) {
        password += characterPool[Math.floor(Math.random() * poolLength)];
    }
    
    // Shuffle the password
    password = password.split('').sort(() => Math.random() - 0.5).join('');
    
    return password;
}

// =======================
// 🎄 CHRISTMAS EGGS SYSTEM - CORREGIDO Y FUNCIONAL
// =======================

// CHRISTMAS EGGS - Detect weak and Christmas passwords
function checkChristmasEggs(password) {
    if (!password || password.length === 0) return false;
    
    console.log('🔍 Checking Christmas eggs for:', password);
    
    const christmasEggs = {
        'santa': 'santaMessage',
        'christmas': 'christmasMessage', 
        'navidad': 'christmasMessage',
        'natale': 'christmasMessage',
        '123456': 'commonMessage',
        'password': 'weakMessage',
        'admin': 'adminMessage',
        'letmein': 'letmeinMessage',
        '2024': 'futureMessage',
        '2025': 'futureMessage',
        'present': 'presentMessage',
        'reindeer': 'reindeerMessage',
        'snowman': 'snowmanMessage',
        'winter': 'winterMessage',
        'newyear': 'newyearMessage'
    };
    
    const lowerPassword = password.toLowerCase().trim();
    
    for (const [key, messageKey] of Object.entries(christmasEggs)) {
        if (lowerPassword === key) {
            console.log('🎄 Christmas egg triggered:', key, '->', messageKey);
            
            // Usa el sistema de traducciones
            const currentLang = window.currentLanguage || 'en';
            if (translations[currentLang] && translations[currentLang][messageKey]) {
                const message = translations[currentLang][messageKey];
                showChristmasNotification(message);
                triggerChristmasEffects();
                return true;
            }
        }
    }
    return false;
}

function showChristmasNotification(message) {
    console.log('🎅 Showing Christmas notification:', message);
    
    // Remove any existing notification
    const existingNotification = document.querySelector('.christmas-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'christmas-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #d50000, #388e3c);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        border: 2px solid #ffd700;
        font-family: 'Courier New', monospace;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
        animation: snowFall 0.5s ease-in-out;
        max-width: 300px;
        text-align: center;
        backdrop-filter: blur(10px);
    `;
    
    notification.innerHTML = `🎄 ${message} 🎄`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 4000);
}

function triggerChristmasEffects() {
    console.log('❄️ Triggering Christmas effects');
    createSnowEffect();
    document.body.style.animation = 'christmasShake 0.5s';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);
}

function createSnowEffect() {
    const snowContainer = document.createElement('div');
    snowContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    
    document.body.appendChild(snowContainer);
    
    for (let i = 0; i < 15; i++) {
        createSnowflake(snowContainer);
    }
    
    setTimeout(() => {
        snowContainer.remove();
    }, 3000);
}

function createSnowflake(container) {
    const snowflake = document.createElement('div');
    snowflake.innerHTML = '❄';
    snowflake.style.cssText = `
        position: absolute;
        top: -20px;
        left: ${Math.random() * 100}%;
        font-size: ${Math.random() * 20 + 10}px;
        opacity: ${Math.random() * 0.5 + 0.5};
        animation: snowFall ${Math.random() * 3 + 2}s linear forwards;
    `;
    
    container.appendChild(snowflake);
}

// Add Christmas CSS styles
const christmasCSS = `
@keyframes christmasShake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}

@keyframes snowFall {
    0% { 
        transform: translateY(-20px) rotate(0deg);
        opacity: 0;
    }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { 
        transform: translateY(100vh) rotate(360deg);
        opacity: 0;
    }
}

.christmas-notification {
    animation: snowFall 0.5s ease-in-out !important;
}
`;

// Inject Christmas styles
const style = document.createElement('style');
style.textContent = christmasCSS;
document.head.appendChild(style);

// =======================
// EVENT LISTENERS AND UI - CORREGIDO
// =======================

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔐 Password Under Pressure - System Initialized');
    console.log('🎄 Christmas Eggs System - Ready for testing!');
    
    // Set global currentLanguage from localStorage
    window.currentLanguage = localStorage.getItem('preferredLanguage') || 'en';
    console.log('🌍 Current language:', window.currentLanguage);
    
    // Password input handler - MAIN FUNCTION THAT TRIGGERS EVERYTHING
    const passwordInput = document.getElementById('passwordInput');
    if (passwordInput) {
        passwordInput.addEventListener('input', function(e) {
            const password = e.target.value;
            console.log('📝 Password input:', password);
            
            // Analyze password strength
            const analysis = analyzePasswordStrength(password);
            updateStrengthMeter(analysis);
            
            // ✅ CHECK CHRISTMAS EGGS - THIS IS THE KEY LINE!
            checkChristmasEggs(password);
        });
        
        console.log('✅ Password input listener attached');
    } else {
        console.log('❌ Password input element not found');
    }
    
    // Generate password button
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', function() {
            const password = generatePassword(12, {
                uppercase: true,
                lowercase: true,
                numbers: true,
                symbols: true
            });
            
            if (passwordInput) {
                passwordInput.value = password;
                const analysis = analyzePasswordStrength(password);
                updateStrengthMeter(analysis);
                
                // Also check for Christmas eggs when generating
                checkChristmasEggs(password);
            }
        });
        console.log('✅ Generate button listener attached');
    }
    
    // Copy password button
    const copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            if (passwordInput && passwordInput.value) {
                navigator.clipboard.writeText(passwordInput.value).then(() => {
                    const currentLang = window.currentLanguage || 'en';
                    const message = translations[currentLang].copySuccess || 'Password copied!';
                    showTempMessage(message);
                });
            }
        });
        console.log('✅ Copy button listener attached');
    }
    
    // TEST: Force test Christmas eggs
    setTimeout(() => {
        console.log('💡 TEST: Try these passwords in the tester:');
        console.log('   - "santa"');
        console.log('   - "christmas"'); 
        console.log('   - "123456"');
        console.log('   - "password"');
        console.log('   - "admin"');
    }, 2000);
});

// Update strength meter visual
function updateStrengthMeter(analysis) {
    const strengthBar = document.getElementById('strengthBar');
    const crackTimeElement = document.getElementById('crackTime');
    const recommendationsElement = document.getElementById('recommendations');
    
    if (strengthBar) {
        strengthBar.className = 'strength-bar';
        strengthBar.classList.add(getStrengthClass(analysis.strength));
        strengthBar.style.width = `${analysis.strength * 10}%`;
    }
    
    if (crackTimeElement) {
        const currentLang = window.currentLanguage || 'en';
        const t = translations[currentLang];
        crackTimeElement.textContent = `${t.estimatedCrackTime} ${analysis.crackTime}`;
    }
    
    if (recommendationsElement && analysis.recommendations.length > 0) {
        const currentLang = window.currentLanguage || 'en';
        const t = translations[currentLang];
        
        recommendationsElement.innerHTML = `
            <h4>${t.recommendations}:</h4>
            <ul>
                ${analysis.recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
        `;
    } else if (recommendationsElement) {
        recommendationsElement.innerHTML = '';
    }
}

function getStrengthClass(strength) {
    if (strength <= 3) return 'weak';
    if (strength <= 5) return 'medium';
    if (strength <= 7) return 'strong';
    return 'very-strong';
}

function showTempMessage(message) {
    const tempMsg = document.createElement('div');
    tempMsg.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #00ff00;
        color: #000;
        padding: 10px 20px;
        border-radius: 20px;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 0 20px #00ff00;
        font-family: 'Courier New', monospace;
    `;
    tempMsg.textContent = message;
    document.body.appendChild(tempMsg);
    
    setTimeout(() => {
        tempMsg.remove();
    }, 2000);
}

// =======================
// SECURITY: GLOBAL PROTECTION
// =======================

// Security: Make critical functions read-only
try {
    Object.defineProperty(window, 'analyzePasswordStrength', {
        writable: false,
        configurable: false
    });

    Object.defineProperty(window, 'securitySystem', {
        writable: false,
        configurable: false
    });
} catch (e) {
    // Silently fail if cannot freeze
}

console.log('🎄 Christmas Eggs System - Loaded and Ready!');
console.log('💡 Try these passwords: "santa", "christmas", "123456", "password"');

// =======================
// MATRIX RAIN ANIMATION
// =======================

function createMatrixRain() {
    const container = document.getElementById('matrixRain');
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createMatrixColumn(container);
        }, i * 200);
    }
}

function createMatrixColumn(container) {
    const column = document.createElement('div');
    column.className = 'matrix-column';
    column.style.left = Math.random() * 100 + '%';
    column.style.animationDuration = (Math.random() * 10 + 5) + 's';
    
    // Add random numbers
    const numbers = '0123456789';
    for (let i = 0; i < 20; i++) {
        const char = document.createElement('div');
        char.textContent = numbers[Math.floor(Math.random() * numbers.length)];
        char.style.animationDelay = (i * 0.2) + 's';
        column.appendChild(char);
    }
    
    container.appendChild(column);
    
    // Remove after animation
    setTimeout(() => {
        column.remove();
    }, 15000);
}

// Initialize matrix rain
setTimeout(createMatrixRain, 1000);
setInterval(createMatrixRain, 20000);
