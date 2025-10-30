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
        background: linear-gradient(45deg, var(--neon-purple), var(--neon-blue));
        color: var(--dark-bg);
        padding: 15px 20px;
        border-radius: 10px;
        border: 2px solid var(--neon-green);
        font-family: 'Courier New', monospace;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 0 20px var(--neon-green);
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
    
    // Initialize Advanced Simulator
    initializeAdvancedSimulator();
    
    // Initialize Brute Force Simulator
    initializeBruteForceSimulator();
    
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
    tempMsg.className = 'temp-message';
    tempMsg.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, var(--neon-green), var(--neon-blue));
        color: var(--dark-bg);
        padding: 12px 25px;
        border-radius: 25px;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 0 20px var(--neon-green);
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    `;
    tempMsg.textContent = message;
    document.body.appendChild(tempMsg);
    
    setTimeout(() => {
        tempMsg.remove();
    }, 2000);
}

// =======================
// 🔥 ADVANCED SIMULATOR INTEGRATION
// =======================

function initializeAdvancedSimulator() {
    const passwordInput = document.getElementById('advancedPasswordInput');
    const attackTypeSelect = document.getElementById('advancedAttackType');
    const startBtn = document.getElementById('startAdvancedAttack');
    const stopBtn = document.getElementById('stopAdvancedAttack');
    
    if (passwordInput && attackTypeSelect) {
        // Real-time attack preview
        passwordInput.addEventListener('input', updateAttackPreview);
        attackTypeSelect.addEventListener('change', updateAttackPreview);
        
        console.log('✅ Advanced Simulator UI Initialized');
    }
    
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            if (window.advancedSimulator) {
                window.advancedSimulator.startAttack();
                startBtn.disabled = true;
                stopBtn.disabled = false;
            }
        });
    }
    
    if (stopBtn) {
        stopBtn.addEventListener('click', function() {
            if (window.advancedSimulator) {
                window.advancedSimulator.stopAttack();
                startBtn.disabled = false;
                stopBtn.disabled = true;
            }
        });
    }
}

function updateAttackPreview() {
    const password = document.getElementById('advancedPasswordInput').value;
    const attackType = document.getElementById('advancedAttackType').value;
    
    if (!password) {
        resetAttackPreview();
        return;
    }
    
    if (window.advancedSimulator) {
        const estimatedTime = window.advancedSimulator.estimateCrackTime(password, attackType);
        const config = window.advancedSimulator.attackConfigs[attackType];
        
        document.getElementById('estimatedTime').textContent = estimatedTime;
        document.getElementById('attackSpeed').textContent = config.speed.toLocaleString() + '/sec';
        document.getElementById('successProbability').textContent = calculateSuccessProbability(password, attackType);
    }
}

function resetAttackPreview() {
    document.getElementById('estimatedTime').textContent = '-';
    document.getElementById('attackSpeed').textContent = '-';
    document.getElementById('successProbability').textContent = '-';
}

function calculateSuccessProbability(password, attackType) {
    if (!password) return '-';
    
    const commonPasswords = [
        "123456", "password", "12345678", "qwerty", "123456789",
        "12345", "1234", "111111", "1234567", "dragon"
    ];
    
    if (commonPasswords.includes(password.toLowerCase())) {
        return "99% (Common password)";
    }
    
    if (password.length <= 6) {
        return "85% (Very short)";
    }
    
    if (password.length <= 8 && !/[^a-zA-Z]/.test(password)) {
        return "70% (Letters only)";
    }
    
    if (attackType === 'dictionary' && password.length <= 10) {
        return "65% (Dictionary vulnerable)";
    }
    
    if (attackType === 'pattern' && /(123|abc|admin|password)/i.test(password)) {
        return "80% (Pattern detected)";
    }
    
    return "40% (Moderate security)";
}

// =======================
// 💥 BRUTE FORCE SIMULATOR INTEGRATION
// =======================

function initializeBruteForceSimulator() {
    const startBtn = document.getElementById('startAttack');
    const passwordInput = document.getElementById('simPassword');
    
    if (startBtn && passwordInput) {
        startBtn.addEventListener('click', function() {
            startBruteForceSimulation();
        });
        console.log('✅ Brute Force Simulator Initialized');
    }
}

function startBruteForceSimulation() {
    const passwordInput = document.getElementById('simPassword');
    const attackType = document.getElementById('attackType').value;
    
    if (!passwordInput || !passwordInput.value) {
        showTempMessage('⚠️ Please enter a password to test');
        return;
    }
    
    const password = passwordInput.value;
    const progressFill = document.getElementById('progressFill');
    const attemptsCount = document.getElementById('attemptsCount');
    const timeElapsed = document.getElementById('timeElapsed');
    const currentAttempt = document.getElementById('currentAttempt');
    const statusMessage = document.getElementById('statusMessage');
    const attackLog = document.getElementById('attackLog');
    
    // Reset UI
    progressFill.style.width = '0%';
    attemptsCount.textContent = '0';
    timeElapsed.textContent = '0s';
    currentAttempt.textContent = 'Starting attack...';
    statusMessage.textContent = 'Simulation in progress';
    attackLog.innerHTML = '<div class="log-entry">🚀 Starting brute force simulation...</div>';
    
    let attempts = 0;
    let seconds = 0;
    const startTime = Date.now();
    
    // Configuración basada en el tipo de ataque
    const config = {
        basic: { speed: 1000, increment: 10 },
        advanced: { speed: 5000, increment: 50 },
        cloud: { speed: 20000, increment: 200 }
    }[attackType] || { speed: 1000, increment: 10 };
    
    const simulation = setInterval(() => {
        attempts += config.increment;
        seconds = Math.floor((Date.now() - startTime) / 1000);
        
        // Update UI
        progressFill.style.width = `${Math.min((attempts / 10000) * 100, 100)}%`;
        attemptsCount.textContent = attempts.toLocaleString();
        timeElapsed.textContent = `${seconds}s`;
        
        // Generate fake attempt
        const attempt = generateBruteForceAttempt(password, attempts);
        currentAttempt.textContent = `Trying: ${attempt}`;
        
        // Simulate password found (random based on progress)
        if (Math.random() < 0.001 || attempts > 9000) {
            clearInterval(simulation);
            progressFill.style.width = '100%';
            currentAttempt.textContent = `Found: ${password}`;
            statusMessage.textContent = 'Password cracked!';
            statusMessage.style.color = 'var(--neon-green)';
            
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry success';
            logEntry.textContent = `🎉 PASSWORD CRACKED: ${password} (${attempts} attempts, ${seconds}s)`;
            attackLog.appendChild(logEntry);
            
            showTempMessage('🔓 Password successfully cracked!');
        }
        
        // Add log entry occasionally
        if (attempts % 1000 === 0) {
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            logEntry.textContent = `Attempt ${attempts.toLocaleString()}...`;
            attackLog.appendChild(logEntry);
            attackLog.scrollTop = attackLog.scrollHeight;
        }
        
    }, 1000 / config.speed);
    
    // Stop simulation after 15 seconds max
    setTimeout(() => {
        clearInterval(simulation);
        if (progressFill.style.width !== '100%') {
            statusMessage.textContent = 'Simulation stopped - password secure';
            statusMessage.style.color = 'var(--neon-green)';
            
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            logEntry.textContent = `🛑 Simulation stopped - password appears secure`;
            attackLog.appendChild(logEntry);
        }
    }, 15000);
}

function generateBruteForceAttempt(password, attemptNumber) {
    const patterns = [
        '123456', 'password', '12345678', 'qwerty', '123456789',
        'admin', 'welcome', 'monkey', 'dragon', 'master'
    ];
    
    if (attemptNumber < 1000) {
        return patterns[attemptNumber % patterns.length];
    }
    
    // Generate random attempt for higher numbers
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let attempt = '';
    for (let i = 0; i < password.length; i++) {
        attempt += chars[Math.floor(Math.random() * chars.length)];
    }
    return attempt;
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
console.log('🔥 Advanced Attack Simulator - Integrated!');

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

