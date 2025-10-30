// translations.js
const translations = {
    en: {
        // Page
        pageTitle: "Passwords Under Pressure - Cybersecurity Project",
        
        // Security Shield
        securityActive: "SECURITY PROTOCOLS ACTIVE",
        securityDescription: "Cybersecurity defenses engaged",
        
        // Navigation
        title: "Passwords Under Pressure",
        navHome: "Home",
        navTester: "Tester",
        navMethodology: "Methodology",
        navSimulator: "Simulator",
        navAdvanced: "Advanced",
        navSolutions: "Solutions",
        navAbout: "About",
        
        // Hero Section
        heroTitle: "Why Password Complexity Still Matters",
        heroSubtitle: "Exploring the critical role of password strength in modern cybersecurity defenses",
        ctaButton: "Start Testing",
        
        // Stats
        stat1: "Increase in brute force attacks (2024)",
        stat2: "Company breaches involve weak passwords",
        stat3: "People reuse passwords across accounts",
        
        // Password Tester
        experimentTitle: "Interactive Password Tester",
        securityNotice: "Client-side evaluation only - no data transmitted",
        passwordPlaceholder: "Test your password strength...",
        passwordStrength: "Password Strength",
        estimatedCrackTime: "Estimated crack time",
        generatePassword: "Generate Secure Password",
        copyPassword: "Copy to Clipboard",
        copySuccess: "Password copied to clipboard!",
        
        // Strength Levels
        weak: "Weak",
        medium: "Medium", 
        strong: "Strong",
        veryStrong: "Very Strong",
        
        // Recommendations
        recommendations: "Recommendations",
        useSpecialChars: "Use special characters",
        useUppercase: "Use uppercase letters",
        useNumbers: "Use numbers",
        minLength: "Use at least 8 characters",
        
        // Methodology
        methodologyTitle: "Research Methodology",
        toolsTitle: "Tools Used",
        hashcat: "Hashcat",
        hashcatDesc: "World's fastest password recovery tool",
        john: "John the Ripper",
        johnDesc: "Popular password cracking software",
        kali: "Kali Linux",
        kaliDesc: "Penetration testing environment",
        python: "Custom Python Scripts",
        pythonDesc: "For data analysis",
        
        paramsTitle: "Testing Parameters",
        hardware: "Hardware",
        hardwareDesc: "RTX 4090 GPU",
        attackMethods: "Attack Methods",
        attackMethodsDesc: "Dictionary, Rule-based, Brute-force",
        hashTypes: "Hash Types",
        hashTypesDesc: "NTLM, MD5, SHA-256",
        wordlists: "Wordlists",
        wordlistsDesc: "rockyou.txt, custom lists",
        
        protocolsTitle: "Security Protocols",
        protocol1: "Client-side evaluation only",
        protocol2: "No data storage or transmission",
        protocol3: "Input sanitization implemented",
        protocol4: "XSS prevention measures",
        
        examplesTitle: "Example Commands",
        
        // Simulator
        simulatorTitle: "Brute Force Attack Simulator",
        simulatorWarning: "SIMULATION ONLY - No actual attacks performed",
        testPassword: "Test Password",
        simPasswordPlaceholder: "Enter password to simulate attack...",
        attackType: "Attack Type",
        attackBasic: "Basic Brute Force",
        attackAdvanced: "Advanced GPU Attack",
        attackCloud: "Cloud Cluster Attack",
        launchAttack: "Launch Attack Simulation",
        attemptsText: "attempts",
        elapsedText: "elapsed",
        waitingText: "Waiting to start...",
        readyText: "Ready to simulate attack",
        attackReady: "Attack simulation ready",
        
        // Advanced Simulator
        advancedSimulatorTitle: "🔥 Advanced Attack Simulator",
        advancedSimulatorWarning: "ADVANCED SIMULATION - Educational purposes only",
        advancedTestPassword: "Target Password",
        advancedPasswordPlaceholder: "Enter password to simulate advanced attack...",
        advancedAttackType: "Attack Method",
        dictionaryAttack: "Dictionary Attack (rockyou.txt + rules)",
        bruteForceAttack: "Brute Force (Incremental)",
        hybridAttack: "Hybrid Attack (Dictionary + mutations)",
        patternAttack: "Pattern Attack (Common sequences)",
        launchAdvancedAttack: "🚀 Launch Advanced Attack",
        stopAttack: "⏹️ Stop Attack",
        attackInProgress: "🔥 Attack in Progress",
        attackPreview: "⚡ Attack Preview",
        estimatedTime: "Estimated Time",
        attackSpeed: "Attack Speed",
        successProbability: "Success Probability",
        currentAttempt: "Current Attempt",
        attackLog: "Attack Log",
        
        // Attack Methods Comparison
        comparisonTitle: "📊 Attack Methods Comparison",
        dictAttackTitle: "🦊 Dictionary Attack",
        dictAttackDesc: "Uses common passwords + mutation rules",
        dictAttackSpeed: "⚡ Speed: 1M/sec",
        dictAttackBest: "🎯 Best for: Common passwords",
        bruteForceTitle: "💥 Brute Force",
        bruteForceDesc: "Tries all character combinations",
        bruteForceSpeed: "⚡ Speed: 50K/sec",
        bruteForceBest: "🎯 Best for: Short passwords",
        hybridTitle: "🧬 Hybrid Attack",
        hybridDesc: "Dictionary + smart mutations",
        hybridSpeed: "⚡ Speed: 300K/sec",
        hybridBest: "🎯 Best for: Mixed patterns",
        patternTitle: "🎯 Pattern Attack",
        patternDesc: "Common sequences & human patterns",
        patternSpeed: "⚡ Speed: 2M/sec",
        patternBest: "🎯 Best for: Human passwords",
        
        // Results
        resultsTitle: "Cracking Time Results",
        second: "second",
        minutes: "minutes",
        hours: "hours",
        years: "years",
        
        // Solutions
        solutionsTitle: "Best Practices & Solutions",
        forUsers: "For Users",
        practice1: "Use 12+ character passwords",
        practice2: "Combine length + complexity",
        practice3: "Enable Multi-Factor Authentication (MFA)",
        practice4: "Use password managers",
        practice5: "Never reuse passwords",
        
        forOrganizations: "For Organizations",
        org1: "Implement password policies",
        org2: "Regular security training",
        org3: "Monitor breach databases",
        org4: "Use enterprise password managers",
        org5: "Conduct regular audits",
        
        technicalSolutions: "Technical Solutions",
        tech1: "Rate limiting on login attempts",
        tech2: "Account lockout policies",
        tech3: "Password strength meters",
        tech4: "Breached password detection",
        tech5: "Biometric authentication",
        
        // About
        aboutTitle: "About the Developer",
        devTitle: "Computer Science & Information Security",
        skill1: "Cybersecurity",
        skill2: "Web Development",
        skill3: "Penetration Testing",
        skill4: "Network Security",
        skill5: "JavaScript",
        skill6: "Python",
        devPassion: "Passionate about building secure digital futures and educating others about cybersecurity threats and prevention.",
        statLines: "Lines of Code",
        statSections: "Interactive Sections",
        statSecure: "Secure Client-side",
        
        // Footer
        projectName: "Passwords Under Pressure - Cybersecurity Research Project",
        
        // Christmas Eggs
        santaMessage: `🎅 Santa says: "This password is as predictable as my Christmas Eve route!"`,
        christmasMessage: "🎄 Merry Christmas! Hope you don't get hacked during the holidays with this password.",
        presentMessage: "🎁 This password is a gift to hackers!",
        futureMessage: "🔮 Even in 2025, this password won't be secure!",
        reindeerMessage: "🦌 This password is weaker than Rudolph's nose!",
        snowmanMessage: "⛄ This password will melt faster than a snowman!",
        commonMessage: "⚠️ This is one of the most common passwords worldwide!",
        weakMessage: "💀 This password is security suicide!",
        adminMessage: "🚨 'admin' is hacker's favorite word!",
        letmeinMessage: "🔓 'letmein' literally invites hackers in!",
        winterMessage: "❄️ This password is as fragile as winter ice!",
        newyearMessage: "🎆 New year, same weak password? Time to change!"
    },
    
    es: {
        // Page
        pageTitle: "Contraseñas Bajo Presión - Proyecto de Ciberseguridad",
        
        // Security Shield
        securityActive: "PROTOCOLOS DE SEGURIDAD ACTIVOS",
        securityDescription: "Defensas de ciberseguridad activadas",
        
        // Navigation
        title: "Contraseñas Bajo Presión",
        navHome: "Inicio",
        navTester: "Probador",
        navMethodology: "Metodología",
        navSimulator: "Simulador",
        navAdvanced: "Avanzado",
        navSolutions: "Soluciones",
        navAbout: "Acerca de",
        
        // Hero Section
        heroTitle: "Por qué la Complejidad de Contraseñas Sigue Importando",
        heroSubtitle: "Explorando el rol crítico de la fortaleza de contraseñas en defensas modernas de ciberseguridad",
        ctaButton: "Comenzar Prueba",
        
        // Stats
        stat1: "Aumento en ataques de fuerza bruta (2024)",
        stat2: "Brechas empresariales involucran contraseñas débiles",
        stat3: "Personas reutilizan contraseñas entre cuentas",
        
        // Password Tester
        experimentTitle: "Probador Interactivo de Contraseñas",
        securityNotice: "Evaluación solo del lado del cliente - sin transmisión de datos",
        passwordPlaceholder: "Prueba la fortaleza de tu contraseña...",
        passwordStrength: "Fortaleza de Contraseña",
        estimatedCrackTime: "Tiempo estimado de hackeo",
        generatePassword: "Generar Contraseña Segura",
        copyPassword: "Copiar al Portapapeles",
        copySuccess: "¡Contraseña copiada al portapapeles!",
        
        // Strength Levels
        weak: "Débil",
        medium: "Medio",
        strong: "Fuerte",
        veryStrong: "Muy Fuerte",
        
        // Recommendations
        recommendations: "Recomendaciones",
        useSpecialChars: "Usar caracteres especiales",
        useUppercase: "Usar letras mayúsculas",
        useNumbers: "Usar números",
        minLength: "Usar al menos 8 caracteres",
        
        // Methodology
        methodologyTitle: "Metodología de Investigación",
        toolsTitle: "Herramientas Utilizadas",
        hashcat: "Hashcat",
        hashcatDesc: "Herramienta de recuperación de contraseñas más rápida del mundo",
        john: "John the Ripper",
        johnDesc: "Software popular para crackear contraseñas",
        kali: "Kali Linux",
        kaliDesc: "Entorno de pruebas de penetración",
        python: "Scripts Personalizados en Python",
        pythonDesc: "Para análisis de datos",
        
        paramsTitle: "Parámetros de Prueba",
        hardware: "Hardware",
        hardwareDesc: "GPU RTX 4090",
        attackMethods: "Métodos de Ataque",
        attackMethodsDesc: "Diccionario, Basado en reglas, Fuerza bruta",
        hashTypes: "Tipos de Hash",
        hashTypesDesc: "NTLM, MD5, SHA-256",
        wordlists: "Listas de palabras",
        wordlistsDesc: "rockyou.txt, listas personalizadas",
        
        protocolsTitle: "Protocolos de Seguridad",
        protocol1: "Solo evaluación del lado del cliente",
        protocol2: "Sin almacenamiento o transmisión de datos",
        protocol3: "Limpieza de entrada implementada",
        protocol4: "Medidas de prevención XSS",
        
        examplesTitle: "Comandos de Ejemplo",
        
        // Simulator
        simulatorTitle: "Simulador de Ataque de Fuerza Bruta",
        simulatorWarning: "SOLO SIMULACIÓN - No se realizan ataques reales",
        testPassword: "Contraseña de Prueba",
        simPasswordPlaceholder: "Ingresa contraseña para simular ataque...",
        attackType: "Tipo de Ataque",
        attackBasic: "Fuerza Bruta Básica",
        attackAdvanced: "Ataque GPU Avanzado",
        attackCloud: "Ataque de Cluster en la Nube",
        launchAttack: "Lanzar Simulación de Ataque",
        attemptsText: "intentos",
        elapsedText: "transcurrido",
        waitingText: "Esperando para comenzar...",
        readyText: "Listo para simular ataque",
        attackReady: "Simulación de ataque lista",
        
        // Advanced Simulator
        advancedSimulatorTitle: "🔥 Simulador de Ataque Avanzado",
        advancedSimulatorWarning: "SIMULACIÓN AVANZADA - Solo fines educativos",
        advancedTestPassword: "Contraseña Objetivo",
        advancedPasswordPlaceholder: "Ingresa contraseña para simular ataque avanzado...",
        advancedAttackType: "Método de Ataque",
        dictionaryAttack: "Ataque por Diccionario (rockyou.txt + reglas)",
        bruteForceAttack: "Fuerza Bruta (Incremental)",
        hybridAttack: "Ataque Híbrido (Diccionario + mutaciones)",
        patternAttack: "Ataque por Patrones (Secuencias comunes)",
        launchAdvancedAttack: "🚀 Lanzar Ataque Avanzado",
        stopAttack: "⏹️ Detener Ataque",
        attackInProgress: "🔥 Ataque en Progreso",
        attackPreview: "⚡ Vista Previa del Ataque",
        estimatedTime: "Tiempo Estimado",
        attackSpeed: "Velocidad de Ataque",
        successProbability: "Probabilidad de Éxito",
        currentAttempt: "Intento Actual",
        attackLog: "Registro de Ataque",
        
        // Attack Methods Comparison
        comparisonTitle: "📊 Comparación de Métodos de Ataque",
        dictAttackTitle: "🦊 Ataque por Diccionario",
        dictAttackDesc: "Usa contraseñas comunes + reglas de mutación",
        dictAttackSpeed: "⚡ Velocidad: 1M/seg",
        dictAttackBest: "🎯 Mejor para: Contraseñas comunes",
        bruteForceTitle: "💥 Fuerza Bruta",
        bruteForceDesc: "Prueba todas las combinaciones de caracteres",
        bruteForceSpeed: "⚡ Velocidad: 50K/seg",
        bruteForceBest: "🎯 Mejor para: Contraseñas cortas",
        hybridTitle: "🧬 Ataque Híbrido",
        hybridDesc: "Diccionario + mutaciones inteligentes",
        hybridSpeed: "⚡ Velocidad: 300K/seg",
        hybridBest: "🎯 Mejor para: Patrones mixtos",
        patternTitle: "🎯 Ataque por Patrones",
        patternDesc: "Secuencias comunes y patrones humanos",
        patternSpeed: "⚡ Velocidad: 2M/seg",
        patternBest: "🎯 Mejor para: Contraseñas humanas",
        
        // Results
        resultsTitle: "Resultados de Tiempo de Cracking",
        second: "segundo",
        minutes: "minutos",
        hours: "horas",
        years: "años",
        
        // Solutions
        solutionsTitle: "Mejores Prácticas y Soluciones",
        forUsers: "Para Usuarios",
        practice1: "Usar contraseñas de 12+ caracteres",
        practice2: "Combinar longitud + complejidad",
        practice3: "Habilitar Autenticación Multi-Factor (MFA)",
        practice4: "Usar gestores de contraseñas",
        practice5: "Nunca reutilizar contraseñas",
        
        forOrganizations: "Para Organizaciones",
        org1: "Implementar políticas de contraseñas",
        org2: "Capacitación regular en seguridad",
        org3: "Monitorear bases de datos de brechas",
        org4: "Usar gestores empresariales de contraseñas",
        org5: "Realizar auditorías regulares",
        
        technicalSolutions: "Soluciones Técnicas",
        tech1: "Límite de tasa en intentos de login",
        tech2: "Políticas de bloqueo de cuentas",
        tech3: "Medidores de fortaleza de contraseñas",
        tech4: "Detección de contraseñas comprometidas",
        tech5: "Autenticación biométrica",
        
        // About
        aboutTitle: "Acerca del Desarrollador",
        devTitle: "Ciencias de la Computación y Seguridad de la Información",
        skill1: "Ciberseguridad",
        skill2: "Desarrollo Web",
        skill3: "Pruebas de Penetración",
        skill4: "Seguridad de Redes",
        skill5: "JavaScript",
        skill6: "Python",
        devPassion: "Apasionado por construir futuros digitales seguros y educar a otros sobre amenazas y prevención en ciberseguridad.",
        statLines: "Líneas de Código",
        statSections: "Secciones Interactivas",
        statSecure: "Seguro del Lado del Cliente",
        
        // Footer
        projectName: "Contraseñas Bajo Presión - Proyecto de Investigación en Ciberseguridad",
        
        // Christmas Eggs
        santaMessage: `🎅 Santa dice: "¡Esta contraseña es tan predecible como mi ruta en Nochebuena!"`,
        christmasMessage: "🎄 ¡Feliz Navidad! Ojalá no te hackeen durante las fiestas con esta contraseña.",
        presentMessage: "🎁 ¡Esta contraseña es un regalo para los hackers!",
        futureMessage: "🔮 ¡Ni en 2025 esta contraseña será segura!",
        reindeerMessage: "🦌 ¡Esta contraseña es más débil que la nariz de Rudolph!",
        snowmanMessage: "⛄ ¡Esta contraseña se derretirá más rápido que un muñeco de nieve!",
        commonMessage: "⚠️ ¡Esta es una de las contraseñas más comunes del mundo!",
        weakMessage: "💀 ¡Esta contraseña es un suicidio de seguridad!",
        adminMessage: "🚨 ¡'admin' es la palabra favorita de los hackers!",
        letmeinMessage: "🔓 ¡'letmein' literalmente invita a los hackers!",
        winterMessage: "❄️ ¡Esta contraseña es tan frágil como el hielo invernal!",
        newyearMessage: "🎆 ¿Año nuevo, misma contraseña débil? ¡Es hora de cambiar!"
    },
    
    it: {
        // Page
        pageTitle: "Password Sotto Pressione - Progetto di Cybersecurity",
        
        // Security Shield
        securityActive: "PROTOCOLLI DI SICUREZZA ATTIVI",
        securityDescription: "Difese di cybersecurity attivate",
        
        // Navigation
        title: "Password Sotto Pressione",
        navHome: "Home",
        navTester: "Tester",
        navMethodology: "Metodologia",
        navSimulator: "Simulatore",
        navAdvanced: "Avanzato",
        navSolutions: "Soluzioni",
        navAbout: "Informazioni",
        
        // Hero Section
        heroTitle: "Perché la Complessità delle Password Continua ad Importare",
        heroSubtitle: "Esplorando il ruolo critico della forza delle password nelle difese moderne di cybersecurity",
        ctaButton: "Inizia il Test",
        
        // Stats
        stat1: "Aumento degli attacchi brute force (2024)",
        stat2: "Violazioni aziendali coinvolgono password deboli",
        stat3: "Persone riutilizzano password tra account",
        
        // Password Tester
        experimentTitle: "Tester Interattivo di Password",
        securityNotice: "Valutazione solo lato client - nessun dato trasmesso",
        passwordPlaceholder: "Testa la forza della tua password...",
        passwordStrength: "Forza della Password",
        estimatedCrackTime: "Tempo stimato di cracking",
        generatePassword: "Genera Password Sicura",
        copyPassword: "Copia negli Appunti",
        copySuccess: "Password copiata negli appunti!",
        
        // Strength Levels
        weak: "Debole",
        medium: "Medio",
        strong: "Forte",
        veryStrong: "Molto Forte",
        
        // Recommendations
        recommendations: "Raccomandazioni",
        useSpecialChars: "Usa caratteri speciali",
        useUppercase: "Usa lettere maiuscole",
        useNumbers: "Usa numeri",
        minLength: "Usa almeno 8 caratteri",
        
        // Methodology
        methodologyTitle: "Metodologia di Ricerca",
        toolsTitle: "Strumenti Utilizzati",
        hashcat: "Hashcat",
        hashcatDesc: "Strumento di recupero password più veloce al mondo",
        john: "John the Ripper",
        johnDesc: "Software popolare per cracking password",
        kali: "Kali Linux",
        kaliDesc: "Ambiente di penetration testing",
        python: "Script Python Personalizzati",
        pythonDesc: "Per analisi dati",
        
        paramsTitle: "Parametri di Test",
        hardware: "Hardware",
        hardwareDesc: "GPU RTX 4090",
        attackMethods: "Metodi di Attacco",
        attackMethodsDesc: "Dizionario, Basato su regole, Forza bruta",
        hashTypes: "Tipi di Hash",
        hashTypesDesc: "NTLM, MD5, SHA-256",
        wordlists: "Liste di parole",
        wordlistsDesc: "rockyou.txt, liste personalizzate",
        
        protocolsTitle: "Protocolli di Sicurezza",
        protocol1: "Solo valutazione lato client",
        protocol2: "Nessun archiviazione o trasmissione dati",
        protocol3: "Sanitizzazione input implementata",
        protocol4: "Misure di prevenzione XSS",
        
        examplesTitle: "Comandi di Esempio",
        
        // Simulator
        simulatorTitle: "Simulatore di Attacco Brute Force",
        simulatorWarning: "SOLO SIMULAZIONE - Nessun attacco reale eseguito",
        testPassword: "Password di Test",
        simPasswordPlaceholder: "Inserisci password per simulare attacco...",
        attackType: "Tipo di Attacco",
        attackBasic: "Brute Force Base",
        attackAdvanced: "Attacco GPU Avanzato",
        attackCloud: "Attacco Cloud Cluster",
        launchAttack: "Lancia Simulazione Attacco",
        attemptsText: "tentativi",
        elapsedText: "trascorso",
        waitingText: "In attesa di iniziare...",
        readyText: "Pronto per simulare attacco",
        attackReady: "Simulazione attacco pronta",
        
        // Advanced Simulator
        advancedSimulatorTitle: "🔥 Simulatore di Attacco Avanzato",
        advancedSimulatorWarning: "SIMULAZIONE AVANZATA - Solo scopi educativi",
        advancedTestPassword: "Password Target",
        advancedPasswordPlaceholder: "Inserisci password per simulare attacco avanzato...",
        advancedAttackType: "Metodo di Attacco",
        dictionaryAttack: "Attacco Dizionario (rockyou.txt + regole)",
        bruteForceAttack: "Forza Bruta (Incrementale)",
        hybridAttack: "Attacco Ibrido (Dizionario + mutazioni)",
        patternAttack: "Attacco Pattern (Sequenze comuni)",
        launchAdvancedAttack: "🚀 Lancia Attacco Avanzato",
        stopAttack: "⏹️ Ferma Attacco",
        attackInProgress: "🔥 Attacco in Corso",
        attackPreview: "⚡ Anteprima Attacco",
        estimatedTime: "Tempo Stimato",
        attackSpeed: "Velocità Attacco",
        successProbability: "Probabilità Successo",
        currentAttempt: "Tentativo Corrente",
        attackLog: "Registro Attacco",
        
        // Attack Methods Comparison
        comparisonTitle: "📊 Confronto Metodi di Attacco",
        dictAttackTitle: "🦊 Attacco Dizionario",
        dictAttackDesc: "Usa password comuni + regole di mutazione",
        dictAttackSpeed: "⚡ Velocità: 1M/sec",
        dictAttackBest: "🎯 Migliore per: Password comuni",
        bruteForceTitle: "💥 Forza Bruta",
        bruteForceDesc: "Prova tutte le combinazioni di caratteri",
        bruteForceSpeed: "⚡ Velocità: 50K/sec",
        bruteForceBest: "🎯 Migliore per: Password corte",
        hybridTitle: "🧬 Attacco Ibrido",
        hybridDesc: "Dizionario + mutazioni intelligenti",
        hybridSpeed: "⚡ Velocità: 300K/sec",
        hybridBest: "🎯 Migliore per: Pattern misti",
        patternTitle: "🎯 Attacco Pattern",
        patternDesc: "Sequenze comuni e pattern umani",
        patternSpeed: "⚡ Velocità: 2M/sec",
        patternBest: "🎯 Migliore per: Password umane",
        
        // Results
        resultsTitle: "Risultati Tempi di Cracking",
        second: "secondo",
        minutes: "minuti",
        hours: "ore",
        years: "anni",
        
        // Solutions
        solutionsTitle: "Migliori Pratiche e Soluzioni",
        forUsers: "Per Utenti",
        practice1: "Usa password di 12+ caratteri",
        practice2: "Combina lunghezza + complessità",
        practice3: "Abilita Autenticazione Multi-Factor (MFA)",
        practice4: "Usa gestori password",
        practice5: "Mai riutilizzare password",
        
        forOrganizations: "Per Organizzazioni",
        org1: "Implementa politiche password",
        org2: "Formazione sicurezza regolare",
        org3: "Monitora database violazioni",
        org4: "Usa gestori password aziendali",
        org5: "Conduci audit regolari",
        
        technicalSolutions: "Soluzioni Tecniche",
        tech1: "Limitazione tentativi login",
        tech2: "Politiche blocco account",
        tech3: "Misuratori forza password",
        tech4: "Rilevamento password violate",
        tech5: "Autenticazione biometrica",
        
        // About
        aboutTitle: "Informazioni sullo Sviluppatore",
        devTitle: "Informatica e Sicurezza delle Informazioni",
        skill1: "Cybersecurity",
        skill2: "Sviluppo Web",
        skill3: "Penetration Testing",
        skill4: "Sicurezza di Rete",
        skill5: "JavaScript",
        skill6: "Python",
        devPassion: "Appassionato di costruire futuri digitali sicuri ed educare altri su minacce e prevenzione nella cybersecurity.",
        statLines: "Righe di Codice",
        statSections: "Sezioni Interattive",
        statSecure: "Sicuro Lato Client",
        
        // Footer
        projectName: "Password Sotto Pressione - Progetto di Ricerca in Cybersecurity",
        
        // Christmas Eggs
        santaMessage: `🎅 Babbo Natale dice: "Questa password è prevedibile come il mio percorso la vigilia di Natale!"`,
        christmasMessage: "🎄 Buon Natale! Spero che non ti hackerino durante le feste con questa password.",
        presentMessage: "🎁 Questa password è un regalo per gli hacker!",
        futureMessage: "🔮 Neanche nel 2025 questa password sarà sicura!",
        reindeerMessage: "🦌 Questa password è più debole del naso di Rudolph!",
        snowmanMessage: "⛄ Questa password si scioglierà più velocemente di un pupazzo di neve!",
        commonMessage: "⚠️ Questa è una delle password più comuni al mondo!",
        weakMessage: "💀 Questa password è un suicidio di sicurezza!",
        adminMessage: "🚨 'admin' è la parola preferita degli hacker!",
        letmeinMessage: "🔓 'letmein' invita letteralmente gli hacker!",
        winterMessage: "❄️ Questa password è fragile come il ghiaccio invernale!",
        newyearMessage: "🎆 Anno nuovo, stessa password debole? È ora di cambiare!"
    }
};
