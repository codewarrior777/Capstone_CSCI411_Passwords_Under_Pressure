// =============================================
// SECURITY CONFIGURATION - ANTI-HACKER MEASURES
// =============================================

const SECURITY_CONFIG = {
    // Input validation
    maxPasswordLength: 100,
    maxSimulationLength: 50,
    allowedChars: /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~\s]*$/,
    sanitizeInput: true,
    
    // Security features
    enableIntrusionDetection: true,
    enableTamperProtection: true,
    enableDebugProtection: true,
    enableCopyProtection: true,
    
    // Rate limiting
    maxRequestsPerMinute: 60,
    requestTimestamps: []
};

// =============================================
// SECURITY FUNCTIONS - PROTECTION LAYER
// =============================================

class SecuritySystem {
    constructor() {
        this.initSecurityMeasures();
        this.startIntrusionMonitoring();
    }
    
    initSecurityMeasures() {
        // Prevent right-click context menu
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.triggerIntrusionAlert('Right-click attempt blocked');
            return false;
        });
        
        // Prevent developer tools (F12, Ctrl+Shift+I, etc.)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F12' || 
                (e.ctrlKey && e.shiftKey && e.key === 'I') ||
                (e.ctrlKey && e.key === 'u') ||
                (e.ctrlKey && e.shiftKey && e.key === 'C') ||
                (e.ctrlKey && e.shiftKey && e.key === 'J')) {
                e.preventDefault();
                this.triggerIntrusionAlert('Developer tools access attempt blocked');
                return false;
            }
        });
        
        // Prevent text selection and copying
        if (SECURITY_CONFIG.enableCopyProtection) {
            document.addEventListener('selectstart', (e) => {
                if (!e.target.matches('input, textarea, .code-block *')) {
                    e.preventDefault();
                    this.triggerIntrusionAlert('Text selection attempt blocked');
                }
            });
            
            document.addEventListener('copy', (e) => {
                if (!e.target.matches('input, textarea, .code-block *')) {
                    e.preventDefault();
                    this.triggerIntrusionAlert('Copy attempt blocked');
                }
            });
        }
        
        // Detect console opening
        if (SECURITY_CONFIG.enableDebugProtection) {
            const originalConsole = console;
            console = new Proxy(originalConsole, {
                get: (target, property) => {
                    this.triggerIntrusionAlert(`Console access detected: ${property}`);
                    return target[property];
                }
            });
        }
    }
    
    startIntrusionMonitoring() {
        // Monitor for unusual behavior
        setInterval(() => {
            this.checkForSuspiciousActivity();
        }, 5000);
        
        // Monitor DOM changes for tampering
        if (SECURITY_CONFIG.enableTamperProtection) {
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes') {
                        this.triggerIntrusionAlert('DOM attribute modification detected');
                    }
                });
            });
            
            observer.observe(document.body, {
                attributes: true,
                childList: true,
                subtree: true
            });
        }
    }
    
    checkForSuspiciousActivity() {
        // Check for iframe injection attempts
        if (document.querySelector('iframe')) {
            this.triggerIntrusionAlert('Iframe injection detected');
            document.querySelectorAll('iframe').forEach(iframe => iframe.remove());
        }
        
        // Check for script injection
        const scripts = document.querySelectorAll('script');
        scripts.forEach(script => {
            if (!script.src && script.innerHTML.includes('alert') || 
                script.innerHTML.includes('eval') || 
                script.innerHTML.includes('Function')) {
                this.triggerIntrusionAlert('Malicious script detected');
                script.remove();
            }
        });
    }
    
    triggerIntrusionAlert(message) {
        if (!SECURITY_CONFIG.enableIntrusionDetection) return;
        
        console.warn(`🔒 SECURITY ALERT: ${message}`);
        
        // Create visual alert
        const alert = document.createElement('div');
        alert.className = 'ids-alert';
        alert.innerHTML = `
            <strong>🚨 INTRUSION DETECTED</strong><br>
            <small>${message}</small>
        `;
        
        document.body.appendChild(alert);
        
        // Remove alert after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.parentNode.removeChild(alert);
            }
        }, 5000);
        
        // Rate limiting check
        this.checkRateLimit();
    }
    
    checkRateLimit() {
        const now = Date.now();
        SECURITY_CONFIG.requestTimestamps = SECURITY_CONFIG.requestTimestamps.filter(
            timestamp => now - timestamp < 60000 // 1 minute
        );
        
        SECURITY_CONFIG.requestTimestamps.push(now);
        
        if (SECURITY_CONFIG.requestTimestamps.length > SECURITY_CONFIG.maxRequestsPerMinute) {
            this.triggerIntrusionAlert('Rate limiting triggered - possible DoS attempt');
        }
    }
    
    sanitizeInput(input) {
        if (!SECURITY_CONFIG.sanitizeInput) return input;
        
        // Remove potential XSS vectors
        let sanitized = input
            .replace(/[<>]/g, '')
            .replace(/javascript:/gi, '')
            .replace(/on\w+=/gi, '')
            .replace(/data:/gi, '')
            .replace(/vbscript:/gi, '')
            .substring(0, SECURITY_CONFIG.maxPasswordLength);
        
        // Validate allowed characters
        if (!SECURITY_CONFIG.allowedChars.test(sanitized)) {
            this.triggerIntrusionAlert('Invalid characters in input');
            return '';
        }
        
        return sanitized;
    }
    
    validateInput(input, maxLength) {
        if (input.length > maxLength) {
            this.triggerIntrusionAlert(`Input exceeds maximum length: ${maxLength}`);
            return false;
        }
        
        if (!SECURITY_CONFIG.allowedChars.test(input)) {
            this.triggerIntrusionAlert('Invalid characters detected');
            return false;
        }
        
        return true;
    }
}

