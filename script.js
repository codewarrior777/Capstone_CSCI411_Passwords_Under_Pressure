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
    
    // Recommendations
    if (password.length < 8) recommendations.push('Use at least 8 characters');
    if (!/[A-Z]/.test(password)) recommendations.push('Add uppercase letters');
    if (!/[0-9]/.test(password)) recommendations.push('Add numbers');
    if (!/[^a-zA-Z0-9]/.test(password)) recommendations.push('Add special characters');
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

// Brute force simulator
class BruteForceSimulator {
    constructor() {
        this.isRunning = false;
        this.currentAttempt = 0;
        this.maxAttempts = 10000;
    }
    
    simulateAttack(password, options = {}) {
        return new Promise((resolve) => {
            this.isRunning = true;
            this.currentAttempt = 0;
            
            const charset = options.charset || 'abcdefghijklmnopqrstuvwxyz';
            const interval = setInterval(() => {
                if (!this.isRunning || this.currentAttempt >= this.maxAttempts) {
                    clearInterval(interval);
                    this.isRunning = false;
                    resolve(false);
                    return;
                }
                
                this.currentAttempt++;
                const attempt = this.generateAttempt(charset, password.length);
                
                // Update UI
                this.updateProgress(this.currentAttempt, attempt);
                
                if (attempt === password) {
                    clearInterval(interval);
                    this.isRunning = false;
                    resolve(true);
                }
            }, options.delay || 10);
        });
    }
    
    generateAttempt(charset, length) {
        let attempt = '';
        for (let i = 0; i < length; i++) {
            attempt += charset[Math.floor(Math.random() * charset.length)];
        }
        return attempt;
    }
    
    updateProgress(attempt, currentTry) {
        const progressElement = document.getElementById('attackProgress');
        const attemptElement = document.getElementById('currentAttempt');
        const logElement = document.getElementById('attackLog');
        
        if (progressElement) {
            const progress = (attempt / this.maxAttempts) * 100;
            progressElement.style.width = `${progress}%`;
        }
        
        if (attemptElement) {
            attemptElement.textContent = currentTry;
        }
        
        if (logElement && attempt % 100 === 0) {
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            logEntry.textContent = `Attempt ${attempt}: ${currentTry}`;
            logElement.appendChild(logEntry);
            logElement.scrollTop = logElement.scrollHeight;
        }
    }
    
    stopAttack() {
        this.isRunning = false;
    }
}

// =======================
// 🎄 CHRISTMAS EGGS SYSTEM
// =======================

// CHRISTMAS EGGS - Detect weak and Christmas passwords
function checkChristmasEggs(password) {
    const christmasEggs = {
        'santa': '🎅 Santa says: "This password is as predictable as my Christmas Eve route!"',
        'christmas': '🎄 Merry Christmas! Hope you don\'t get hacked during the holidays with this password.',
        'present': '🎁 This "present" you\'re giving to hackers on a silver platter.',
        '2025': '⛄ The year as a password? At least it\'s not 2024! But still weak.',
        'reindeer': '🦌 Rudolph could hack this password with his red nose.',
        'snowman': '☃️ This password melts faster than a snowman in summer.',
        '123456': '🎯 This password is hackers\' favorite Christmas gift!',
        'password': '🍪 Weaker than a gingerbread cookie!',
        'admin': '🔔 "Admin" is about as secure as leaving presents under the tree unwatched.',
        'letmein': '🎁 "Let me in" is exactly what hackers say when they see this password.',
        'winter': '❄️ This password is as cold and predictable as a winter morning.',
        'newyear': '🎆 "New Year" but same old weak password strategy!'
    };
    
    if (christmasEggs[password.toLowerCase()]) {
        const message = christmasEggs[password.toLowerCase()];
        showChristmasNotification(message);
        triggerChristmasEffects();
    }
}

function showChristmasNotification(message) {
    const notification = document.createElement('div');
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
    `;
    
    notification.innerHTML = `🎄 CHRISTMAS EGG! 🎄<br>${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 4000);
}

function triggerChristmasEffects() {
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
`;

const style = document.createElement('style');
style.textContent = christmasCSS;
document.head.appendChild(style);

// =======================
// EVENT LISTENERS AND UI
// =======================

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Password input handler
    const passwordInput = document.getElementById('passwordInput');
    if (passwordInput) {
        passwordInput.addEventListener('input', function(e) {
            const password = e.target.value;
            
            // Analyze password strength
            const analysis = analyzePasswordStrength(password);
            updateStrengthMeter(analysis);
            
            // Check for Christmas eggs
            checkChristmasEggs(password);
        });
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
            }
        });
    }
    
    // Copy password button
    const copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            if (passwordInput && passwordInput.value) {
                navigator.clipboard.writeText(passwordInput.value).then(() => {
                    showTempMessage('Password copied to clipboard!');
                });
            }
        });
    }
});

// Update strength meter visual
function updateStrengthMeter(analysis) {
    const strengthBar = document.querySelector('.strength-bar');
    const crackTimeElement = document.querySelector('.crack-time');
    const recommendationsElement = document.querySelector('.recommendations');
    
    if (strengthBar) {
        strengthBar.className = 'strength-bar';
        strengthBar.classList.add(getStrengthClass(analysis.strength));
        strengthBar.style.width = `${analysis.strength * 10}%`;
    }
    
    if (crackTimeElement) {
        crackTimeElement.textContent = `Estimated crack time: ${analysis.crackTime}`;
    }
    
    if (recommendationsElement && analysis.recommendations.length > 0) {
        recommendationsElement.innerHTML = `
            <h4>Recommendations:</h4>
            <ul>
                ${analysis.recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
        `;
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
        background: var(--neon-green);
        color: var(--dark-bg);
        padding: 10px 20px;
        border-radius: 20px;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 0 20px var(--neon-green);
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

// Prevent window object tampering
Object.freeze(window);
Object.seal(window);

// Security: Make critical functions read-only
Object.defineProperty(window, 'testPassword', {
    writable: false,
    configurable: false
});

Object.defineProperty(window, 'securitySystem', {
    writable: false,
    configurable: false
});

// Security: Console protection
if (SECURITY_CONFIG.enableDebugProtection) {
    const originalDebug = console.debug;
    console.debug = function() {
        securitySystem.triggerIntrusionAlert("Debug console access detected");
        return originalDebug.apply(this, arguments);
    };
}

console.log('Security system initialized - All protections active');
console.log('Christmas Eggs system loaded - Happy Holidays 2025!');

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
