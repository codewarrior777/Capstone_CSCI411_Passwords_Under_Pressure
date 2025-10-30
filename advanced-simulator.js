// =======================
// 🔥 ADVANCED ATTACK SIMULATOR
// =======================

class AdvancedAttackSimulator {
    constructor() {
        this.isRunning = false;
        this.currentAttack = null;
        this.attempts = 0;
        this.startTime = 0;
        this.intervalId = null;
        
        // Configuración de ataques
        this.attackConfigs = {
            dictionary: {
                name: "Dictionary Attack",
                speed: 1000000, // 1M attempts/sec
                description: "Uses common passwords + rules",
                baseTime: 0.1
            },
            bruteForce: {
                name: "Brute Force", 
                speed: 50000, // 50K attempts/sec
                description: "Tries all character combinations",
                baseTime: 5
            },
            hybrid: {
                name: "Hybrid Attack",
                speed: 300000, // 300K attempts/sec  
                description: "Dictionary + mutations",
                baseTime: 1
            },
            pattern: {
                name: "Pattern Attack",
                speed: 2000000, // 2M attempts/sec
                description: "Common patterns & sequences",
                baseTime: 0.01
            }
        };

        this.commonPasswords = [
            "123456", "password", "12345678", "qwerty", "123456789",
            "12345", "1234", "111111", "1234567", "dragon",
            "123123", "baseball", "abc123", "football", "monkey",
            "letmein", "696969", "shadow", "master", "666666",
            "qwertyuiop", "123321", "mustang", "1234567890",
            "michael", "654321", "superman", "1qaz2wsx", "7777777"
        ];

        this.init();
    }

    init() {
        console.log('🔥 Advanced Attack Simulator Initialized');
        this.bindEvents();
    }

    bindEvents() {
        // Los eventos se bindearán cuando se cree la interfaz
        document.addEventListener('DOMContentLoaded', () => {
            const startBtn = document.getElementById('startAdvancedAttack');
            const stopBtn = document.getElementById('stopAdvancedAttack');
            const attackTypeSelect = document.getElementById('advancedAttackType');
            
            if (startBtn) {
                startBtn.addEventListener('click', () => this.startAttack());
            }
            if (stopBtn) {
                stopBtn.addEventListener('click', () => this.stopAttack());
            }
        });
    }

    // Estimación inteligente de tiempo de crackeo
    estimateCrackTime(password, attackType) {
        const config = this.attackConfigs[attackType];
        let entropy = this.calculatePasswordEntropy(password);
        let timeSeconds = (entropy / config.speed) * config.baseTime;
        
        // Ajustar basado en patrones comunes
        if (this.commonPasswords.includes(password.toLowerCase())) {
            timeSeconds = 0.001; // Instantáneo para passwords comunes
        }
        
        return this.formatTime(timeSeconds);
    }

    calculatePasswordEntropy(password) {
        if (!password) return 0;
        
        let charsetSize = 0;
        if (/[a-z]/.test(password)) charsetSize += 26;
        if (/[A-Z]/.test(password)) charsetSize += 26; 
        if (/[0-9]/.test(password)) charsetSize += 10;
        if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 33;
        
        return Math.pow(charsetSize, password.length);
    }

    formatTime(seconds) {
        if (seconds < 1) return "Instantáneo";
        if (seconds < 60) return `${seconds.toFixed(2)} segundos`;
        if (seconds < 3600) return `${(seconds / 60).toFixed(2)} minutos`;
        if (seconds < 86400) return `${(seconds / 3600).toFixed(2)} horas`;
        return `${(seconds / 86400).toFixed(2)} días`;
    }

    // Simulación de ataque en tiempo real
    startAttack() {
        if (this.isRunning) return;
        
        const passwordInput = document.getElementById('advancedPasswordInput');
        const attackTypeSelect = document.getElementById('advancedAttackType');
        
        if (!passwordInput || !passwordInput.value) {
            this.showNotification('⚠️ Please enter a password to test', 'warning');
            return;
        }

        const password = passwordInput.value;
        const attackType = attackTypeSelect.value;
        
        this.isRunning = true;
        this.attempts = 0;
        this.startTime = Date.now();
        this.currentAttack = attackType;

        this.showNotification(`🔥 Starting ${this.attackConfigs[attackType].name}...`, 'info');
        this.updateAttackLog(`🎯 Target: ${'*'.repeat(password.length)}`);
        this.updateAttackLog(`⚡ Method: ${this.attackConfigs[attackType].description}`);

        // Iniciar simulación
        this.intervalId = setInterval(() => {
            this.simulateAttackStep(password, attackType);
        }, 100);
    }

    simulateAttackStep(password, attackType) {
        if (!this.isRunning) return;

        const config = this.attackConfigs[attackType];
        const attemptsThisStep = Math.floor(config.speed / 10); // Por cada 100ms
        this.attempts += attemptsThisStep;

        const elapsedSeconds = (Date.now() - this.startTime) / 1000;
        const attemptsPerSecond = Math.floor(this.attempts / elapsedSeconds);

        // Actualizar UI
        this.updateProgress(this.attempts, attemptsPerSecond, elapsedSeconds);
        this.updateRealTimeAttempts(this.generateAttempt(password, attackType));

        // Verificar si se encontró la contraseña (simulado)
        const found = this.checkPasswordFound(password, attackType, this.attempts);
        if (found) {
            this.passwordFound(password, elapsedSeconds);
        }
    }