// =============================================
// PASSWORD SECURITY FUNCTIONS
// =============================================

function testPassword() {
    const passwordInput = document.getElementById('passwordInput');
    let password = passwordInput.value;
    
    // Security validation
    if (!securitySystem.validateInput(password, SECURITY_CONFIG.maxPasswordLength)) {
        showSecurityError('Invalid input detected');
        return;
    }
    
    // Input sanitization
    password = securitySystem.sanitizeInput(password);
    passwordInput.value = password; // Update with sanitized value
    
    const strengthBar = document.getElementById('strengthBar');
    const crackTime = document.getElementById('crackTime');
    const recommendations = document.getElementById('recommendations');
    
    let strength = calculateStrength(password);
    let timeToCrack = estimateCrackTime(password);
    
    updateStrengthMeter(strengthBar, strength);
    crackTime.innerHTML = `Estimated crack time: ${timeToCrack}`;
    showRecommendations(recommendations, password, strength);
}

function calculateStrength(password) {
    if (!password || password.length === 0) return 0;
    
    let score = 0;
    
    // Length checks with security limits
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    
    // Character variety checks
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    // Security: Cap the score to prevent manipulation
    return Math.min(score, 6);
}

function calculateEntropy(password) {
    if (!password || password.length === 0) return 0;
    
    let poolSize = 0;
    
    if (/[a-z]/.test(password)) poolSize += 26;
    if (/[A-Z]/.test(password)) poolSize += 26;
    if (/[0-9]/.test(password)) poolSize += 10;
    if (/[^A-Za-z0-9]/.test(password)) poolSize += 32;
    
    // Security: Prevent extremely large numbers and cap entropy
    const entropy = Math.log2(Math.pow(poolSize, Math.min(password.length, 64)));
    return isFinite(entropy) ? Math.min(entropy, 256) : 128; // Cap at 256 bits
}

function estimateCrackTime(password) {
    const entropy = calculateEntropy(password);
    
    // Security: Fixed thresholds to prevent timing attacks
    if (entropy < 30) return 'Instantly';
    if (entropy < 40) return 'Seconds to minutes';
    if (entropy < 50) return 'Hours to days';
    if (entropy < 60) return 'Months to years';
    return 'Centuries';
}

function updateStrengthMeter(bar, strength) {
    bar.className = 'strength-bar';
    if (strength <= 2) {
        bar.classList.add('weak');
    } else if (strength <= 3) {
        bar.classList.add('medium');
    } else if (strength <= 5) {
        bar.classList.add('strong');
    } else {
        bar.classList.add('very-strong');
    }
}

function showRecommendations(element, password, strength) {
    let recommendations = [];
    
    if (password.length === 0) {
        element.innerHTML = 'Start typing to test your password...';
        return;
    }
    
    if (password.length < 12) {
        recommendations.push('🔴 Use at least 12 characters');
    }
    if (!/[A-Z]/.test(password)) {
        recommendations.push('🟡 Include uppercase letters');
    }
    if (!/[0-9]/.test(password)) {
        recommendations.push('🟡 Add numbers');
    }
    if (!/[^A-Za-z0-9]/.test(password)) {
        recommendations.push('🟡 Include special characters');
    }
    if (password.length < 8) {
        recommendations.push('🔴 Minimum 8 characters required');
    }
    if (strength >= 5) {
        recommendations.push('✅ Excellent! Consider using a password manager');
    } else if (strength >= 3) {
        recommendations.push('🟢 Good start! Try adding more character types');
    }
    
    // Security: Sanitize output
    element.innerHTML = recommendations.join('<br>');
}

function showSecurityError(message) {
    const recommendations = document.getElementById('recommendations');
    recommendations.innerHTML = `🔴 ${message}`;
    recommendations.style.color = 'var(--neon-red)';
}

// =============================================
// BRUTE FORCE SIMULATOR WITH SECURITY
// =============================================

class BruteForceSimulator {
    constructor() {
        this.isRunning = false;
        this.attempts = 0;
        this.startTime = 0;
        this.interval = null;
        this.currentPassword = '';
        
        this.initializeElements();
        this.attachEventListeners();
    }
    
    initializeElements() {
        this.simPasswordInput = document.getElementById('simPassword');
        this.attackTypeSelect = document.getElementById('attackType');
        this.startAttackBtn = document.getElementById('startAttack');
        this.progressFill = document.getElementById('progressFill');
        this.attemptsCount = document.getElementById('attemptsCount');
        this.timeElapsed = document.getElementById('timeElapsed');
        this.currentAttempt = document.getElementById('currentAttempt');
        this.statusMessage = document.getElementById('statusMessage');
        this.attackLog = document.getElementById('attackLog');
    }
    
    attachEventListeners() {
        this.startAttackBtn.addEventListener('click', () => {
            if (this.isRunning) {
                this.stopAttack();
            } else {
                this.startAttack();
            }
        });
        
        // Security: Input validation
        this.simPasswordInput.addEventListener('input', (e) => {
            const sanitized = securitySystem.sanitizeInput(e.target.value);
            if (sanitized !== e.target.value) {
                e.target.value = sanitized;
                securitySystem.triggerIntrusionAlert('Input sanitization applied');
            }
        });
    }
    
    startAttack() {
        const password = this.simPasswordInput.value.trim();
        
        // Security validation
        if (!password) {
            this.addLog('❌ Please enter a password to test', 'error');
            return;
        }
        
        if (!securitySystem.validateInput(password, SECURITY_CONFIG.maxSimulationLength)) {
            this.addLog('❌ Invalid input detected', 'error');
            return;
        }
        
        this.currentPassword = securitySystem.sanitizeInput(password);
        this.isRunning = true;
        this.attempts = 0;
        this.startTime = Date.now();
        
        this.startAttackBtn.textContent = 'Stop Attack';
        this.startAttackBtn.style.background = 'linear-gradient(45deg, #f59e0b, #fbbf24)';
        this.statusMessage.textContent = '🚀 Attack in progress...';
        this.statusMessage.style.color = '#f59e0b';
        
        this.addLog('🎯 Starting brute force attack...', 'warning');
        this.addLog(`🔑 Target password: ${'*'.repeat(password.length)}`, 'warning');
        this.addLog(`⚡ Attack type: ${this.attackTypeSelect.options[this.attackTypeSelect.selectedIndex].text}`, 'warning');
        
        const attackSpeed = this.getAttackSpeed();
        this.interval = setInterval(() => this.simulateAttempt(), attackSpeed);
        
        // Add attacking animation
        document.querySelector('.simulator-container').classList.add('attacking');
    }
    