    generateAttempt(password, attackType) {
        const methods = {
            dictionary: () => {
                const base = this.commonPasswords[Math.floor(Math.random() * this.commonPasswords.length)];
                const mutations = ['', '1', '123', '!', '@', '2024'];
                return base + mutations[Math.floor(Math.random() * mutations.length)];
            },
            bruteForce: () => {
                const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
                let attempt = '';
                for (let i = 0; i < password.length; i++) {
                    attempt += chars[Math.floor(Math.random() * chars.length)];
                }
                return attempt;
            },
            hybrid: () => {
                const base = this.commonPasswords[Math.floor(Math.random() * this.commonPasswords.length)];
                const patterns = ['!', '@', '#', '1', '12', '123'];
                return base + patterns[Math.floor(Math.random() * patterns.length)];
            },
            pattern: () => {
                const patterns = [
                    '123456', 'password', 'qwerty', 'admin', 'welcome',
                    'monkey', 'dragon', 'master', 'hello', 'freedom'
                ];
                return patterns[Math.floor(Math.random() * patterns.length)];
            }
        };

        return methods[attackType] ? methods[attackType]() : 'unknown';
    }

    checkPasswordFound(password, attackType, attempts) {
        // Simular encontrado basado en probabilidad
        const entropy = this.calculatePasswordEntropy(password);
        const probability = Math.min(attempts / (entropy * 0.001), 0.95);
        
        return Math.random() < probability;
    }

    passwordFound(password, elapsedSeconds) {
        this.stopAttack();
        this.updateAttackLog(`🎉 PASSWORD CRACKED!`, 'success');
        this.updateAttackLog(`🔓 Password: ${password}`, 'success');
        this.updateAttackLog(`⏱️ Time: ${elapsedSeconds.toFixed(2)} seconds`, 'success');
        this.updateAttackLog(`💥 Attempts: ${this.attempts.toLocaleString()}`, 'success');
        
        this.showNotification('🎉 Password successfully cracked!', 'success');
        this.triggerHackEffects();
    }

    stopAttack() {
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        
        const elapsedSeconds = (Date.now() - this.startTime) / 1000;
        if (elapsedSeconds > 0.1) {
            this.updateAttackLog(`🛑 Attack stopped after ${elapsedSeconds.toFixed(2)} seconds`, 'warning');
            this.updateAttackLog(`📊 Total attempts: ${this.attempts.toLocaleString()}`, 'info');
        }
    }

    // Métodos de UI
    updateProgress(attempts, attemptsPerSecond, elapsedTime) {
        const progressElement = document.getElementById('advancedProgressFill');
        const statsElement = document.getElementById('advancedAttackStats');
        
        if (progressElement) {
            const progress = Math.min((attempts / 10000000) * 100, 100); // Max 10M attempts para 100%
            progressElement.style.width = `${progress}%`;
        }
        
        if (statsElement) {
            statsElement.innerHTML = `
                <div>💥 ${attempts.toLocaleString()} attempts</div>
                <div>⚡ ${attemptsPerSecond.toLocaleString()}/sec</div>
                <div>⏱️ ${elapsedTime.toLocaleString()}s</div>
            `;
        }
    }

    updateRealTimeAttempts(attempt) {
        const attemptElement = document.getElementById('advancedCurrentAttempt');
        if (attemptElement) {
            attemptElement.textContent = `Trying: ${attempt}`;
        }
    }

    updateAttackLog(message, type = 'info') {
        const logElement = document.getElementById('advancedAttackLog');
        if (logElement) {
            const logEntry = document.createElement('div');
            logEntry.className = `log-entry ${type}`;
            logEntry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
            logElement.appendChild(logEntry);
            logElement.scrollTop = logElement.scrollHeight;
        }
    }

    showNotification(message, type = 'info') {
        // Reutilizar la función existente o crear una nueva
        const notification = document.createElement('div');
        notification.className = `temp-message ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'success' ? 'var(--neon-green)' : 
                        type === 'warning' ? '#f59e0b' : 'var(--neon-blue)'};
            color: var(--dark-bg);
            padding: 12px 25px;
            border-radius: 25px;
            font-weight: bold;
            z-index: 10000;
            box-shadow: 0 0 20px ${type === 'success' ? 'var(--neon-green)' : 
                          type === 'warning' ? '#f59e0b' : 'var(--neon-blue)'};
            font-family: 'Courier New', monospace;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    triggerHackEffects() {
        // Efectos visuales cuando se encuentra la contraseña
        document.body.style.animation = 'christmasShake 0.5s';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 500);

        // Efecto de glitch en el título
        const title = document.querySelector('h1');
        if (title) {
            title.style.animation = 'glitch 0.3s';
            setTimeout(() => title.style.animation = '', 300);
        }
    }
}

// Inicializar el simulador cuando se cargue la página
document.addEventListener('DOMContentLoaded', () => {
    window.advancedSimulator = new AdvancedAttackSimulator();
    console.log('🔥 Advanced Attack Simulator Ready!');
});

// Efecto glitch para CSS
const glitchCSS = `
@keyframes glitch {
    0% { transform: translate(0); }
    20% { transform: translate(-2px, 2px); }
    40% { transform: translate(-2px, -2px); }
    60% { transform: translate(2px, 2px); }
    80% { transform: translate(2px, -2px); }
    100% { transform: translate(0); }
}
`;

// Inyectar estilos glitch
const style = document.createElement('style');
style.textContent = glitchCSS;
document.head.appendChild(style);