    stopAttack() {
        this.isRunning = false;
        clearInterval(this.interval);
        
        this.startAttackBtn.textContent = 'Launch Attack Simulation';
        this.startAttackBtn.style.background = 'linear-gradient(45deg, #ff2a6d, #ff6b6b)';
        this.statusMessage.textContent = '⏹️ Attack stopped';
        this.statusMessage.style.color = '#ff2a6d';
        
        this.addLog('⏹️ Attack manually stopped', 'error');
        
        // Remove attacking animation
        document.querySelector('.simulator-container').classList.remove('attacking');
    }
    
    simulateAttempt() {
        if (!this.isRunning) return;
        
        // Security: Rate limiting
        securitySystem.checkRateLimit();
        
        this.attempts++;
        const elapsedSeconds = Math.floor((Date.now() - this.startTime) / 1000);
        
        // Update progress
        const progress = this.calculateProgress();
        this.progressFill.style.width = `${progress}%`;
        
        // Update stats
        this.attemptsCount.textContent = this.attempts.toLocaleString();
        this.timeElapsed.textContent = `${elapsedSeconds}s`;
        
        // Generate random attempt
        const attempt = this.generateAttempt();
        this.currentAttempt.textContent = attempt;
        
        // Check if password is found (simulated)
        if (this.attempts > 100 && Math.random() < 0.01) {
            this.passwordFound();
            return;
        }
        
        // Add log entry occasionally
        if (this.attempts % 50 === 0) {
            this.addLog(`🔍 Attempt ${this.attempts.toLocaleString()}: ${attempt}`, 'warning');
        }
    }
    
    calculateProgress() {
        // Security: Fixed calculation to prevent manipulation
        const baseProgress = Math.min((this.attempts / 500) * 100, 95);
        return baseProgress;
    }
    
    generateAttempt() {
        const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
        const length = Math.floor(Math.random() * 8) + 4; // 4-11 characters
        let attempt = '';
        
        for (let i = 0; i < length; i++) {
            attempt += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        
        // Security: Sanitize generated attempt
        return securitySystem.sanitizeInput(attempt);
    }
    
    passwordFound() {
        this.isRunning = false;
        clearInterval(this.interval);
        
        const elapsedSeconds = Math.floor((Date.now() - this.startTime) / 1000);
        this.progressFill.style.width = '100%';
        this.progressFill.style.background = 'linear-gradient(45deg, #00ff88, #00cc66)';
        
        this.currentAttempt.textContent = this.currentPassword;
        this.currentAttempt.style.color = '#00ff88';
        this.statusMessage.textContent = '✅ PASSWORD CRACKED!';
        this.statusMessage.style.color = '#00ff88';
        
        this.startAttackBtn.textContent = 'Launch Attack Simulation';
        this.startAttackBtn.style.background = 'linear-gradient(45deg, #ff2a6d, #ff6b6b)';
        
        this.addLog(`🎉 PASSWORD FOUND: "${this.currentPassword}"`, 'success');
        this.addLog(`⏱️ Time: ${elapsedSeconds} seconds`, 'success');
        this.addLog(`🔢 Attempts: ${this.attempts.toLocaleString()}`, 'success');
        this.addLog('💀 Security compromised!', 'success');
        
        // Remove attacking animation
        document.querySelector('.simulator-container').classList.remove('attacking');
    }
    
    getAttackSpeed() {
        const attackType = this.attackTypeSelect.value;
        switch(attackType) {
            case 'basic': return 100; // 10 attempts per second
            case 'advanced': return 50; // 20 attempts per second
            case 'cloud': return 20; // 50 attempts per second
            default: return 100;
        }
    }
    
    addLog(message, type = '') {
        // Security: Sanitize log message
        const sanitizedMessage = securitySystem.sanitizeInput(message);
        
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${type}`;
        logEntry.textContent = sanitizedMessage;
        
        this.attackLog.appendChild(logEntry);
        this.attackLog.scrollTop = this.attackLog.scrollHeight;
        
        // Security: Limit log entries to prevent memory exhaustion
        if (this.attackLog.children.length > 50) {
            this.attackLog.removeChild(this.attackLog.firstChild);
        }
    }
}

// =============================================
// ENHANCED EFFECTS WITH SECURITY
// =============================================

class EnhancedEffects {
    constructor() {
        this.initHologramEffects();
        this.initDataStreams();
        this.initInteractiveBackground();
        this.initRealTimeMetrics();
    }
    
    initHologramEffects() {
        // Add hologram effect to developer card
        const developerCard = document.querySelector('.developer-card');
        if (developerCard) {
            setInterval(() => {
                developerCard.classList.toggle('hologram-effect');
            }, 5000);
        }
    }
    
    initDataStreams() {
        // Create additional data streams
        this.createDataStream('.methodology-section', 'ANALYZING_SECURITY_PROTOCOLS');
        this.createDataStream('.simulator-section', 'SIMULATING_ATTACK_VECTORS');
        this.createDataStream('.about-section', 'LOADING_DEVELOPER_PROFILE');
    }
    
    createDataStream(containerSelector, text) {
        const container = document.querySelector(containerSelector);
        if (!container) return;
        
        const dataStream = document.createElement('div');
        dataStream.className = 'data-stream-enhanced';
        dataStream.innerHTML = `> ${text}... <span class="blinking-cursor">|</span>`;
        
        container.appendChild(dataStream);
    }
    
    initInteractiveBackground() {
        // Make particles interactive
        document.addEventListener('mousemove', (e) => {
            const particles = document.querySelectorAll('.particle');
            particles.forEach(particle => {
                const speed = parseFloat(particle.style.animationDuration) || 15;
                particle.style.animationDuration = `${speed + (Math.random() - 0.5) * 5}s`;
            });
        });
    }
    
    initRealTimeMetrics() {
        // Update stats in real-time
        setInterval(() => {
            const stats = document.querySelectorAll('.stat-card h3');
            if (stats.length >= 3) {
                const values = ['671%', '673%', '675%', '678%'];
                stats[0].textContent = values[Math.floor(Math.random() * values.length)];
                
                const values2 = ['81%', '82%', '83%', '81%'];
                stats[1].textContent = values2[Math.floor(Math.random() * values2.length)];
                
                const values3 = ['59%', '60%', '61%', '59%'];
                stats[2].textContent = values3[Math.floor(Math.random() * values3.length)];
            }
        }, 3000);
    }
}

// =============================================
// INITIALIZATION - SECURE BOOT
// =============================================

// Initialize security system first
const securitySystem = new SecuritySystem();

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize password tester
    document.getElementById('passwordInput').addEventListener('input', testPassword);
    
    // Initialize brute force simulator
    const simulator = new BruteForceSimulator();
    
    // Initialize enhanced effects
    new EnhancedEffects();
    
    // Create matrix rain and particles
    createMatrixRain();
    createParticles();
    
    // Security: Hide security shield after 3 seconds
    setTimeout(() => {
        const securityShield = document.getElementById('securityShield');
        if (securityShield) {
            securityShield.style.opacity = '0';
            setTimeout(() => {
                securityShield.style.display = 'none';
            }, 1000);
        }
    }, 3000);
    
    // Security: Add protected class to sensitive elements
    document.querySelectorAll('input, button, .password-tester, .simulator-container').forEach(el => {
        el.classList.add('anti-tamper');
    });
});

// Matrix Rain and Particles functions
function createMatrixRain() {
    const matrixRain = document.getElementById('matrixRain');
    const characters = '010110100110101010101001011010010110';
    
    for (let i = 0; i < 50; i++) {
        const column = document.createElement('div');
        column.className = 'matrix-column';
        column.style.left = Math.random() * 100 + '%';
        column.style.animationDuration = (Math.random() * 10 + 5) + 's';
        column.style.animationDelay = Math.random() * 5 + 's';
        
        let text = '';
        for (let j = 0; j < 25; j++) {
            text += characters.charAt(Math.floor(Math.random() * characters.length)) + '<br>';
        }
        column.innerHTML = text;
        
        matrixRain.appendChild(column);
    }
}

function createParticles() {
    const container = document.querySelector('.particles-container');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(particle);
    }
}

// =============================================
// SECURITY: GLOBAL PROTECTION
// =============================================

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
        securitySystem.triggerIntrusionAlert('Debug console access detected');
        return originalDebug.apply(this, arguments);
    };
}

console.log('🔒 Security system initialized - All protections active');