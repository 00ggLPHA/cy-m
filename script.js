// Global Variables
let currentSection = 'home';
let isDarkMode = false;
let toolData = {};
let isMobileMenuOpen = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadToolData();
    setupEventListeners();
    startAnimations();
    setupMobileNavigation();
    try { document.querySelectorAll('img').forEach(img => { if (!img.loading) img.loading = 'lazy'; }); } catch(e){}
    initBackToTop();
    initDatabase();
    initDynamicBackgrounds();
    initComprehensiveTools();
});

// Initialize the application
function initializeApp() {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        toggleTheme();
    }

    // Show home section by default
    showSection('home');

    // Initialize counter animations
    animateCounters();
    animateAchievementCounters();

    // Setup random background changes
    setupRandomBackground();

    
}

// Load tool data
function loadToolData() {
    toolData = {
        nmap: {
            name: 'nMap',
            description: 'أداة مسح الشبكات واكتشاف الخدمات',
            features: ['مسح الشبكات', 'اكتشاف الخدمات', 'تحليل المنافذ'],
            tutorial: `
                <h4>ما هو nMap؟</h4>
                <p>nMap (Network Mapper) هي أداة مفتوحة المصدر لاستكشاف الشبكات ومسح الأمان. تُستخدم لاكتشاف المضيفين والخدمات على شبكة الكمبيوتر.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>مسح الشبكات المحلية والبعيدة</li>
                    <li>اكتشاف الخدمات المفتوحة</li>
                    <li>تحديد أنظمة التشغيل</li>
                    <li>كشف الثغرات الأمنية</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># مسح شبكة محلية<br>
                    nmap -sn 192.168.1.0/24<br><br>
                    # مسح منفذ معين<br>
                    nmap -p 80,443 target.com<br><br>
                    # مسح شامل مع كشف نظام التشغيل<br>
                    nmap -A target.com</code>
                </div>
            `,
            image: 'assets/images/nmap-demo.png'
        },
        wireshark: {
            name: 'Wireshark',
            description: 'تحليل حركة الشبكة وفحص الحزم',
            features: ['تحليل الشبكة', 'فحص الحزم', 'مراقبة الحركة'],
            tutorial: `
                <h4>ما هو Wireshark؟</h4>
                <p>Wireshark هو محلل بروتوكولات الشبكة مفتوح المصدر. يُستخدم لفحص حركة البيانات على الشبكة في الوقت الفعلي.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>تحليل حركة الشبكة</li>
                    <li>كشف الهجمات الأمنية</li>
                    <li>تشخيص مشاكل الشبكة</li>
                    <li>مراقبة الأداء</li>
                </ul>
                
                <h4>نصائح للاستخدام:</h4>
                <div class="code-block">
                    <code># فلاتر مفيدة:<br>
                    http - عرض حركة HTTP فقط<br>
                    tcp.port == 80 - حركة المنفذ 80<br>
                    ip.addr == 192.168.1.1 - عنوان IP محدد</code>
                </div>
            `,
            image: 'assets/images/wireshark-demo.png'
        },
        metasploit: {
            name: 'Metasploit',
            description: 'إطار عمل لاختبار الاختراق',
            features: ['اختبار الاختراق', 'استغلال الثغرات', 'تطوير الثغرات'],
            tutorial: `
                <h4>ما هو Metasploit؟</h4>
                <p>Metasploit هو إطار عمل مفتوح المصدر لاختبار الاختراق وتطوير الثغرات. يحتوي على مجموعة شاملة من الأدوات لاختبار الأمان.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>اختبار الاختراق</li>
                    <li>استغلال الثغرات</li>
                    <li>تطوير الثغرات</li>
                    <li>اختبار الدفاعات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># تشغيل Metasploit<br>
                    msfconsole<br><br>
                    # البحث عن ثغرة<br>
                    search eternalblue<br><br>
                    # استخدام ثغرة<br>
                    use exploit/windows/smb/ms17_010_eternalblue</code>
                </div>
            `,
            image: 'assets/images/metasploit-demo.png'
        },
        burp: {
            name: 'Burp Suite',
            description: 'اختبار أمان تطبيقات الويب',
            features: ['اختبار الويب', 'تحليل الطلبات', 'كشف الثغرات'],
            tutorial: `
                <h4>ما هو Burp Suite؟</h4>
                <p>Burp Suite هو منصة شاملة لاختبار أمان تطبيقات الويب. يتضمن أدوات متعددة لتحليل واختبار تطبيقات الويب.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>اختبار أمان تطبيقات الويب</li>
                    <li>تحليل طلبات HTTP</li>
                    <li>كشف ثغرات OWASP Top 10</li>
                    <li>اختبار APIs</li>
                </ul>
                
                <h4>المكونات الرئيسية:</h4>
                <div class="code-block">
                    <code>Proxy - اعتراض الطلبات<br>
                    Scanner - مسح الثغرات<br>
                    Intruder - هجمات القوة الغاشمة<br>
                    Repeater - إعادة إرسال الطلبات</code>
                </div>
            `,
            image: 'assets/images/burp-demo.png'
        },
        john: {
            name: 'John the Ripper',
            description: 'كسر كلمات المرور',
            features: ['كسر كلمات المرور', 'هجمات القاموس', 'هجمات القوة الغاشمة'],
            tutorial: `
                <h4>ما هو John the Ripper؟</h4>
                <p>John the Ripper هو أداة مفتوحة المصدر لكسر كلمات المرور. تدعم العديد من خوارزميات التشفير وتقنيات الهجوم.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>كسر كلمات المرور</li>
                    <li>هجمات القاموس</li>
                    <li>هجمات القوة الغاشمة</li>
                    <li>اختبار قوة كلمات المرور</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># كسر كلمة مرور<br>
                    john password.txt<br><br>
                    # استخدام قاموس<br>
                    john --wordlist=dictionary.txt password.txt<br><br>
                    # عرض النتائج<br>
                    john --show password.txt</code>
                </div>
            `,
            image: 'assets/images/john-demo.png'
        },
        aircrack: {
            name: 'Aircrack-ng',
            description: 'اختبار أمان الشبكات اللاسلكية',
            features: ['الشبكات اللاسلكية', 'كسر WEP/WPA', 'تحليل WiFi'],
            tutorial: `
                <h4>ما هو Aircrack-ng؟</h4>
                <p>Aircrack-ng هو مجموعة أدوات لاختبار أمان الشبكات اللاسلكية. يتضمن أدوات لمراقبة الشبكات وكسر التشفير.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>مراقبة الشبكات اللاسلكية</li>
                    <li>كسر تشفير WEP/WPA</li>
                    <li>تحليل حركة WiFi</li>
                    <li>اختبار أمان الشبكات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># مراقبة الشبكات<br>
                    airodump-ng wlan0<br><br>
                    # كسر WEP<br>
                    aircrack-ng -b BSSID capture.cap<br><br>
                    # كسر WPA<br>
                    aircrack-ng -w wordlist.txt capture.cap</code>
                </div>
            `,
            image: 'assets/images/aircrack-demo.png'
        },
        zap: {
            name: 'OWASP ZAP',
            description: 'أداة مفتوحة المصدر لاختبار أمان الويب',
            features: ['مفتوح المصدر', 'اختبار الويب', 'كشف الثغرات'],
            tutorial: `
                <h4>ما هو OWASP ZAP؟</h4>
                <p>OWASP ZAP (Zed Attack Proxy) هو أداة مفتوحة المصدر لاختبار أمان تطبيقات الويب. مطور من قبل OWASP Foundation.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>اختبار أمان تطبيقات الويب</li>
                    <li>كشف ثغرات OWASP Top 10</li>
                    <li>اختبار APIs</li>
                    <li>تحليل حركة HTTP/HTTPS</li>
                </ul>
                
                <h4>الميزات الرئيسية:</h4>
                <div class="code-block">
                    <code>Automated Scanner - مسح تلقائي<br>
                    Manual Testing - اختبار يدوي<br>
                    API Testing - اختبار APIs<br>
                    CI/CD Integration - تكامل CI/CD</code>
                </div>
            `,
            image: 'assets/images/zap-demo.png'
        },
        sqlmap: {
            name: 'SQLMap',
            description: 'كشف واستغلال ثغرات SQL Injection',
            features: ['SQL Injection', 'قواعد البيانات', 'استغلال الثغرات'],
            tutorial: `
                <h4>ما هو SQLMap؟</h4>
                <p>SQLMap هو أداة مفتوحة المصدر لكشف واستغلال ثغرات SQL Injection. تدعم العديد من قواعد البيانات وأنواع الهجمات.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>كشف ثغرات SQL Injection</li>
                    <li>استغلال الثغرات</li>
                    <li>استخراج البيانات</li>
                    <li>اختبار قواعد البيانات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># كشف ثغرة<br>
                    sqlmap -u "http://target.com/page?id=1"<br><br>
                    # استخراج البيانات<br>
                    sqlmap -u "http://target.com/page?id=1" --dbs<br><br>
                    # كسر كلمة مرور<br>
                    sqlmap -u "http://target.com/page?id=1" --passwords</code>
                </div>
            `,
            image: 'assets/images/sqlmap-demo.png'
        },
        hydra: {
            name: 'Hydra',
            description: 'هجمات القوة الغاشمة على الخدمات',
            features: ['القوة الغاشمة', 'كسر كلمات المرور', 'هجمات متعددة'],
            tutorial: `
                <h4>ما هو Hydra؟</h4>
                <p>Hydra هو أداة مفتوحة المصدر لهجمات القوة الغاشمة على الخدمات المختلفة. تدعم العديد من البروتوكولات والخدمات.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>هجمات القوة الغاشمة</li>
                    <li>كسر كلمات المرور</li>
                    <li>اختبار قوة المصادقة</li>
                    <li>اختبار الخدمات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># هجوم على SSH<br>
                    hydra -l admin -P passwords.txt ssh://target.com<br><br>
                    # هجوم على HTTP<br>
                    hydra -l admin -P passwords.txt http://target.com/login<br><br>
                    # هجوم على FTP<br>
                    hydra -l admin -P passwords.txt ftp://target.com</code>
                </div>
            `,
            image: 'assets/images/hydra-demo.png'
        },
        nikto: {
            name: 'Nikto',
            description: 'مسح خوادم الويب للثغرات',
            features: ['مسح الويب', 'كشف الثغرات', 'فحص الخوادم'],
            tutorial: `
                <h4>ما هو Nikto؟</h4>
                <p>Nikto هو أداة مفتوحة المصدر لمسح خوادم الويب للثغرات الأمنية. يحتوي على قاعدة بيانات شاملة من الثغرات المعروفة.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>مسح خوادم الويب</li>
                    <li>كشف الثغرات المعروفة</li>
                    <li>فحص إعدادات الخادم</li>
                    <li>اختبار أمان الويب</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># مسح أساسي<br>
                    nikto -h target.com<br><br>
                    # مسح شامل<br>
                    nikto -h target.com -C all<br><br>
                    # مسح مع SSL<br>
                    nikto -h target.com -ssl</code>
                </div>
            `,
            image: 'assets/images/nikto-demo.png'
        },
        nessus: {
            name: 'Nessus',
            description: 'مسح الثغرات الأمنية',
            features: ['مسح الثغرات', 'تقييم المخاطر', 'تقارير مفصلة'],
            tutorial: `
                <h4>ما هو Nessus؟</h4>
                <p>Nessus هو أداة مسح الثغرات الأمنية من Tenable. يُستخدم لتقييم المخاطر الأمنية وإنشاء تقارير مفصلة.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>مسح الثغرات الأمنية</li>
                    <li>تقييم المخاطر</li>
                    <li>إنشاء التقارير</li>
                    <li>مراقبة الأمان</li>
                </ul>
                
                <h4>الميزات الرئيسية:</h4>
                <div class="code-block">
                    <code>Vulnerability Scanning - مسح الثغرات<br>
                    Compliance Checking - فحص الامتثال<br>
                    Configuration Assessment - تقييم الإعدادات<br>
                    Malware Detection - كشف البرمجيات الخبيثة</code>
                </div>
            `,
            image: 'assets/images/nessus-demo.png'
        },
        maltego: {
            name: 'Maltego',
            description: 'جمع المعلومات والاستخبارات',
            features: ['جمع المعلومات', 'الاستخبارات', 'التحليل البصري'],
            tutorial: `
                <h4>ما هو Maltego؟</h4>
                <p>Maltego هو أداة لجمع المعلومات والاستخبارات. يُستخدم لتحليل العلاقات بين البيانات وإنشاء خرائط بصرية.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>جمع المعلومات</li>
                    <li>تحليل العلاقات</li>
                    <li>إنشاء الخرائط البصرية</li>
                    <li>الاستخبارات</li>
                </ul>
                
                <h4>أنواع البيانات:</h4>
                <div class="code-block">
                    <code>Domain Names - أسماء النطاقات<br>
                    IP Addresses - عناوين IP<br>
                    Email Addresses - عناوين البريد<br>
                    Social Media - وسائل التواصل</code>
                </div>
            `,
            image: 'assets/images/maltego-demo.png'
        },
        cobalt: {
            name: 'Cobalt Strike',
            description: 'محاكاة التهديدات المتقدمة',
            features: ['محاكاة التهديدات', 'الاختراق المتقدم', 'التحكم عن بعد'],
            tutorial: `
                <h4>ما هو Cobalt Strike؟</h4>
                <p>Cobalt Strike هو منصة لمحاكاة التهديدات المتقدمة واختبار الاختراق. يُستخدم من قبل فرق الأمان المحترفة.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>محاكاة التهديدات</li>
                    <li>اختبار الاختراق</li>
                    <li>التحكم عن بعد</li>
                    <li>تطوير الثغرات</li>
                </ul>
                
                <h4>المكونات الرئيسية:</h4>
                <div class="code-block">
                    <code>Team Server - خادم الفريق<br>
                    Beacon - عميل التحكم<br>
                    Malleable C2 - تحكم مرن<br>
                    Aggressor Script - سكريبت العدوان</code>
                </div>
            `,
            image: 'assets/images/cobalt-demo.png'
        },
        ghidra: {
            name: 'Ghidra',
            description: 'عكس هندسة البرمجيات',
            features: ['عكس الهندسة', 'تحليل البرمجيات', 'مفتوح المصدر'],
            tutorial: `
                <h4>ما هو Ghidra؟</h4>
                <p>Ghidra هو أداة مفتوحة المصدر لعكس هندسة البرمجيات من NSA. يُستخدم لتحليل البرمجيات وفهم كيفية عملها.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>عكس هندسة البرمجيات</li>
                    <li>تحليل البرمجيات الخبيثة</li>
                    <li>فهم الكود</li>
                    <li>تطوير الثغرات</li>
                </ul>
                
                <h4>الميزات الرئيسية:</h4>
                <div class="code-block">
                    <code>Disassembler - فك التجميع<br>
                    Decompiler - فك التجميع<br>
                    Scripting - البرمجة<br>
                    Collaboration - التعاون</code>
                </div>
            `,
            image: 'assets/images/ghidra-demo.png'
        },
        volatility: {
            name: 'Volatility',
            description: 'تحليل ذاكرة النظام',
            features: ['تحليل الذاكرة', 'التحقيق الجنائي', 'كشف البرمجيات الخبيثة'],
            tutorial: `
                <h4>ما هو Volatility؟</h4>
                <p>Volatility هو إطار عمل مفتوح المصدر لتحليل ذاكرة النظام. يُستخدم في التحقيق الجنائي الرقمي وكشف البرمجيات الخبيثة.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>تحليل ذاكرة النظام</li>
                    <li>التحقيق الجنائي</li>
                    <li>كشف البرمجيات الخبيثة</li>
                    <li>تحليل الهجمات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># عرض العمليات<br>
                    volatility -f memory.dump --profile=Win7SP1 pslist<br><br>
                    # عرض الشبكة<br>
                    volatility -f memory.dump --profile=Win7SP1 netscan<br><br>
                    # كشف البرمجيات الخبيثة<br>
                    volatility -f memory.dump --profile=Win7SP1 malfind</code>
                </div>
            `,
            image: 'assets/images/volatility-demo.png'
        }
    };
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });

    // Tool cards
    document.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Practical cards
    document.querySelectorAll('.practical-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateY(5deg)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateY(0deg)';
        });
    });

    // Developer card
    const developerCard = document.querySelector('.developer-card');
    if (developerCard) {
        developerCard.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        developerCard.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }

    // Modal close
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeToolModal();
            closeKaliModal();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeToolModal();
            closeKaliModal();
        }
    });
}

// Show section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;

        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Scroll to top
        window.scrollTo(0, 0);

        // Trigger animations
        triggerSectionAnimations(sectionId);
    }
}

// Scroll to section
function scrollToSection(sectionId) {
    showSection(sectionId);
}

// Toggle theme
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');

    // Update theme toggle icon
    const themeIcon = document.querySelector('.theme-toggle i');
    if (themeIcon) {
        themeIcon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Toggle menu (for mobile)
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Open tool modal
function openToolModal(toolId) {
    const modal = document.getElementById('toolModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');

    if (toolData[toolId]) {
        const tool = toolData[toolId];
        modalTitle.textContent = tool.name;
        modalContent.innerHTML = tool.tutorial;
        modal.style.display = 'block';

        // Add fade in animation
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }
}

// Close tool modal
function closeToolModal() {
    const modal = document.getElementById('toolModal');
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// Open Kali video modal
function openKaliVideo() {
    const modal = document.getElementById('kaliModal');
    const video = document.getElementById('kaliVideo');

    // Random Kali Linux installation video
    const videos = [
        'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder - replace with actual Kali videos
        'https://www.youtube.com/embed/dQw4w9WgXcQ',
        'https://www.youtube.com/embed/dQw4w9WgXcQ'
    ];

    const randomVideo = videos[Math.floor(Math.random() * videos.length)];
    video.src = randomVideo;

    modal.style.display = 'block';

    // Add fade in animation
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

// Close Kali modal
function closeKaliModal() {
    const modal = document.getElementById('kaliModal');
    const video = document.getElementById('kaliVideo');

    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
        video.src = ''; // Stop video
    }, 300);
}

// Terminal functionality
let terminalHistory = [];
let terminalHistoryIndex = -1;

// Execute terminal command
function executeCommand(command) {
    const terminalOutput = document.getElementById('terminalOutput');
    const terminalInput = document.getElementById('terminalInput');

    // Add command to history
    terminalHistory.push(command);
    terminalHistoryIndex = terminalHistory.length;

    // Add command to output
    const commandLine = document.createElement('div');
    commandLine.className = 'terminal-line';
    commandLine.innerHTML = `
        <span class="prompt">root@kali:~#</span>
        <span class="command">${command}</span>
    `;
    terminalOutput.appendChild(commandLine);

    // Execute command and show result
    setTimeout(() => {
        const result = getCommandResult(command);
        const resultLine = document.createElement('div');
        resultLine.className = 'terminal-line';
        resultLine.innerHTML = `
            <span class="command">${result}</span>
        `;
        terminalOutput.appendChild(resultLine);

        // Scroll to bottom
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }, 500);

    // Clear input
    terminalInput.value = '';
}

// Get command result
function getCommandResult(command) {
    const commands = {
        'nmap --help': 'Nmap 7.94 ( https://nmap.org )\nUsage: nmap [Scan Type(s)] [Options] {target specification}\nTARGET SPECIFICATION:\n  Can pass hostnames, IP addresses, networks, etc.\n  Ex: scanme.nmap.org, microsoft.com/24, 192.168.0.1; 10.0.0-255.1-254',
        'whoami': 'root',
        'pwd': '/root',
        'ls -la': 'total 48\ndrwxr-xr-x  3 root root 4096 Jan 15 10:30 .\ndrwxr-xr-x 18 root root 4096 Jan 15 10:30 ..\n-rw-r--r--  1 root root 3106 Jan 15 10:30 .bashrc\n-rw-r--r--  1 root root  148 Jan 15 10:30 .profile',
        'ifconfig': 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 192.168.1.100  netmask 255.255.255.0  broadcast 192.168.1.255\n        inet6 fe80::a00:27ff:fe4e:66a1  prefixlen 64  scopeid 0x20<link>',
        'netstat -tuln': 'Active Internet connections (only servers)\nProto Recv-Q Send-Q Local Address           Foreign Address         State\ntcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN\ntcp        0      0 127.0.0.1:3306          0.0.0.0:*               LISTEN',
        'ps aux': 'USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot         1  0.0  0.1  77616  8584 ?        Ss   10:30   0:01 /sbin/init\nroot         2  0.0  0.0      0     0 ?        S    10:30   0:00 [kthreadd]',
        'uname -a': 'Linux kali 6.1.0-kali5-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.15-1kali1 (2023-04-03) x86_64 GNU/Linux',
        'help': 'Available commands:\nnmap, whoami, pwd, ls, ifconfig, netstat, ps, uname\nType any command to see simulated output.'
    };

    return commands[command] || `Command '${command}' not found. Type 'help' for available commands.`;
}

// Terminal input handling
document.addEventListener('DOMContentLoaded', function() {
    const terminalInput = document.getElementById('terminalInput');
    if (terminalInput) {
        terminalInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const command = this.value.trim();
                if (command) {
                    executeCommand(command);
                }
            }
        });

        // History navigation
        terminalInput.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (terminalHistoryIndex > 0) {
                    terminalHistoryIndex--;
                    this.value = terminalHistory[terminalHistoryIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (terminalHistoryIndex < terminalHistory.length - 1) {
                    terminalHistoryIndex++;
                    this.value = terminalHistory[terminalHistoryIndex];
                } else {
                    terminalHistoryIndex = terminalHistory.length;
                    this.value = '';
                }
            }
        });
    }
});

// Lab functions
function startVulnerabilityLab() {
    showLabModal('مختبر الثغرات', `
        <div class="lab-step">
            <h4>الخطوة 1: اكتشاف الثغرات</h4>
            <p>سنستخدم nmap لاكتشاف الثغرات في الهدف</p>
            <div class="lab-command">nmap -sV -sC target.com</div>
            <div class="lab-result">Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for target.com (192.168.1.50)\nHost is up (0.001s latency).\nPORT     STATE SERVICE VERSION\n80/tcp   open  http    Apache httpd 2.4.41\n443/tcp  open  ssl/http Apache httpd 2.4.41</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 2: تحليل الثغرات</h4>
            <p>تحليل النتائج وتحديد الثغرات المحتملة</p>
            <div class="lab-command">nikto -h target.com</div>
            <div class="lab-result">- Nikto v2.1.6\n- Target IP: 192.168.1.50\n- Target Hostname: target.com\n- Target Port: 80\n- Start Time: 2024-01-15 10:30:00</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 3: استغلال الثغرات</h4>
            <p>استخدام Metasploit لاستغلال الثغرات المكتشفة</p>
            <div class="lab-command">msfconsole -q</div>
            <div class="lab-result">msf6 > use exploit/multi/http/apache_struts2_content_type\nmsf6 exploit(multi/http/apache_struts2_content_type) > set RHOSTS target.com\nmsf6 exploit(multi/http/apache_struts2_content_type) > exploit</div>
        </div>
    `);
}

function startNetworkLab() {
    showLabModal('مختبر تحليل الشبكة', `
        <div class="lab-step">
            <h4>الخطوة 1: مراقبة حركة الشبكة</h4>
            <p>استخدام Wireshark لمراقبة حركة الشبكة</p>
            <div class="lab-command">wireshark -i eth0</div>
            <div class="lab-result">Capturing on 'eth0'\nFile: /tmp/wireshark_eth0_20240115_103000.pcap\nPackets captured: 1,234\nPackets displayed: 1,234</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 2: تحليل الحزم</h4>
            <p>تحليل حزم HTTP و HTTPS</p>
            <div class="lab-command">tshark -r capture.pcap -Y "http"</div>
            <div class="lab-result">1   0.000000 192.168.1.100 -> 192.168.1.1 HTTP GET /index.html HTTP/1.1\n2   0.001234 192.168.1.1 -> 192.168.1.100 HTTP HTTP/1.1 200 OK</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 3: كشف التهديدات</h4>
            <p>استخدام Snort لكشف التهديدات</p>
            <div class="lab-command">snort -c /etc/snort/snort.conf -r capture.pcap</div>
            <div class="lab-result">[**] [1:1000001:1] Suspicious traffic detected [**]\n[Classification: Attempted Information Leak] [Priority: 2]</div>
        </div>
    `);
}

function startPentestLab() {
    showLabModal('مختبر اختبار الاختراق', `
        <div class="lab-step">
            <h4>الخطوة 1: جمع المعلومات</h4>
            <p>جمع المعلومات عن الهدف</p>
            <div class="lab-command">theHarvester -d target.com -b google</div>
            <div class="lab-result">[*] Target: target.com\n[*] Searching Google.\n[*] No results found.</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 2: مسح الثغرات</h4>
            <p>مسح شامل للثغرات</p>
            <div class="lab-command">nmap -A -T4 target.com</div>
            <div class="lab-result">Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for target.com\nHost is up (0.001s latency).\nNot shown: 998 closed ports\nPORT   STATE SERVICE VERSION\n80/tcp open  http    Apache httpd 2.4.41</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 3: استغلال الثغرات</h4>
            <p>استغلال الثغرات المكتشفة</p>
            <div class="lab-command">msfconsole -q -x "use exploit/windows/smb/ms17_010_eternalblue; set RHOSTS target.com; exploit"</div>
            <div class="lab-result">[*] Started reverse TCP handler on 192.168.1.100:4444\n[*] Sending stage (175174 bytes) to 192.168.1.50\n[*] Meterpreter session 1 opened</div>
        </div>
    `);
}

function startDatabaseLab() {
    showLabModal('مختبر أمان قواعد البيانات', `
        <div class="lab-step">
            <h4>الخطوة 1: اكتشاف قواعد البيانات</h4>
            <p>البحث عن قواعد البيانات المكشوفة</p>
            <div class="lab-command">nmap -p 3306,5432,1433 target.com</div>
            <div class="lab-result">Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for target.com\n3306/tcp open  mysql   MySQL 5.7.30\n5432/tcp open  postgresql PostgreSQL DB 12.4</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 2: اختبار SQL Injection</h4>
            <p>اختبار ثغرات SQL Injection</p>
            <div class="lab-command">sqlmap -u "http://target.com/page?id=1" --dbs</div>
            <div class="lab-result">[*] starting at 10:30:00\n[10:30:01] [INFO] testing connection to the target URL\n[10:30:02] [INFO] testing if the target URL content is stable\n[10:30:03] [INFO] target URL content is stable</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 3: استخراج البيانات</h4>
            <p>استخراج البيانات من قاعدة البيانات</p>
            <div class="lab-command">sqlmap -u "http://target.com/page?id=1" -D database_name --tables</div>
            <div class="lab-result">Database: database_name\n[4 tables]\n+----------+\n| users    |\n| products |\n| orders   |\n| admin    |\n+----------+</div>
        </div>
    `);
}

// Show lab modal
function showLabModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'lab-modal';
    modal.innerHTML = `
        <div class="lab-modal-content">
            <div class="lab-header">
                <h3>${title}</h3>
                <span class="lab-close" onclick="closeLabModal()">&times;</span>
            </div>
            <div class="lab-body">
                ${content}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'block';

    // Add fade in animation
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

// Close lab modal
function closeLabModal() {
    const modal = document.querySelector('.lab-modal');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Courses functionality
function purchaseCourse(courseType) {
    if (courseType === 'premium') {
        showNotification('success', 'تم إضافة دورة أقوى 10 أدوات إلى سلة التسوق - $5');
    } else {
        showNotification('info', 'يرجى اختيار الأدوات المطلوبة أولاً');
    }
}

function purchaseSelectedTools() {
    const selectedTools = document.querySelectorAll('.tool-option input[type="checkbox"]:checked');
    if (selectedTools.length === 0) {
        showNotification('warning', 'يرجى اختيار أداة واحدة على الأقل');
        return;
    }

    const totalPrice = selectedTools.length;
    showNotification('success', `تم إضافة ${selectedTools.length} أداة إلى سلة التسوق - $${totalPrice}`);
}

function requestCustomCourse() {
    const topic = document.getElementById('courseTopic').value;
    const duration = document.getElementById('courseDuration').value;
    const level = document.getElementById('courseLevel').value;
    const description = document.getElementById('courseDescription').value;

    if (!topic || !description) {
        showNotification('warning', 'يرجى ملء جميع الحقول المطلوبة');
        return;
    }

    showNotification('success', 'تم إرسال طلب الدورة المخصصة بنجاح! سنتواصل معك قريباً');

    // Clear form
    document.getElementById('courseTopic').value = '';
    document.getElementById('courseDescription').value = '';
}

// Development functionality
function submitSuggestion() {
    const title = document.getElementById('suggestionTitle').value;
    const category = document.getElementById('suggestionCategory').value;
    const description = document.getElementById('suggestionDescription').value;
    const priority = document.getElementById('suggestionPriority').value;

    if (!title || !description) {
        showNotification('warning', 'يرجى ملء جميع الحقول المطلوبة');
        return;
    }

    showNotification('success', 'تم إرسال اقتراحك بنجاح! شكراً لك على المساهمة في تطوير الموقع');

    // Clear form
    document.getElementById('suggestionTitle').value = '';
    document.getElementById('suggestionDescription').value = '';
}

// Customer Service functionality
let chatMessages = [];

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    addMessage(message, 'user');
    input.value = '';

    // Simulate bot response
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, 'bot');
    }, 1000);
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-SA', {
        hour: '2-digit',
        minute: '2-digit'
    });

    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${sender === 'bot' ? 'robot' : 'user'}"></i>
        </div>
        <div class="message-content">
            <p>${text}</p>
            <div class="message-time">${timeString}</div>
        </div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(userMessage) {
    const responses = {
        // الأمن السيبراني
        'nmap': 'nMap هي أداة مسح الشبكات الأكثر شهرة. يمكنك استخدامها لاكتشاف المضيفين والخدمات المفتوحة. مثال: `nmap -sn 192.168.1.0/24`',
        'wireshark': 'Wireshark هو محلل بروتوكولات الشبكة. يساعدك في تحليل حركة البيانات واكتشاف التهديدات. تأكد من تشغيله كمدير.',
        'metasploit': 'Metasploit هو إطار عمل لاختبار الاختراق. يحتوي على آلاف الثغرات الجاهزة للاستخدام. ابدأ بـ `msfconsole`',
        'أدوات': 'أفضل أدوات الأمن السيبراني تشمل: nMap, Wireshark, Metasploit, Burp Suite, John the Ripper, Aircrack-ng, OWASP ZAP, SQLMap, Hydra, Nikto',
        'بداية': 'لبدء رحلتك في الأمن السيبراني: 1) تعلم أساسيات الشبكات 2) ابدأ بـ Kali Linux 3) تعلم nMap و Wireshark 4) تدرب على منصات مثل TryHackMe',
        'كالي': 'Kali Linux هو توزيعة لينكس مخصصة للأمن السيبراني. يحتوي على أكثر من 600 أداة مدمجة. يمكنك تثبيته على VirtualBox أو كـ Live USB',

        // البرمجة
        'برمجة': 'البرمجة هي عملية كتابة تعليمات للحاسوب. أشهر اللغات: Python, JavaScript, Java, C++, C#. ابدأ بـ Python للمبتدئين.',
        'python': 'Python لغة برمجة قوية وسهلة التعلم. مثالية للمبتدئين وللذكاء الاصطناعي. ابدأ بـ: print("Hello World")',
        'javascript': 'JavaScript لغة برمجة الويب. تستخدم في المواقع والتطبيقات. ابدأ بـ: console.log("Hello World")',
        'html': 'HTML لغة ترميز النصوص التشعبية. أساس بناء المواقع. ابدأ بـ: <h1>Hello World</h1>',
        'css': 'CSS لغة تنسيق صفحات الويب. تتحكم في الألوان والخطوط والتخطيط.',

        // التكنولوجيا
        'ذكاء اصطناعي': 'الذكاء الاصطناعي هو محاكاة الذكاء البشري في الآلات. يشمل التعلم الآلي، معالجة اللغة الطبيعية، والرؤية الحاسوبية.',
        'تعلم آلي': 'التعلم الآلي هو فرع من الذكاء الاصطناعي يتعلم من البيانات. يستخدم في التوصيات، التنبؤ، والتصنيف.',
        'بيانات': 'البيانات هي المعلومات الخام. تحليل البيانات يساعد في اتخاذ القرارات. استخدم Python و R للتحليل.',
        'شبكات': 'الشبكات تربط الأجهزة معاً. تعلم TCP/IP، DNS، HTTP، و HTTPS لفهم كيفية عمل الإنترنت.',

        // الحياة العامة
        'مرحبا': 'مرحباً! كيف يمكنني مساعدتك اليوم؟',
        'شكرا': 'العفو! سعيد بمساعدتك. هل لديك أسئلة أخرى؟',
        'كيف حالك': 'أنا بخير، شكراً لسؤالك! كيف يمكنني مساعدتك؟',
        'الوقت': `الوقت الحالي: ${new Date().toLocaleString('ar-SA')}`,
        'التاريخ': `التاريخ: ${new Date().toLocaleDateString('ar-SA')}`,

        // التعليم
        'تعلم': 'التعلم عملية مستمرة. ابدأ بالأساسيات، تدرب بانتظام، وابحث عن مشاريع عملية.',
        'دراسة': 'للدراسة الفعالة: حدد أهدافاً واضحة، نظم وقتك، استخدم تقنيات التكرار، واختبر نفسك.',
        'امتحان': 'للتحضير للامتحان: راجع المواد بانتظام، حل تمارين، احصل على قسط كافٍ من النوم، وتناول طعاماً صحياً.',

        // الصحة
        'صحة': 'للحفاظ على الصحة: تناول طعاماً صحياً، مارس الرياضة، احصل على قسط كافٍ من النوم، وتجنب التوتر.',
        'رياضة': 'الرياضة مهمة للصحة البدنية والعقلية. ابدأ بـ 30 دقيقة يومياً من المشي أو التمارين الخفيفة.',
        'نوم': 'النوم الكافي (7-9 ساعات) مهم للصحة والتركيز. تجنب الشاشات قبل النوم واتبع روتيناً منتظماً.',

        // العمل
        'عمل': 'للنجاح في العمل: كن منضبطاً، تعلم باستمرار، تواصل بفعالية، وكن إيجابياً.',
        'مهنة': 'لاختيار المهنة المناسبة: اكتشف مهاراتك، ابحث عن الفرص، تعلم المهارات المطلوبة، وابني شبكة علاقات.',
        'راتب': 'لزيادة الراتب: طور مهاراتك، احصل على شهادات، كن منتجاً، وابحث عن فرص أفضل.',

        // العلاقات
        'صداقة': 'الصداقة الحقيقية مبنية على الثقة والاحترام. كن صادقاً، استمع للآخرين، وادعم أصدقاءك.',
        'حب': 'الحب شعور جميل. امنحه الوقت، تواصل بصراحة، واعمل على بناء الثقة.',
        'عائلة': 'العائلة أهم شيء في الحياة. اقض وقتاً معهم، استمع لهم، وادعمهم في الأوقات الصعبة.',

        // المال
        'مال': 'لإدارة المال: ضع ميزانية، ادخر 20% من دخلك، استثمر بحكمة، وتجنب الديون غير الضرورية.',
        'استثمار': 'الاستثمار مهم لبناء الثروة. ابدأ مبكراً، تنوّع استثماراتك، واستثمر على المدى الطويل.',
        'ادخار': 'الادخار عادة مهمة. ابدأ بـ 10% من دخلك، ضع أهدافاً واضحة، واستخدم حسابات ادخار منفصلة.',

        // السفر
        'سفر': 'السفر يوسع الآفاق. خطط مسبقاً، تعلم عن الثقافات، وكن منفتحاً على التجارب الجديدة.',
        'سياحة': 'السياحة تجربة ممتعة. ابحث عن الوجهات، احجز مبكراً، وتعلم بعض الكلمات المحلية.',

        // الطعام
        'طعام': 'الطعام الصحي مهم للصحة. تناول الخضار والفواكه، قلل من السكر والملح، واشرب الماء بانتظام.',
        'طبخ': 'الطبخ مهارة مفيدة. ابدأ بالوصفات البسيطة، استخدم مكونات طازجة، وتجرب نكهات جديدة.',

        // الطقس
        'طقس': 'الطقس يؤثر على مزاجنا. تحقق من التوقعات، ارتد ملابس مناسبة، واستمتع بالطقس الجميل.',
        'مطر': 'المطر يجلب الحياة. استمتع بصوت المطر، ارتد ملابس دافئة، وكن حذراً على الطرق.',
        'شمس': 'الشمس مصدر الطاقة. استمتع بالطقس المشمس، لكن احم نفسك من الأشعة الضارة.',

        // الموسيقى
        'موسيقى': 'الموسيقى لغة عالمية. استمع لأنواع مختلفة، تعلم آلة موسيقية، وشارك الموسيقى مع الآخرين.',
        'أغنية': 'الأغاني تعبر عن المشاعر. ابحث عن الأغاني التي تحبها، تعلم كلماتها، وغن معها.',

        // الرياضة
        'كرة قدم': 'كرة القدم رياضة شعبية. شاهد المباريات، تعلم القواعد، ومارس اللعب مع الأصدقاء.',
        'سباحة': 'السباحة رياضة ممتازة. تحسن اللياقة البدنية، تقوي العضلات، وترفع المزاج.',

        // الكتب
        'كتاب': 'القراءة توسع العقل. اقرأ أنواعاً مختلفة من الكتب، انضم لنوادي القراءة، وشارك ما تقرأه.',
        'قراءة': 'القراءة عادة مفيدة. اقرأ 30 دقيقة يومياً، اختر كتباً متنوعة، واكتب ملاحظات.',

        // الأفلام
        'فيلم': 'الأفلام ترفيه وتعليم. شاهد أنواعاً مختلفة، ناقش الأفلام مع الأصدقاء، واكتب مراجعات.',
        'سينما': 'السينما تجربة ممتعة. اذهب مع الأصدقاء، جرب أنواعاً مختلفة، واستمتع بالعرض.',

        // الألعاب
        'لعبة': 'الألعاب ترفيه وتطوير مهارات. العب ألعاباً متنوعة، تعلم من الألعاب التعليمية، وشارك مع الأصدقاء.',
        'فيديو جيم': 'ألعاب الفيديو ممتعة ومفيدة. اختر ألعاباً مناسبة، لا تفرط في اللعب، وابحث عن الألعاب التعليمية.'
    };

    const lowerMessage = userMessage.toLowerCase();

    // البحث عن كلمات مفتاحية
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key.toLowerCase())) {
            return response;
        }
    }

    // إجابات عامة
    const generalResponses = [
        'هذا سؤال مثير للاهتمام! يمكنني مساعدتك في مواضيع مختلفة مثل الأمن السيبراني، البرمجة، التكنولوجيا، الصحة، التعليم، والعمل. ما الذي تريد معرفته بالضبط؟',
        'أفهم سؤالك. أنا هنا لمساعدتك في أي موضوع. يمكنني التحدث عن الأمن السيبراني، البرمجة، الحياة اليومية، الصحة، التعليم، أو أي شيء آخر. ما الذي يهمك؟',
        'سؤال جيد! أنا متخصص في الأمن السيبراني، لكن يمكنني أيضاً مساعدتك في مواضيع أخرى. أخبرني بما تريد معرفته وسأكون سعيداً لمساعدتك.',
        'أقدر سؤالك. أنا هنا لمساعدتك في أي شيء تحتاجه. سواء كان متعلقاً بالأمن السيبراني، التكنولوجيا، أو الحياة العامة. ما الذي تريد مناقشته؟',
        'هذا موضوع مهم. يمكنني مساعدتك في فهمه بشكل أفضل. أنا متخصص في الأمن السيبراني، لكن لدي معرفة في مواضيع أخرى أيضاً. ما الذي تريد معرفته؟'
    ];

    return generalResponses[Math.floor(Math.random() * generalResponses.length)];
}

function askQuestion(question) {
    document.getElementById('chatInput').value = question;
    sendMessage();
}

function clearChat() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = `
        <div class="message bot-message">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>مرحباً! أنا مساعدك في الأمن السيبراني. كيف يمكنني مساعدتك اليوم؟</p>
                <div class="message-time">الآن</div>
            </div>
        </div>
    `;
}

function toggleChat() {
    const chatContainer = document.querySelector('.chat-container');
    chatContainer.style.display = chatContainer.style.display === 'none' ? 'flex' : 'none';
}

// Settings functionality
function adjustBrightness(value) {
    document.body.style.filter = `brightness(${value}%)`;
    document.querySelector('#brightness + .value-display').textContent = value + '%';
}

function adjustContrast(value) {
    document.body.style.filter = `contrast(${value}%)`;
    document.querySelector('#contrast + .value-display').textContent = value + '%';
}

function setTheme(theme) {
    if (theme === 'light') {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    } else if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        // Auto theme based on system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        localStorage.setItem('theme', 'auto');
    }
}

function adjustFontSize(value) {
    document.documentElement.style.fontSize = value + 'px';
    document.querySelector('#fontSize + .value-display').textContent = value + 'px';
}

function changeFontFamily(font) {
    document.body.style.fontFamily = font;
}

function adjustLineHeight(value) {
    document.body.style.lineHeight = value;
    document.querySelector('#lineHeight + .value-display').textContent = value;
}

function setColorScheme(scheme) {
    const root = document.documentElement;

    switch (scheme) {
        case 'blue':
            root.style.setProperty('--primary-color', '#00d4ff');
            root.style.setProperty('--accent-color', '#4ecdc4');
            break;
        case 'green':
            root.style.setProperty('--primary-color', '#00ff88');
            root.style.setProperty('--accent-color', '#00d4aa');
            break;
        case 'purple':
            root.style.setProperty('--primary-color', '#9c27b0');
            root.style.setProperty('--accent-color', '#e91e63');
            break;
        case 'red':
            root.style.setProperty('--primary-color', '#f44336');
            root.style.setProperty('--accent-color', '#ff9800');
            break;
    }

    localStorage.setItem('colorScheme', scheme);
}

function toggleAnimations(enabled) {
    if (enabled) {
        document.body.classList.remove('no-animations');
    } else {
        document.body.classList.add('no-animations');
    }
    localStorage.setItem('animations', enabled);
}

function toggleSounds(enabled) {
    localStorage.setItem('sounds', enabled);
    showNotification('info', enabled ? 'تم تفعيل الأصوات' : 'تم إيقاف الأصوات');
}

function toggleNotifications(enabled) {
    localStorage.setItem('notifications', enabled);
    showNotification('info', enabled ? 'تم تفعيل الإشعارات' : 'تم إيقاف الإشعارات');
}

function resetSettings() {
    // Reset all settings to default
    document.getElementById('brightness').value = 100;
    document.getElementById('contrast').value = 100;
    document.getElementById('fontSize').value = 16;
    document.getElementById('fontFamily').value = 'Cairo';
    document.getElementById('lineHeight').value = 1.6;
    document.getElementById('animations').checked = true;
    document.getElementById('sounds').checked = false;
    document.getElementById('notifications').checked = true;

    // Apply defaults
    adjustBrightness(100);
    adjustContrast(100);
    adjustFontSize(16);
    changeFontFamily('Cairo');
    adjustLineHeight(1.6);
    setTheme('auto');
    setColorScheme('blue');
    toggleAnimations(true);

    showNotification('success', 'تم إعادة تعيين جميع الإعدادات');
}

function saveSettings() {
    const settings = {
        brightness: document.getElementById('brightness').value,
        contrast: document.getElementById('contrast').value,
        fontSize: document.getElementById('fontSize').value,
        fontFamily: document.getElementById('fontFamily').value,
        lineHeight: document.getElementById('lineHeight').value,
        animations: document.getElementById('animations').checked,
        sounds: document.getElementById('sounds').checked,
        notifications: document.getElementById('notifications').checked
    };

    localStorage.setItem('userSettings', JSON.stringify(settings));
    showNotification('success', 'تم حفظ الإعدادات بنجاح');
}

// Load saved settings
function loadSettings() {
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);

        document.getElementById('brightness').value = settings.brightness;
        document.getElementById('contrast').value = settings.contrast;
        document.getElementById('fontSize').value = settings.fontSize;
        document.getElementById('fontFamily').value = settings.fontFamily;
        document.getElementById('lineHeight').value = settings.lineHeight;
        document.getElementById('animations').checked = settings.animations;
        document.getElementById('sounds').checked = settings.sounds;
        document.getElementById('notifications').checked = settings.notifications;

        // Apply settings
        adjustBrightness(settings.brightness);
        adjustContrast(settings.contrast);
        adjustFontSize(settings.fontSize);
        changeFontFamily(settings.fontFamily);
        adjustLineHeight(settings.lineHeight);
        toggleAnimations(settings.animations);
    }

    // Load color scheme
    const colorScheme = localStorage.getItem('colorScheme');
    if (colorScheme) {
        setColorScheme(colorScheme);
    }
}

// Update total price for tools
document.addEventListener('DOMContentLoaded', function() {
    const toolCheckboxes = document.querySelectorAll('.tool-option input[type="checkbox"]');
    const totalPriceElement = document.getElementById('totalPrice');

    toolCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const selectedTools = document.querySelectorAll('.tool-option input[type="checkbox"]:checked');
            const totalPrice = selectedTools.length;
            totalPriceElement.textContent = totalPrice;
        });
    });

    // Load settings
    loadSettings();
});

// Animate counters
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    });
}

// Animate achievement counters
function animateAchievementCounters() {
    const achievementCounters = document.querySelectorAll('.achievement-number');
    
    achievementCounters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const duration = 2500; // 2.5 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number with decimals if needed
            if (target < 1) {
                counter.textContent = current.toFixed(1);
            } else {
                counter.textContent = Math.floor(current).toLocaleString('ar-SA');
            }
        }, 16);
    });
}

// Setup random background with dynamic text colors
function setupRandomBackground() {
    const backgrounds = [{
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #8e44ad 0%, #9b59b6 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        }
    ];

    setInterval(() => {
        const randomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)];
        document.body.style.background = randomBg.gradient;

        // Update text colors for better contrast
        updateTextColors(randomBg.textColor, randomBg.shadowColor);

        // Update CSS variables
        document.documentElement.style.setProperty('--dynamic-text-color', randomBg.textColor);
        document.documentElement.style.setProperty('--dynamic-shadow-color', randomBg.shadowColor);

    }, 8000); // Change every 8 seconds
}

// Update text colors for better contrast
function updateTextColors(textColor, shadowColor) {
    // Update all text elements for better visibility
    const textElements = document.querySelectorAll(`
        .section-title, .hero-title, .tool-name, .practical-card h3, .developer-name, 
        .problem-header h3, .hero-subtitle, .section-subtitle, .tool-description,
        .practical-card p, .problem-description p, .problem-solution p, .step p,
        .video-info h4, .video-info p, .course-header h4, .course-content p,
        .development-card h3, .development-card p, .roadmap-content h4, .roadmap-content p,
        .info-card h4, .info-card p, .settings-header h3, .setting-item label,
        .message-content p, .bot-info h4, .contact-method span, .suggestion-form label,
        .custom-course h3, .custom-course-form label, .form-group label,
        .video-stats span, .course-features li, .tool-features .feature-tag,
        .total-price, .video-price, .course-price, .lab-step h4, .lab-step p
    `);

    textElements.forEach(element => {
        element.style.color = textColor;
        element.style.textShadow = `2px 2px 6px ${shadowColor}, 0 0 10px ${shadowColor}`;
        element.style.fontWeight = '600';
        element.classList.add('dynamic-text');
    });

    // Update navigation text
    const navElements = document.querySelectorAll('.nav-link span, .logo span');
    navElements.forEach(element => {
        element.style.color = textColor;
        element.style.textShadow = `2px 2px 4px ${shadowColor}`;
        element.style.fontWeight = '600';
    });

    // Update terminal title
    const terminalTitle = document.querySelector('.terminal-title');
    if (terminalTitle) {
        terminalTitle.style.color = textColor;
        terminalTitle.style.textShadow = `2px 2px 4px ${shadowColor}`;
    }

    // Update all headings
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    headings.forEach(heading => {
        heading.style.color = textColor;
        heading.style.textShadow = `3px 3px 8px ${shadowColor}, 0 0 15px ${shadowColor}`;
        heading.style.fontWeight = '700';
    });

    // Update all paragraphs
    const paragraphs = document.querySelectorAll('p');
    paragraphs.forEach(p => {
        p.style.color = textColor;
        p.style.textShadow = `1px 1px 3px ${shadowColor}`;
        p.style.fontWeight = '500';
    });

    // Update all spans
    const spans = document.querySelectorAll('span');
    spans.forEach(span => {
        span.style.color = textColor;
        span.style.textShadow = `1px 1px 2px ${shadowColor}`;
    });

    // Update all labels
    const labels = document.querySelectorAll('label');
    labels.forEach(label => {
        label.style.color = textColor;
        label.style.textShadow = `1px 1px 3px ${shadowColor}`;
        label.style.fontWeight = '600';
    });
}

// Start animations
function startAnimations() {
    // Floating icons animation
    const floatingIcons = document.querySelectorAll('.floating-icons i');
    floatingIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.5}s`;
    });

    // Grid items animation
    const gridItems = document.querySelectorAll('.grid-item');
    gridItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
    });

    // Tool cards animation
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });

    // Practical cards animation
    const practicalCards = document.querySelectorAll('.practical-card');
    practicalCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });

    // Add image animations
    addImageAnimations();
}

// Add image animations
function addImageAnimations() {
    // Add floating animation to tool images
    const toolImages = document.querySelectorAll('.tool-image');
    toolImages.forEach((img, index) => {
        img.classList.add('floating-image');
        img.style.animationDelay = `${index * 0.3}s`;
    });

    // Add glowing effect to images
    const imageContainers = document.querySelectorAll('.tool-image-container');
    imageContainers.forEach((container, index) => {
        container.classList.add('glowing-image');
        container.style.animationDelay = `${index * 0.2}s`;
    });

    // Add zoom effect on hover
    const allImages = document.querySelectorAll('img');
    allImages.forEach(img => {
        img.classList.add('image-zoom');
    });

    // Add random image rotation
    setInterval(() => {
        const randomImage = toolImages[Math.floor(Math.random() * toolImages.length)];
        if (randomImage) {
            randomImage.style.transform = 'rotate(2deg) scale(1.02)';
            setTimeout(() => {
                randomImage.style.transform = 'rotate(0deg) scale(1)';
            }, 1000);
        }
    }, 5000);
}

// Trigger section animations
function triggerSectionAnimations(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    // Animate elements in the section
    const elements = section.querySelectorAll('.tool-card, .practical-card, .developer-card');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';

        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Show notification
function showNotification(type, message) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Random tool recommendation
function getRandomToolRecommendation() {
    const tools = Object.keys(toolData);
    const randomTool = tools[Math.floor(Math.random() * tools.length)];
    return toolData[randomTool];
}

// Update random content
function updateRandomContent() {
    // Update hero stats randomly
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const currentValue = parseInt(stat.textContent);
        const variation = Math.floor(Math.random() * 10) - 5; // -5 to +5
        const newValue = Math.max(0, currentValue + variation);
        stat.textContent = newValue;
    });

    // Show random tool recommendation
    const randomTool = getRandomToolRecommendation();
    if (randomTool) {
        showNotification('success', `جرب أداة ${randomTool.name} اليوم!`);
    }
}

// Initialize random updates
setInterval(updateRandomContent, 30000); // Every 30 seconds

// Custom cursor removed as requested

// Add hover effects to interactive elements
document.querySelectorAll('button, .tool-card, .practical-card, .nav-link').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });

    element.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Add loading animation
function showLoading() {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-spinner">
            <div class="loading"></div>
            <p>جاري التحميل...</p>
        </div>
    `;
    loading.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;

    document.body.appendChild(loading);

    setTimeout(() => {
        loading.remove();
    }, 2000);
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.tool-card, .practical-card, .developer-card, .section').forEach(el => {
    observer.observe(el);
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case '1':
                e.preventDefault();
                showSection('home');
                break;
            case '2':
                e.preventDefault();
                showSection('tools');
                break;
            case '3':
                e.preventDefault();
                showSection('practical');
                break;
            case '4':
                e.preventDefault();
                showSection('kali');
                break;
            case '5':
                e.preventDefault();
                showSection('developer');
                break;
        }
    }
});

// Add tooltip functionality
function addTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');

    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: var(--card-bg);
                color: var(--text-primary);
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 14px;
                z-index: 1000;
                pointer-events: none;
                border: 1px solid var(--border-color);
                box-shadow: var(--shadow-md);
            `;

            document.body.appendChild(tooltip);

            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        });

        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Initialize tooltips
addTooltips();

// Add performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

// Initialize performance monitoring
monitorPerformance();

// Add error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    showNotification('error', 'حدث خطأ في التطبيق. يرجى إعادة تحميل الصفحة.');
});

// Add offline detection
window.addEventListener('online', function() {
    showNotification('success', 'تم استعادة الاتصال بالإنترنت');
});

window.addEventListener('offline', function() {
    showNotification('warning', 'فقدان الاتصال بالإنترنت');
});

// Export functions for global access
window.showSection = showSection;
window.scrollToSection = scrollToSection;
window.toggleTheme = toggleTheme;
window.toggleMenu = toggleMenu;
window.openToolModal = openToolModal;
window.closeToolModal = closeToolModal;
window.openKaliVideo = openKaliVideo;
window.closeKaliModal = closeKaliModal;
window.startLab = startLab;
// Back to top
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  const toggle = () => {
    if (window.scrollY > 300) { btn.style.display = 'block'; } else { btn.style.display = 'none'; }
  };
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
// CyberSec Academy - تفاعلات وعرض الأدوات والاختبار
document.addEventListener('DOMContentLoaded', () => {
  // ====== تأثير بصري بسيط في قسم البطل ======
  const cyberCard = document.querySelector('.cyber-card');
  if (cyberCard) {
    const tilt = (x, y) => {
      const rect = cyberCard.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (x - cx) / rect.width;
      const dy = (y - cy) / rect.height;
      const rx = dy * 6;
      const ry = -dx * 6;
      cyberCard.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    cyberCard.addEventListener('pointermove', (e) => tilt(e.clientX, e.clientY));
    cyberCard.addEventListener('pointerleave', () => {
      cyberCard.style.transform = 'none';
    });
  }

  // ====== بيانات الأدوات ======
  const tools = [
    { name: 'Kali Linux', desc: 'توزيعة اختبار اختراق تحتوي مئات الأدوات', official: 'https://www.kali.org/get-kali/', github: 'https://github.com/offensive-security/kali-linux-docker' },
    { name: 'Parrot OS', desc: 'توزيعة أمنية خفيفة للأبحاث والاختبار', official: 'https://parrotsec.org/download/', github: 'https://github.com/ParrotSec' },
    { name: 'Wireshark', desc: 'محلل حزم شبكات قوي', official: 'https://www.wireshark.org/download.html', github: 'https://github.com/wireshark/wireshark' },
    { name: 'tcpdump', desc: 'أداة سطر أوامر لالتقاط الحزم', official: 'https://www.tcpdump.org/', github: 'https://github.com/the-tcpdump-group/tcpdump' },
    { name: 'Nmap', desc: 'ماسح المنافذ والخدمات', official: 'https://nmap.org/download.html', github: 'https://github.com/nmap/nmap' },
    { name: 'Metasploit', desc: 'إطار استغلال واختبار اختراق', official: 'https://www.metasploit.com/', github: 'https://github.com/rapid7/metasploit-framework' },
    { name: 'Burp Suite', desc: 'منصة اختبار أمن تطبيقات الويب', official: 'https://portswigger.net/burp/releases', github: null },
    { name: 'OWASP ZAP', desc: 'ماسح ثغرات تطبيقات الويب مفتوح المصدر', official: 'https://www.zaproxy.org/download/', github: 'https://github.com/zaproxy/zaproxy' },
    { name: 'Nikto', desc: 'ماسح خوادم الويب لاكتشاف المشاكل المعروفة', official: 'https://cirt.net/Nikto2', github: 'https://github.com/sullo/nikto' },
    { name: 'SQLMap', desc: 'أداة كشف واستغلال SQLi', official: 'https://sqlmap.org/', github: 'https://github.com/sqlmapproject/sqlmap' },
    { name: 'Hydra', desc: 'هجمات تخمين كلمات المرور للخدمات', official: 'https://github.com/vanhauser-thc/thc-hydra', github: 'https://github.com/vanhauser-thc/thc-hydra' },
    { name: 'John the Ripper', desc: 'كسر كلمات المرور', official: 'https://www.openwall.com/john/', github: 'https://github.com/openwall/john' },
    { name: 'Hashcat', desc: 'أسرع أداة كسر كلمات مرور GPU', official: 'https://hashcat.net/hashcat/', github: 'https://github.com/hashcat/hashcat' },
    { name: 'Aircrack-ng', desc: 'تحليل وكسر شبكات الواي فاي', official: 'https://www.aircrack-ng.org/', github: 'https://github.com/aircrack-ng/aircrack-ng' },
    { name: 'Responder', desc: 'هجمات الشبكة على بروتوكولات ويندوز (LLMNR/NBT-NS)', official: 'https://github.com/lgandx/Responder', github: 'https://github.com/lgandx/Responder' },
    { name: 'Netcat', desc: 'سكين سويسري للشبكات عبر TCP/UDP', official: 'https://nc110.sourceforge.io/', github: 'https://github.com/diegocr/netcat' },
    { name: 'Gobuster', desc: 'اكتشاف مسارات وواجهات في الويب', official: 'https://github.com/OJ/gobuster', github: 'https://github.com/OJ/gobuster' },
    { name: 'Dirb/Dirbuster', desc: 'اكتشاف أدلة ومجلدات مخفية', official: 'https://sourceforge.net/projects/dirb/', github: 'https://github.com/KajanM/dirbuster' },
    { name: 'OpenVAS/Greenbone', desc: 'منصة إدارة الثغرات ومسحها', official: 'https://www.greenbone.net/en/community-edition/', github: 'https://github.com/greenbone/openvas-scanner' },
    { name: 'Nessus', desc: 'ماسح ثغرات تجاري مع نسخة مجانية محدودة', official: 'https://www.tenable.com/products/nessus/nessus-essentials', github: null },
    { name: 'Snort', desc: 'نظام كشف التسلل الشبكي', official: 'https://www.snort.org/downloads', github: 'https://github.com/snort3/snort3' },
    { name: 'Suricata', desc: 'محرك IDS/IPS حديث', official: 'https://suricata.io/download/', github: 'https://github.com/OISF/suricata' },
    { name: 'Scapy', desc: 'مكتبة بايثون لمعالجة الحزم', official: 'https://scapy.net/', github: 'https://github.com/secdev/scapy' },
    { name: 'Maltego', desc: 'رسم علاقات واستخبارات مفتوحة المصدر', official: 'https://www.maltego.com/downloads/', github: null },
    { name: 'Volatility', desc: 'تحليل ذاكرة متقدم للطب الشرعي', official: 'https://www.volatilityfoundation.org/releases', github: 'https://github.com/volatilityfoundation/volatility' },
    { name: 'Autopsy', desc: 'منصة الطب الشرعي الرقمي', official: 'https://www.autopsy.com/download/', github: 'https://github.com/sleuthkit/autopsy' },
    { name: 'Mimikatz', desc: 'استخراج بيانات اعتماد ويندوز (للاستخدام الأخلاقي فقط)', official: 'https://github.com/gentilkiwi/mimikatz/releases', github: 'https://github.com/gentilkiwi/mimikatz' }
  ];

  

  const toolsGrid = document.getElementById('tools-grid');
  if (toolsGrid) {
    const frag = document.createDocumentFragment();
    tools.forEach(t => {
      const card = document.createElement('div');
      card.className = 'tool-card';
      const title = document.createElement('h3');
      title.textContent = t.name;
      const desc = document.createElement('p');
      desc.textContent = t.desc;
      const links = document.createElement('div');
      links.className = 'tool-links';
      const off = document.createElement('a');
      off.href = t.official; off.target = '_blank'; off.rel = 'noopener'; off.className = 'btn ghost';
      off.textContent = 'الموقع الرسمي';
      links.appendChild(off);
      if (t.github) {
        const gh = document.createElement('a');
        gh.href = t.github; gh.target = '_blank'; gh.rel = 'noopener'; gh.className = 'btn ghost';
        gh.textContent = 'GitHub';
        links.appendChild(gh);
      }
      const note = document.createElement('small');
      note.className = 'tool-note';
      note.textContent = 'استخدم للأغراض القانونية والتعليمية فقط.';
      card.append(title, desc, links, note);
      frag.appendChild(card);
    });
    toolsGrid.appendChild(frag);
  }

  // ====== نظام الاختبار ======
  const setupForm = document.getElementById('quiz-setup');
  const quizArea = document.getElementById('quiz-area');
  const quizCard = document.getElementById('quiz-card');
  const questionEl = document.getElementById('quiz-question');
  const optionsEl = document.getElementById('quiz-options');
  const progressEl = document.getElementById('quiz-progress');
  const scoreEl = document.getElementById('quiz-score');
  const nextBtn = document.getElementById('next-btn');
  const resultEl = document.getElementById('quiz-result');
  const bestBadgeId = 'quiz-best-badge';

  const bank = {
    'سهل': {
      'الشبكات': [
        { q: 'ما هو بروتوكول يستخدم لترجمة أسماء النطاقات إلى عناوين IP؟', o: ['DNS', 'HTTP', 'SMTP', 'FTP'], a: 0 },
        { q: 'ما هو المنفذ الافتراضي لـ HTTP؟', o: ['80', '21', '53', '25'], a: 0 },
        { q: 'أي طبقة في نموذج OSI تتعامل مع التوجيه؟', o: ['الشبكة', 'التطبيق', 'الربط', 'العرض'], a: 0 },
        { q: 'ما هو عنوان IP الخاص؟', o: ['192.168.x.x', '8.8.8.8', '1.1.1.1', '172.217.x.x'], a: 0 },
        { q: 'أي بروتوكول آمن بديل لـ HTTP؟', o: ['HTTPS', 'SMTP', 'SNMP', 'POP3'], a: 0 },
        { q: 'ما وظيفة DHCP؟', o: ['توزيع عناوين IP', 'نقل البريد', 'تخزين الملفات', 'تحليل الحزم'], a: 0 },
        { q: 'أي أداة لالتقاط الحزم؟', o: ['Wireshark', 'Burp Suite', 'John', 'Hashcat'], a: 0 },
        { q: 'ما هو المنفذ الافتراضي لـ DNS؟', o: ['53', '443', '110', '22'], a: 0 },
        { q: 'ما هو SSID؟', o: ['اسم شبكة الواي فاي', 'عنوان بروتوكول', 'نوع تشفير', 'كابل شبكة'], a: 0 },
        { q: 'ما هو NAT؟', o: ['ترجمة عناوين الشبكة', 'اختبار اختراق', 'جدار ناري', 'خادم بريد'], a: 0 }
      ],
      'الاختراق': [
        { q: 'ما هي تقنية لاختبار اختراق تطبيقات الويب؟', o: ['Burp Suite', 'Wireshark', 'ZAP', 'Nmap'], a: 0 },
        { q: 'أي أداة لمسح منافذ؟', o: ['Nmap', 'Nikto', 'SQLMap', 'Hydra'], a: 0 },
        { q: 'ما هو مفهوم Social Engineering؟', o: ['خداع بشري', 'تشفير', 'تحليل شبكات', 'تجزئة'], a: 0 },
        { q: 'ما هي XSS؟', o: ['ثغرة إدخال سكربت', 'تشفير قوي', 'خدمة بريد', 'أداة تكسير'], a: 0 },
        { q: 'أي أداة لاكتشاف أدلة موقع؟', o: ['Gobuster', 'Hashcat', 'John', 'Hydra'], a: 0 },
        { q: 'SQLMap يُستخدم لـ؟', o: ['استغلال SQLi', 'تحليل الذاكرة', 'جدار ناري', 'IDS'], a: 0 },
        { q: 'Metasploit هو؟', o: ['إطار استغلال', 'ماسح منافذ', 'محلل حزم', 'IDS'], a: 0 },
        { q: 'ما هو الهدف الأخلاقي للاختراق؟', o: ['تحسين الأمن', 'إسقاط خدمات', 'سرقة بيانات', 'تعطيل الشبكة'], a: 0 },
        { q: 'HTTP 200 يعني؟', o: ['نجاح', 'ممنوع', 'غير موجود', 'خطأ خادم'], a: 0 },
        { q: 'Burp Suite يستخدم لـ؟', o: ['اختبار تطبيقات الويب', 'تحليل الذاكرة', 'تجزئة كلمات المرور', 'IDS'], a: 0 }
      ],
      'الحماية': [
        { q: 'ما هو MFA؟', o: ['تعدد عوامل التوثيق', 'تعدد المنافذ', 'مرشح متقدم', 'إطار اختبار'], a: 0 },
        { q: 'الجدار الناري وظيفته؟', o: ['فلترة الحزم', 'تجزئة', 'تشفير', 'تخزين'], a: 0 },
        { q: 'تحديثات النظام مهمة لـ؟', o: ['سد الثغرات', 'زيادة الحجم', 'تسريع الإنترنت', 'نسخ احتياطي'], a: 0 },
        { q: 'ما هو Anti-Virus؟', o: ['مكافحة البرمجيات الخبيثة', 'أداة شبكات', 'ماسح منافذ', 'نظام ملفات'], a: 0 },
        { q: 'التشفير يحمي؟', o: ['السرية', 'التوافر', 'الأداء', 'السعة'], a: 0 },
        { q: 'النسخ الاحتياطي مهم لـ؟', o: ['التعافي', 'التشفير', 'التوجيه', 'الاختبار'], a: 0 },
        { q: 'VPN يوفر؟', o: ['نفق آمن', 'سعة إضافية', 'ذاكرة أكبر', 'جدار ناري'], a: 0 },
        { q: 'الوعي الأمني يقلل؟', o: ['الهندسة الاجتماعية', 'سرعة الشبكة', 'أخطاء النظام', 'النسخ الاحتياطي'], a: 0 },
        { q: 'ما هو التصيّد؟', o: ['رسائل مزورة لجلب بيانات', 'تجزئة كلمات المرور', 'IDS', 'DHCP'], a: 0 },
        { q: 'أفضل ممارسة لكلمات المرور؟', o: ['طويلة وفريدة', 'قصيرة وبسيطة', 'نفس الكلمة للجميع', 'استخدام اسمك'], a: 0 }
      ],
      'الأدوات': [
        { q: 'Wireshark يُستخدم لـ؟', o: ['تحليل الحزم', 'كسر كلمات المرور', ' IDS', 'استغلال'], a: 0 },
        { q: 'Nmap يُستخدم لـ؟', o: ['مسح المنافذ', 'تشفير', 'نسخ احتياطي', 'عرض ملفات'], a: 0 },
        { q: 'OWASP ZAP هو؟', o: ['ماسح ثغرات ويب', 'نظام ملفات', 'شبكة خاصة', 'موجه'], a: 0 },
        { q: 'Hydra يُستخدم لـ؟', o: ['تخمين كلمات المرور', 'IDS', 'DNS', 'FTP عميل'], a: 0 },
        { q: 'John the Ripper هو؟', o: ['أداة كسر كلمات المرور', 'جدار ناري', 'محلل حزم', 'ماسح منافذ'], a: 0 },
        { q: 'Hashcat يعتمد على؟', o: ['GPU', 'HTTP', 'TCP', 'DNS'], a: 0 },
        { q: 'Aircrack-ng يختص بـ؟', o: ['شبكات الواي فاي', 'التشفير المتناظر', 'إدارة المستخدمين', 'البريد'], a: 0 },
        { q: 'Metasploit هو؟', o: ['إطار اختراق', 'جدار ناري', 'خادم ويب', 'أداة نسخ'], a: 0 },
        { q: 'Nikto يفحص؟', o: ['خوادم الويب', 'ذاكرة الجهاز', 'بريد إلكتروني', 'سجل النظام'], a: 0 },
        { q: 'SQLMap يختبر؟', o: ['حقن SQL', 'XSS', 'CSRF', 'SSRF'], a: 0 }
      ]
    },
    'متوسط': {
      'الشبكات': [
        { q: 'أي طبقة تتعامل مع النقل الموثوق؟', o: ['النقل (TCP)', 'التطبيق', 'الشبكة', 'الربط'], a: 0 },
        { q: 'ما الفرق بين TCP وUDP؟', o: ['TCP موثوق وUDP أسرع', 'كلاهما موثوق', 'UDP موثوق فقط', 'لا فرق'], a: 0 },
        { q: 'ما هو ARP؟', o: ['حل عناوين IP إلى MAC', 'تشفير', 'فلترة', 'توجيه'], a: 0 },
        { q: 'المنفذ 443 يستخدم لـ؟', o: ['HTTPS', 'SSH', 'DNS', 'SMTP'], a: 0 },
        { q: 'VLAN تفيد في؟', o: ['عزل الشبكات', 'تشفير المرور', 'زيادة السرعة', 'نسخ احتياطي'], a: 0 },
        { q: 'SNMP يُستخدم لـ؟', o: ['إدارة الأجهزة', 'نقل الملفات', 'البريد', 'التشفير'], a: 0 },
        { q: 'Traceroute يُظهر؟', o: ['مسار الحزم', 'المنافذ المفتوحة', 'الأجهزة المتصلة', 'مستوى التشفير'], a: 0 },
        { q: 'CIDR يعبّر عن؟', o: ['قناع الشبكة المتغير', 'تشفير قوي', 'مسار آمن', 'منافذ آمنة'], a: 0 },
        { q: 'MTU يحدد؟', o: ['أقصى حجم للحزمة', 'عدد المنافذ', 'زمن الاستجابة', 'معامل التشفير'], a: 0 },
        { q: 'QoS يُستخدم لـ؟', o: ['إعطاء أولوية للمرور', 'تشفير المرور', 'فتح المنافذ', 'تغيير العناوين'], a: 0 }
      ],
      'الاختراق': [
        { q: 'الفرق بين اختبار الصندوق الأسود والأبيض؟', o: ['المعرفة المسبقة بالنظام', 'عدد الأجهزة', 'المدة', 'الأداة المستخدمة'], a: 0 },
        { q: 'CSRF يستهدف؟', o: ['جلسات المستخدم', 'الخادم مباشرة', 'الشبكة الفيزيائية', 'التشفير'], a: 0 },
        { q: 'تجنب كشف الأدوات في اختبار اختراق؟', o: ['تحديد السرعة وتغيير البصمة', 'زيادة الطلبات', 'استخدام منفذ 80 فقط', 'تعطيل HTTPS'], a: 0 },
        { q: 'Privilege Escalation يعني؟', o: ['رفع الصلاحيات', 'خفض السرعة', 'حذف المستخدم', 'تشفير البيانات'], a: 0 },
        { q: 'LFI يُقصد به؟', o: ['تضمين ملفات محلية', 'تضمين ملفات عن بُعد', 'ضخ أوامر', 'تحايل الجلسة'], a: 0 },
        { q: 'WAF دوره؟', o: ['حماية تطبيقات الويب', 'كشف التسلل الشبكي', 'تشفير قواعد البيانات', 'نسخ احتياطي'], a: 0 },
        { q: 'Enumerator في اختبار اختراق؟', o: ['جمع معلومات منهجي', 'كسر كلمات المرور', 'تحليل ذاكرة', 'هجوم DoS'], a: 0 },
        { q: 'Bcrypt يُستخدم لـ؟', o: ['تجزئة كلمات المرور ببطء آمن', 'تشفير متماثل', 'توليد شهادات', 'فلترة الحزم'], a: 0 },
        { q: 'المنفذ 22 يُستخدم لـ؟', o: ['SSH', 'DNS', 'SMTP', 'HTTP'], a: 0 },
        { q: 'Subdomain Takeover يحدث عند؟', o: ['إشارة نطاق فرعي لخدمة غير مملوكة', 'وجود XSS', 'فتح منفذ 80', 'استخدام CDN'], a: 0 }
      ],
      'الحماية': [
        { q: 'CIA Triad يتضمن؟', o: ['السرية والتكامل والتوافر', 'التشفير والجدران النارية', 'الشبكات والسويتش', 'النسخ الاحتياطي فقط'], a: 0 },
        { q: 'TLS يوفر؟', o: ['تشفير اتصال', 'فلترة حزم', 'تجزئة كلمات المرور', 'إدارة هوية'], a: 0 },
        { q: 'Least Privilege يعني؟', o: ['أقل صلاحيات لازمة', 'صلاحيات كاملة', 'صلاحيات ضيوف دائمة', 'تشفير كامل'], a: 0 },
        { q: 'Security Hardening يشمل؟', o: ['تعطيل الخدمات غير اللازمة', 'فتح جميع المنافذ', 'تثبيت تطبيقات تجريبية', 'تعطيل النسخ الاحتياطي'], a: 0 },
        { q: 'Log Monitoring يفيد في؟', o: ['اكتشاف الأنشطة الشاذة', 'تسريع الشبكة', 'رفع الصلاحيات', 'إخفاء البصمات'], a: 0 },
        { q: 'Patch Management يعني؟', o: ['إدارة التحديثات', 'إدارة كلمات المرور', 'تجزئة قواعد البيانات', 'تحليل الشبكات'], a: 0 },
        { q: 'DLP يهدف إلى؟', o: ['منع تسرب البيانات', 'تسريع الاتصالات', 'تشفير المرور', 'رفع الصلاحيات'], a: 0 },
        { q: 'Zero Trust يفترض؟', o: ['عدم الثقة الافتراضية بأي كيان', 'ثقة كاملة', 'ثقة الشبكة الداخلية', 'ثقة المستخدمين الإداريين'], a: 0 },
        { q: 'SOC مسؤول عن؟', o: ['مراقبة الحوادث الأمنية', 'إدارة قواعد البيانات', 'تطوير تطبيقات', 'نشر الشبكات'], a: 0 },
        { q: 'Backup 3-2-1 يعني؟', o: ['3 نسخ، 2 وسائط، 1 خارج الموقع', '3 كلمات مرور، 2 عوامل، 1 شبكة', '3 منافذ، 2 VLAN، 1 جدار', 'لا شيء'], a: 0 }
      ],
      'الأدوات': [
        { q: 'Burp Suite يقدّم؟', o: ['وكيل اعتراض وتحليل', 'IDS فقط', 'تجزئة كلمات المرور', 'VPN'], a: 0 },
        { q: 'ZAP يمكنه؟', o: ['المسح الديناميكي للويب', 'تحليل ذاكرة', 'استخراج بيانات اعتماد', 'فلترة شبكات'], a: 0 },
        { q: 'Nmap NSE يُستخدم لـ؟', o: ['سكربتات متقدمة للتحقيق', 'تشفير المرور', 'نسخ احتياطي', 'إدارة هويات'], a: 0 },
        { q: 'Nikto يكشف؟', o: ['تهيئات ضعيفة ومشاكل معروفة', 'XSS دائم فقط', 'SQLi فقط', 'CSRF فقط'], a: 0 },
        { q: 'Hydra يدعم؟', o: ['بروتوكولات عديدة SSH/FTP/HTTP', 'DNS فقط', 'SMTP فقط', 'TLS فقط'], a: 0 },
        { q: 'Hashcat أنماط الهجمات؟', o: ['قاموس، قناع، دمج', 'UDP، TCP، ICMP', 'RSA، AES، 3DES', 'GET، POST، PUT'], a: 0 },
        { q: 'Aircrack-ng يحتاج؟', o: ['Handshake أو IVs', 'شهادة TLS', 'مفتاح SSH', 'HASH MD5'], a: 0 },
        { q: 'Volatility يستخدم لـ؟', o: ['تحليل الذاكرة RAM', 'تحليل الشبكات', 'تجزئة كلمات المرور', 'مسح المنافذ'], a: 0 },
        { q: 'Autopsy يُستخدم لـ؟', o: ['تحليل الأقراص والملفات', 'IDS', 'WAF', 'VPN'], a: 0 },
        { q: 'Mimikatz يُستعمل في؟', o: ['استخراج بيانات اعتماد', 'تحليل حزم', 'مسح منافذ', 'IDS'], a: 0 }
      ]
    },
    'صعب': {
      'الشبكات': [
        { q: 'BGP مسؤول عن؟', o: ['توجيه بين أنظمة مستقلة', 'تشفير النقل', 'فلترة الحزم', 'إدارة الهوية'], a: 0 },
        { q: 'DiffServ يُستخدم لـ؟', o: ['تصنيف المرور وجودة الخدمة', 'تشفير تطبيقات الويب', 'اكتشاف التسلل', 'مسح منافذ'], a: 0 },
        { q: 'SPAN/Port Mirroring يفيد في؟', o: ['نسخ مرور لشبكات للمراقبة', 'تشفير الاتصال', 'رفع الصلاحيات', 'مسح منافذ'], a: 0 },
        { q: '802.1X يوفّر؟', o: ['مصادقة شبكة على الطبقة الثانية', 'تشفير قاعدة بيانات', 'IDS', 'WAF'], a: 0 },
        { q: 'SDN يُمكّن؟', o: ['تحكم مركزي بالتحويلات', 'تشفير TLS', 'NAT متقدم', 'ARP ثابت'], a: 0 },
        { q: 'VXLAN يستخدم؟', o: ['تغليف شبكات افتراضية عبر L3', 'تجزئة كلمات المرور', 'IDS', 'WAF'], a: 0 },
        { q: 'RPKI يهدف إلى؟', o: ['حماية مسارات BGP', 'تشفير SMTP', 'منع XSS', 'تسريع DNS'], a: 0 },
        { q: 'NetFlow/ IPFIX يسمح بـ؟', o: ['تحليل تدفقات المرور', 'تجزئة كلمات المرور', 'نسخ احتياطي', 'رفع الصلاحيات'], a: 0 },
        { q: 'TLS 1.3 ميزة رئيسية؟', o: ['Handshake مختصر وسريّة أمامية', 'لا تشفير', 'اعتمادية فقط', 'HTTP/3 مدمج تلقائياً'], a: 0 },
        { q: 'Anycast يُستخدم لـ؟', o: ['توجيه لعدة مواقع بعنوان واحد', 'IDS', 'WAF', 'VPN'], a: 0 }
      ],
      'الاختراق': [
        { q: 'Deserialization غير الآمن يؤدي إلى؟', o: ['تنفيذ أكواد', 'XSS فقط', 'CSRF فقط', 'SSRF فقط'], a: 0 },
        { q: 'Blind SQLi يُكتشف عبر؟', o: ['زمن الاستجابة/سلوكيات', 'رسائل خطأ واضحة', 'ماوس المستخدم', 'DNS فقط'], a: 0 },
        { q: 'Shellshock يستهدف؟', o: ['Bash', 'PowerShell', 'CMD', 'Zsh'], a: 0 },
        { q: 'Kerberoasting يهاجم؟', o: ['تذاكر خدمة Kerberos', 'TLS Handshake', 'DNS Cache', 'SMTP Auth'], a: 0 },
        { q: 'SSRF يسمح بـ؟', o: ['طلبات من الخادم لوجهات داخلية', 'XSS مُخزن', 'CSRF جهة ثالثة', 'DoS'], a: 0 },
        { q: 'Pass-the-Hash يستغل؟', o: ['تجزئة NTLM', 'TLS Cert', 'JWT', 'SSH Key'], a: 0 },
        { q: 'RCE غالباً يحدث بسبب؟', o: ['إدخال غير مُعقّم', 'TLS ضعيف', 'DNS بطيء', 'MTU خاطئ'], a: 0 },
        { q: 'XXE يستغل؟', o: ['محلّل XML', 'خادم SMTP', 'WAF', 'IDS'], a: 0 },
        { q: 'Command Injection يختلف عن SQLi بـ؟', o: ['أوامر النظام بدل قواعد البيانات', 'يستخدم TCP', 'يعتمد DNS', 'يحتاج TLS'], a: 0 },
        { q: 'CSP يساعد في؟', o: ['منع XSS', 'تسريع الشبكة', 'منع SQLi', 'منع CSRF'], a: 0 }
      ],
      'الحماية': [
        { q: 'Forward Secrecy يضمن؟', o: ['عدم كشف جلسات سابقة عند سرقة مفتاح', 'TLS أسرع', 'DNS آمن', 'SSH أطول'], a: 0 },
        { q: 'SIDH وECC يتعلقان بـ؟', o: ['تشفير منحنيات إهليلجية/بعدي', 'IDS', 'WAF', 'VPN'], a: 0 },
        { q: 'الإخفاء عبر التشويش (Obfuscation) هو؟', o: ['إخفاء منطق الكود جزئياً', 'تشفير قوي', 'تجزئة آمنة', 'نسخ احتياطي'], a: 0 },
        { q: 'Red Team مقابل Blue Team؟', o: ['هجوم/دفاع', 'تطوير/تشغيل', 'شبكات/أجهزة', 'قواعد/تحليل'], a: 0 },
        { q: 'EDR يوفّر؟', o: ['رصد نقاط النهاية وتحليل سلوك', 'IDS شبكي فقط', 'WAF فقط', 'VPN'], a: 0 },
        { q: 'SAST مقابل DAST؟', o: ['تحليل ساكن/ديناميكي للتطبيقات', 'IDS/WAF', 'TLS/SSH', 'DNS/ARP'], a: 0 },
        { q: 'Immutable Infrastructure يعني؟', o: ['عدم تغيير الخوادم بعد النشر', 'تحديثات حية', 'تسجيل يدوي', 'SSH دائم'], a: 0 },
        { q: 'RBAC يعتمد على؟', o: ['أدوار وصلاحيات', 'منافذ', 'عناوين IP', 'زمن استجابة'], a: 0 },
        { q: 'Supply Chain Security يركز على؟', o: ['ثقة التبعيات والبنى', 'TCP أسرع', 'DNS أبسط', 'MTU أكبر'], a: 0 },
        { q: 'Homomorphic Encryption يسمح بـ؟', o: ['حسابات على بيانات مشفرة', 'TLS أسرع', 'ARP آمن', 'VPN مفتوح'], a: 0 }
      ],
      'الأدوات': [
        { q: 'Burp Extender يتيح؟', o: ['إضافات بواجهة API جافا', 'IDS إضافي', 'TLS أقوى', 'VPN داخلي'], a: 0 },
        { q: 'ZAP يمكن أتمتته عبر؟', o: ['Headless CLI وAPI', 'SSH فقط', 'DNS فقط', 'SMTP'], a: 0 },
        { q: 'Nmap Scripts مثال؟', o: ['http-enum، smb-vuln', 'TLS-strong', 'dns-cache', 'mtu-change'], a: 0 },
        { q: 'Hashcat هجوم القناع مثال؟', o: ['?u?l?l?l?d?d', 'GET/POST', 'RSA-2048', 'CIDR /24'], a: 0 },
        { q: 'Aircrack-ng مع WPA3؟', o: ['أكثر صعوبة؛ يعتمد على SAE', 'أسهل من WEP', 'نفس WPA2', 'غير مدعوم'], a: 0 },
        { q: 'Volatility استخراج عمليات؟', o: ['pslist/psscan', 'netstat فقط', 'hashdump فقط', 'tcpdump فقط'], a: 0 },
        { q: 'Autopsy ميزات؟', o: ['Keyword search، Timeline، Hash analysis', 'WAF', 'IDS', 'VPN'], a: 0 },
        { q: 'Mimikatz حماية ضده؟', o: ['Disable WDigest، LSA Protection', 'فتح منافذ', 'TLS أضعف', 'DNS أسرع'], a: 0 },
        { q: 'Responder يُواجه بـ؟', o: ['تعطيل LLMNR/NBT-NS/WPAD', 'VPN', 'TLS', 'CIDR'], a: 0 },
        { q: 'Kerberoasting تخفيفه؟', o: ['كلمات مرور قوية للخدمات، محافظ تتبع', 'إلغاء DNS', 'XSS', 'CSRF'], a: 0 }
      ]
    }
  };

  let currentQuiz = { questions: [], index: 0, score: 0 };

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function renderQuestion() {
    const q = currentQuiz.questions[currentQuiz.index];
    progressEl.textContent = `السؤال ${currentQuiz.index + 1} من ${currentQuiz.questions.length}`;
    questionEl.textContent = q.q;
    optionsEl.innerHTML = '';
    nextBtn.disabled = true;
    q.o.forEach((opt, idx) => {
      const li = document.createElement('li');
      const label = document.createElement('label');
      label.style.display = 'flex';
      label.style.justifyContent = 'space-between';
      label.style.alignItems = 'center';
      const span = document.createElement('span');
      span.textContent = opt;
      const input = document.createElement('input');
      input.type = 'radio'; input.name = 'opt'; input.value = String(idx);
      input.addEventListener('change', () => { nextBtn.disabled = false; });
      label.append(span, input);
      li.appendChild(label);
      optionsEl.appendChild(li);
    });
    
  }

  nextBtn?.addEventListener('click', () => {
    const selected = optionsEl.querySelector('input[name="opt"]:checked');
    if (!selected) return;
    const idx = Number(selected.value);
    if (idx === currentQuiz.questions[currentQuiz.index].a) {
      currentQuiz.score += 1;
      scoreEl.textContent = `الدرجة: ${currentQuiz.score}`;
    }
    currentQuiz.index += 1;
    
    if (currentQuiz.index < currentQuiz.questions.length) {
      renderQuestion();
    } else {
      finalizeQuiz();
    }
  });

  function finalizeQuiz() {
    const total = currentQuiz.questions.length;
    const percent = Math.round((currentQuiz.score / total) * 100);
    resultEl.classList.remove('hidden');
    resultEl.innerHTML = `<strong>انتهى الاختبار.</strong> نتيجتك: ${currentQuiz.score}/${total} (${percent}%).`;
    // حفظ أفضل نتيجة وفهرس السجل
    try {
      const diff = document.getElementById('difficulty').value;
      const topic = document.getElementById('topic').value;
      const bestKey = `bestScore:${diff}:${topic}`;
      const prev = JSON.parse(localStorage.getItem(bestKey) || 'null');
      const entry = { diff, topic, score: currentQuiz.score, total, percent, date: new Date().toISOString() };
      if (!prev || entry.score > prev.score) {
        localStorage.setItem(bestKey, JSON.stringify(entry));
      }
      
    } catch(e) {}
    quizCard.classList.add('hidden');
    nextBtn.disabled = true;
    const again = document.createElement('button');
    again.className = 'btn ghost';
    again.textContent = 'إعادة الاختبار';
    again.addEventListener('click', () => {
      resultEl.classList.add('hidden');
      document.getElementById('quiz-history')?.classList.add('hidden');
      quizCard.classList.remove('hidden');
      currentQuiz.index = 0; currentQuiz.score = 0; scoreEl.textContent = 'الدرجة: 0';
      renderQuestion();
    });
    resultEl.appendChild(document.createElement('br'));
    resultEl.appendChild(again);
  }

  setupForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const diff = document.getElementById('difficulty').value;
    const topic = document.getElementById('topic').value;
    const pool = bank[diff]?.[topic] || [];
    const selected = shuffle([...pool]).slice(0, 10);
    currentQuiz = { questions: selected, index: 0, score: 0 };
    progressEl.textContent = 'السؤال 0 من 10';
    scoreEl.textContent = 'الدرجة: 0';
    quizArea.classList.remove('hidden');
    resultEl.classList.add('hidden');
    quizCard.classList.remove('hidden');
    renderQuestion();
    renderBestBadge();
  });
});

// Lazy-load images enhancer
function enableLazyLoadingForImages() {
  try {
    document.querySelectorAll('img').forEach(img => {
      if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
      if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
    });
  } catch(e) {}
}

// Quiz best score helpers
function getBestScore(diff, topic) {
  try {
    const key = `bestScore:${diff}:${topic}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch(e) { return null; }
}

function renderBestBadge() {
  const diff = document.getElementById('difficulty')?.value;
  const topic = document.getElementById('topic')?.value;
  const best = diff && topic ? getBestScore(diff, topic) : null;
  const area = document.getElementById('quiz-area');
  if (!area) return;
  let badge = document.getElementById('quiz-best-badge');
  if (!badge) {
    badge = document.createElement('div');
    badge.id = 'quiz-best-badge';
    badge.style.cssText = 'margin:8px 0;padding:8px 12px;border:1px solid rgba(0,212,255,0.3);border-radius:10px;background:rgba(0,212,255,0.08);color:#fff;display:none;';
    area.prepend(badge);
  }
  if (best) {
    badge.style.display = 'block';
    badge.innerHTML = `أفضل نتيجة لهذه الفئة: <strong>${best.score}/${best.total}</strong> (${best.percent}%)`;
  } else {
    badge.style.display = 'none';
  }
}

function showBestScoresIfAvailable() {
  renderBestBadge();
}

// ==================== Database System ====================

// Initialize database
function initDatabase() {
    // Check if database exists
    if (!localStorage.getItem('cybersecUsers')) {
        localStorage.setItem('cybersecUsers', JSON.stringify([]));
    }
    
    // Check if there's a logged in user
    checkLoggedInUser();
}

// Database operations
const Database = {
    users: [],
    
    load() {
        try {
            const data = localStorage.getItem('cybersecUsers');
            this.users = data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error loading database:', e);
            this.users = [];
        }
    },
    
    save() {
        try {
            localStorage.setItem('cybersecUsers', JSON.stringify(this.users));
        } catch (e) {
            console.error('Error saving database:', e);
        }
    },
    
    addUser(user) {
        // Check if user already exists
        if (this.users.find(u => u.email === user.email)) {
            return { success: false, message: 'المستخدم موجود بالفعل' };
        }
        
        // Add user
        user.id = Date.now().toString();
        user.createdAt = new Date().toISOString();
        this.users.push(user);
        this.save();
        
        return { success: true, message: 'تم إنشاء الحساب بنجاح', user: user };
    },
    
    findUser(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        return user ? { success: true, user: user } : { success: false, message: 'البريد أو كلمة المرور غير صحيحة' };
    },
    
    updateUser(id, updates) {
        const userIndex = this.users.findIndex(u => u.id === id);
        if (userIndex !== -1) {
            this.users[userIndex] = { ...this.users[userIndex], ...updates };
            this.save();
            return { success: true, user: this.users[userIndex] };
        }
        return { success: false, message: 'المستخدم غير موجود' };
    }
};

// Check logged in user
function checkLoggedInUser() {
    Database.load();
    const currentUser = sessionStorage.getItem('currentUser');
    
    if (currentUser) {
        try {
            const user = JSON.parse(currentUser);
            // Update UI if needed
            console.log('User logged in:', user.name);
        } catch (e) {
            sessionStorage.removeItem('currentUser');
        }
    }
}

// ==================== Dynamic Backgrounds System ====================

function initDynamicBackgrounds() {
    // Set initial background
    changeBackgroundTheme();
    
    // Change background every 30 seconds
    setInterval(changeBackgroundTheme, 30000);
}

function changeBackgroundTheme() {
    const themes = [
        {
            name: 'cyber-blue',
            gradient: 'linear-gradient(135deg, #0a192f 0%, #172a45 50%, #0a192f 100%)',
            accent: 'rgba(0, 212, 255, 0.15)',
            accent2: 'rgba(78, 205, 196, 0.15)'
        },
        {
            name: 'purple-dark',
            gradient: 'linear-gradient(135deg, #1a0033 0%, #2d004d 50%, #1a0033 100%)',
            accent: 'rgba(138, 43, 226, 0.15)',
            accent2: 'rgba(147, 51, 234, 0.15)'
        },
        {
            name: 'green-matrix',
            gradient: 'linear-gradient(135deg, #001a00 0%, #003300 50%, #001a00 100%)',
            accent: 'rgba(0, 255, 0, 0.1)',
            accent2: 'rgba(76, 175, 80, 0.1)'
        },
        {
            name: 'red-cyber',
            gradient: 'linear-gradient(135deg, #1a0000 0%, #2d001a 50%, #1a0000 100%)',
            accent: 'rgba(255, 0, 0, 0.15)',
            accent2: 'rgba(255, 69, 0, 0.15)'
        },
        {
            name: 'orange-tech',
            gradient: 'linear-gradient(135deg, #1a0a00 0%, #2d1400 50%, #1a0a00 100%)',
            accent: 'rgba(255, 107, 53, 0.15)',
            accent2: 'rgba(255, 152, 0, 0.15)'
        },
        {
            name: 'blue-ocean',
            gradient: 'linear-gradient(135deg, #00111a 0%, #002733 50%, #00111a 100%)',
            accent: 'rgba(64, 224, 208, 0.15)',
            accent2: 'rgba(32, 178, 170, 0.15)'
        }
    ];
    
    const theme = themes[Math.floor(Math.random() * themes.length)];
    
    // Apply theme
    document.body.style.background = theme.gradient;
    
    // Update CSS variables
    document.documentElement.style.setProperty('--dynamic-accent', theme.accent);
    document.documentElement.style.setProperty('--dynamic-accent2', theme.accent2);
    
    // Add transition effect
    document.body.style.transition = 'background 1s ease-in-out';
}

// ==================== Enhanced Animations ====================

// Add mouse tracking effect - Fixed version
function initMouseTracking() {
    const heroVisual = document.querySelector('.hero-visual');
    if (!heroVisual) return;
    
    heroVisual.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { width, height } = heroVisual.getBoundingClientRect();
        
        const x = (clientX / width - 0.5) * 10;
        const y = (clientY / height - 0.5) * 10;
        
        heroVisual.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.05)`;
    });
    
    heroVisual.addEventListener('mouseleave', () => {
        heroVisual.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
}

// Initialize mouse tracking
document.addEventListener('DOMContentLoaded', initMouseTracking);

// ==================== Challenges System ====================

function startChallenge(challengeType) {
    const challenges = {
        sql: {
            title: 'تحدي SQL Injection',
            description: 'اكتشف ثغرة SQL Injection في الموقع',
            difficulty: 'سهل',
            hints: [
                'جرب إدخال رموز خاصة في خانة البحث',
                'استخدم أوامر SQL مثل UNION SELECT',
                'الهدف: استخراج كلمات المرور من قاعدة البيانات'
            ],
            flag: 'CTF{CyberSec_SQL_Master_2024}'
        },
        xss: {
            title: 'تحدي XSS',
            description: 'استغل ثغرة XSS لتنفيذ JavaScript',
            difficulty: 'متوسط',
            hints: [
                'جرب إدخال <script> في خانة التعليق',
                'استخدم alert() لإثبات النجاح',
                'الهدف: تنفيذ كود JavaScript على المتصفح'
            ],
            flag: 'CTF{XSS_Hunter_2024}'
        },
        rce: {
            title: 'تحدي RCE',
            description: 'حقق تنفيذ أوامر عن بُعد',
            difficulty: 'صعب',
            hints: [
                'ابحث عن مجلد upload في الموقع',
                'جرب رفع ملف shell',
                'الهدف: الوصول إلى Shell على الخادم'
            ],
            flag: 'CTF{RCE_Expert_2024}'
        },
        expert: {
            title: 'تحدي المختبر الكامل',
            description: 'اختبر جميع مهاراتك',
            difficulty: 'خبير',
            hints: [
                'استخدم جميع الأدوات المتاحة',
                'جمع المعلومات أولاً',
                'الهدف: تحقيق Shell + استخراج FLAG'
            ],
            flag: 'CTF{Ultimate_CyberSec_Master_2024}'
        }
    };
    
    const challenge = challenges[challengeType];
    if (!challenge) {
        showNotification('warning', 'نوع التحدي غير صحيح');
        return;
    }
    
    showChallengeModal(challenge);
}

function submitFlag(correctFlag, button) {
    const input = document.getElementById('flagInput');
    const userFlag = input.value.trim();
    
    if (!userFlag) {
        showNotification('warning', 'يرجى إدخال الـ Flag');
        return;
    }
    
    if (userFlag === correctFlag) {
        button.innerHTML = '<i class="fas fa-check-circle"></i> صحيح!';
        button.classList.add('success');
        showNotification('success', 'مبروك! لقد حللت التحدي بنجاح! 🎉');
        
        // Save achievement
        Database.load();
        const currentUser = sessionStorage.getItem('currentUser');
        if (currentUser) {
            const user = JSON.parse(currentUser);
            if (!user.achievements) {
                user.achievements = [];
            }
            if (!user.achievements.includes(correctFlag)) {
                user.achievements.push(correctFlag);
                Database.updateUser(user.id, { achievements: user.achievements });
                sessionStorage.setItem('currentUser', JSON.stringify(user));
            }
        }
    } else {
        button.innerHTML = '<i class="fas fa-times-circle"></i> خاطئ';
        button.classList.add('error');
        showNotification('error', 'الـ Flag غير صحيح، حاول مرة أخرى');
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i> تحقق';
            button.classList.remove('error');
        }, 2000);
    }
}

// ==================== Comprehensive Tools Section (50 Tools) ====================

const comprehensiveToolsData = [
    // Network Scanning Tools
    { id: 'nmap', name: 'Nmap', icon: 'fa-search', category: 'network', description: 'أداة مسح الشبكات الأكثر استخداماً لاكتشاف المضيفين والخدمات', install: 'sudo apt-get install nmap', usage: 'nmap -sS target.com', problems: 'قد تحتاج صلاحيات root لبعض المسح', github: 'https://github.com/nmap/nmap', kali: 'متوفر مسبقاً' },
    { id: 'masscan', name: 'Masscan', icon: 'fa-network-wired', category: 'network', description: 'أداة مسح سريع جداً للشبكات تدعم مسح ملايين المنافذ', install: 'sudo apt-get install masscan', usage: 'masscan -p1-65535 target.com', problems: 'قد يتم حظره بسرعة من جدران الحماية', github: 'https://github.com/robertdavidgraham/masscan', kali: 'متوفر مسبقاً' },
    { id: 'zenmap', name: 'Zenmap', icon: 'fa-map', category: 'network', description: 'واجهة رسومية لـ Nmap', install: 'sudo apt-get install zenmap', usage: 'zenmap', problems: 'قد يكون بطيئاً على أنظمة ضعيفة', github: 'https://github.com/nmap/nmap', kali: 'متوفر مسبقاً' },
    { id: 'netdiscover', name: 'Netdiscover', icon: 'fa-wifi', category: 'network', description: 'اكتشاف الأجهزة على الشبكة المحلية', install: 'sudo apt-get install netdiscover', usage: 'netdiscover -r 192.168.1.0/24', problems: 'يعمل فقط على الشبكة المحلية', github: 'https://github.com/netdiscover-scanner/netdiscover', kali: 'متوفر مسبقاً' },
    
    // Web Security Tools
    { id: 'burpsuite', name: 'Burp Suite', icon: 'fa-spider', category: 'web', description: 'منصة شاملة لاختبار أمان تطبيقات الويب', install: 'تحميل من الموقع الرسمي', usage: 'تشغيل ملف JAR', problems: 'النسخة المجانية محدودة الميزات', github: 'N/A (Commercial)', kali: 'burpsuite' },
    { id: 'owasp-zap', name: 'OWASP ZAP', icon: 'fa-shield-virus', category: 'web', description: 'أداة مفتوحة المصدر لاختبار أمان الويب', install: 'sudo apt-get install zaproxy', usage: 'zaproxy', problems: 'قد يحتاج إعدادات بروكسي', github: 'https://github.com/zaproxy/zaproxy', kali: 'متوفر مسبقاً' },
    { id: 'sqlmap', name: 'SQLMap', icon: 'fa-database', category: 'web', description: 'كشف واستغلال ثغرات SQL Injection', install: 'sudo apt-get install sqlmap', usage: 'sqlmap -u "target.com?id=1"', problems: 'قد يتم اكتشافه بسهولة', github: 'https://github.com/sqlmapproject/sqlmap', kali: 'متوفر مسبقاً' },
    { id: 'nikto', name: 'Nikto', icon: 'fa-search-plus', category: 'web', description: 'مسح خوادم الويب للثغرات', install: 'sudo apt-get install nikto', usage: 'nikto -h target.com', problems: 'قد يكون صاخباً في السجلات', github: 'https://github.com/sullo/nikto', kali: 'متوفر مسبقاً' },
    { id: 'dirb', name: 'DirBuster/Dirb', icon: 'fa-folder-open', category: 'web', description: 'اكتشاف الملفات والمجلدات المخفية', install: 'sudo apt-get install dirb', usage: 'dirb http://target.com', problems: 'قد يكون بطيئاً', github: 'https://github.com/maurosoria/dirsearch', kali: 'متوفر مسبقاً' },
    { id: 'gobuster', name: 'Gobuster', icon: 'fa-compass', category: 'web', description: 'أداة سريعة لاكتشاف الملفات والمجلدات', install: 'sudo apt-get install gobuster', usage: 'gobuster dir -u target.com -w wordlist.txt', problems: 'يتطلب قائمة كلمات جيدة', github: 'https://github.com/OJ/gobuster', kali: 'متوفر مسبقاً' },
    { id: 'wfuzz', name: 'wfuzz', icon: 'fa-keyboard', category: 'web', description: 'أداة فحص القوة الغاشمة لتطبيقات الويب', install: 'sudo apt-get install wfuzz', usage: 'wfuzz -c -z file,wordlist.txt target.com/FUZZ', problems: 'قد يحتاج إعدادات بروكسي', github: 'https://github.com/xmendez/wfuzz', kali: 'متوفر مسبقاً' },
    { id: 'xsser', name: 'XSSer', icon: 'fa-bug', category: 'web', description: 'أداة متقدمة لاختبار ثغرات XSS', install: 'sudo apt-get install xsser', usage: 'xsser -u target.com', problems: 'قد يحتاج Python 2', github: 'https://github.com/epsylon/xsser', kali: 'متوفر مسبقاً' },
    
    // Password Cracking
    { id: 'john', name: 'John the Ripper', icon: 'fa-key', category: 'password', description: 'أداة قوية لكسر كلمات المرور', install: 'sudo apt-get install john', usage: 'john password.txt', problems: 'قد يستغرق وقتاً طويلاً', github: 'https://github.com/openwall/john', kali: 'متوفر مسبقاً' },
    { id: 'hashcat', name: 'Hashcat', icon: 'fa-unlock-alt', category: 'password', description: 'أسرع أداة لكسر كلمات المرور', install: 'sudo apt-get install hashcat', usage: 'hashcat -m 0 hash.txt wordlist.txt', problems: 'يتطلب GPU قوي للسرعة', github: 'https://github.com/hashcat/hashcat', kali: 'متوفر مسبقاً' },
    { id: 'hydra', name: 'Hydra', icon: 'fa-bolt', category: 'password', description: 'هجمات القوة الغاشمة على الخدمات', install: 'sudo apt-get install hydra', usage: 'hydra -l user -P pass.txt ssh://target.com', problems: 'قد يتم حظره بعد محاولات كثيرة', github: 'https://github.com/vanhauser-thc/thc-hydra', kali: 'متوفر مسبقاً' },
    { id: 'medusa', name: 'Medusa', icon: 'fa-user-lock', category: 'password', description: 'أداة قوة غاشمة سريعة ومتوازية', install: 'sudo apt-get install medusa', usage: 'medusa -h target.com -U users.txt -P passwords.txt', problems: 'قد يحتاج إعدادات خاصة', github: 'https://github.com/jmk-foofus/medusa', kali: 'متوفر مسبقاً' },
    { id: 'crunch', name: 'Crunch', icon: 'fa-keyboard', category: 'password', description: 'مولد قوائم كلمات المرور', install: 'sudo apt-get install crunch', usage: 'crunch 8 8 -t @@@@####', problems: 'الملفات الكبيرة قد تكون ضخمة', github: 'https://github.com/crunchsec/crunch', kali: 'متوفر مسبقاً' },
    
    // Exploitation Tools
    { id: 'metasploit', name: 'Metasploit Framework', icon: 'fa-bomb', category: 'exploitation', description: 'إطار عمل شامل لاختبار الاختراق', install: 'sudo apt-get install metasploit-framework', usage: 'msfconsole', problems: 'قد يحتاج تحديثات دورية', github: 'https://github.com/rapid7/metasploit-framework', kali: 'متوفر مسبقاً' },
    { id: 'exploitdb', name: 'Exploit-DB', icon: 'fa-database', category: 'exploitation', description: 'قاعدة بيانات شاملة للثغرات', install: 'sudo apt-get install exploitdb', usage: 'searchsploit apache', problems: 'يحتاج تحديث دوري', github: 'https://github.com/offensive-security/exploitdb', kali: 'متوفر مسبقاً' },
    { id: 'searchsploit', name: 'SearchSploit', icon: 'fa-search', category: 'exploitation', description: 'بحث سريع في Exploit-DB', install: 'sudo apt-get install exploitdb', usage: 'searchsploit wordpress', problems: 'قد يحتاج تحديث قاعدة البيانات', github: 'https://github.com/offensive-security/exploitdb', kali: 'متوفر مسبقاً' },
    { id: 'beef', name: 'BeEF Framework', icon: 'fa-chrome', category: 'exploitation', description: 'إطار عمل لاستغلال المتصفحات', install: 'sudo apt-get install beef-xss', usage: 'beef-xss', problems: 'قد يحتاج Node.js', github: 'https://github.com/beefproject/beef', kali: 'متوفر مسبقاً' },
    { id: 'armitage', name: 'Armitage', icon: 'fa-crosshairs', category: 'exploitation', description: 'واجهة رسومية لـ Metasploit', install: 'sudo apt-get install armitage', usage: 'armitage', problems: 'قد يحتاج Java', github: 'https://github.com/rsmudge/armitage', kali: 'متوفر مسبقاً' },
    
    // Wireless Security
    { id: 'aircrack', name: 'Aircrack-ng', icon: 'fa-wifi', category: 'wireless', description: 'أدوات اختبار أمان الشبكات اللاسلكية', install: 'sudo apt-get install aircrack-ng', usage: 'aircrack-ng capture.cap', problems: 'يتطلب بطاقة شبكة متوافقة', github: 'https://github.com/aircrack-ng/aircrack-ng', kali: 'متوفر مسبقاً' },
    { id: 'reaver', name: 'Reaver', icon: 'fa-signal', category: 'wireless', description: 'كسر WPS في أجهزة WiFi', install: 'sudo apt-get install reaver', usage: 'reaver -i wlan0 -b MAC', problems: 'قد يستغرق ساعات', github: 'https://github.com/t6x/reaver-wps-fork-t6x', kali: 'متوفر مسبقاً' },
    { id: 'wifite', name: 'Wifite', icon: 'fa-network-wired', category: 'wireless', description: 'أتمتة هجمات WiFi', install: 'sudo apt-get install wifite', usage: 'wifite', problems: 'يتطلب أذونات root', github: 'https://github.com/derv82/wifite2', kali: 'متوفر مسبقاً' },
    { id: 'kismet', name: 'Kismet', icon: 'fa-satellite', category: 'wireless', description: 'كشف شبكات WiFi ومراقبة الحركة', install: 'sudo apt-get install kismet', usage: 'kismet', problems: 'قد يحتاج إعدادات خاصة', github: 'https://github.com/kismetwireless/kismet', kali: 'متوفر مسبقاً' },
    
    // Forensic Tools
    { id: 'autopsy', name: 'Autopsy', icon: 'fa-microscope', category: 'forensics', description: 'أداة تحقيق جنائي رقمي', install: 'sudo apt-get install autopsy', usage: 'autopsy', problems: 'قد يحتاج Java', github: 'https://github.com/sleuthkit/autopsy', kali: 'متوفر مسبقاً' },
    { id: 'volatility', name: 'Volatility', icon: 'fa-memory', category: 'forensics', description: 'تحليل ذاكرة النظام', install: 'sudo apt-get install volatility', usage: 'volatility -f memory.dmp imageinfo', problems: 'قد يحتاج Python 3', github: 'https://github.com/volatilityfoundation/volatility', kali: 'متوفر مسبقاً' },
    { id: 'binwalk', name: 'Binwalk', icon: 'fa-file-archive', category: 'forensics', description: 'تحليل الملفات الثنائية', install: 'sudo apt-get install binwalk', usage: 'binwalk file.bin', problems: 'قد يحتاج Python', github: 'https://github.com/ReFirmLabs/binwalk', kali: 'متوفر مسبقاً' },
    { id: 'sleuthkit', name: 'The Sleuth Kit', icon: 'fa-search', category: 'forensics', description: 'أدوات التحقيق الجنائي', install: 'sudo apt-get install sleuthkit', usage: 'fls -r /dev/sda1', problems: 'قد يكون معقداً للمبتدئين', github: 'https://github.com/sleuthkit/sleuthkit', kali: 'متوفر مسبقاً' },
    { id: 'foremost', name: 'Foremost', icon: 'fa-file', category: 'forensics', description: 'استخراج الملفات من الصور', install: 'sudo apt-get install foremost', usage: 'foremost -i disk.img', problems: 'قد يستغرق وقتاً', github: 'https://github.com/korczis/foremost', kali: 'متوفر مسبقاً' },
    
    // Analysis Tools
    { id: 'wireshark', name: 'Wireshark', icon: 'fa-eye', category: 'analysis', description: 'محلل بروتوكولات الشبكة', install: 'sudo apt-get install wireshark', usage: 'wireshark', problems: 'قد يحتاج صلاحيات خاصة', github: 'https://github.com/wireshark/wireshark', kali: 'متوفر مسبقاً' },
    { id: 'tcpdump', name: 'tcpdump', icon: 'fa-network-wired', category: 'analysis', description: 'التقاط وتحليل حركة الشبكة', install: 'sudo apt-get install tcpdump', usage: 'tcpdump -i eth0', problems: 'يتطلب صلاحيات root', github: 'https://github.com/the-tcpdump-group/tcpdump', kali: 'متوفر مسبقاً' },
    { id: 'ettercap', name: 'Ettercap', icon: 'fa-user-secret', category: 'analysis', description: 'أداة MITM للشبكات', install: 'sudo apt-get install ettercap-text-only', usage: 'ettercap -T -M arp', problems: 'قد يتم اكتشافه', github: 'https://github.com/Ettercap/ettercap', kali: 'متوفر مسبقاً' },
    { id: 'mitmf', name: 'MITMf', icon: 'fa-hand-point-right', category: 'analysis', description: 'إطار عمل متقدم لـ MITM', install: 'git clone https://github.com/byt3bl33d3r/MITMf', usage: 'python mitmf.py -i eth0', problems: 'قد يحتاج Python 2', github: 'https://github.com/byt3bl33d3r/MITMf', kali: 'يتطلب تثبيت يدوي' },
    
    // Malware Analysis
    { id: 'ghidra', name: 'Ghidra', icon: 'fa-code', category: 'analysis', description: 'أداة عكس هندسة من NSA', install: 'تحميل من الموقع الرسمي', usage: 'ghidra', problems: 'يتطلب Java', github: 'https://github.com/NationalSecurityAgency/ghidra', kali: 'يتطلب تثبيت يدوي' },
    { id: 'radare2', name: 'radare2', icon: 'fa-code', category: 'analysis', description: 'إطار عمل عكس الهندسة', install: 'sudo apt-get install radare2', usage: 'r2 binary', problems: 'قد يكون معقداً', github: 'https://github.com/radareorg/radare2', kali: 'متوفر مسبقاً' },
    { id: 'pegasus', name: 'Pegasus', icon: 'fa-bug', category: 'analysis', description: 'تحليل البرمجيات الخبيثة', install: 'sudo apt-get install pegasus', usage: 'pegasus file.exe', problems: 'قد يحتاج إعدادات خاصة', github: 'N/A', kali: 'متوفر مسبقاً' },
    { id: 'yara', name: 'YARA', icon: 'fa-shield-alt', category: 'analysis', description: 'أداة تعريف البرمجيات الخبيثة', install: 'sudo apt-get install yara', usage: 'yara rule.yar file.exe', problems: 'يتطلب كتابة قواعد', github: 'https://github.com/VirusTotal/yara', kali: 'متوفر مسبقاً' },
    
    // Other Tools
    { id: 'maltego', name: 'Maltego', icon: 'fa-sitemap', category: 'network', description: 'جمع المعلومات والاستخبارات', install: 'تحميل من الموقع الرسمي', usage: 'maltego', problems: 'النسخة المجانية محدودة', github: 'N/A (Commercial)', kali: 'يتطلب تثبيت يدوي' },
    { id: 'shodan', name: 'Shodan CLI', icon: 'fa-globe', category: 'network', description: 'محرك بحث للأجهزة المتصلة', install: 'pip install shodan', usage: 'shodan search apache', problems: 'يتطلب مفتاح API', github: 'https://github.com/achillean/shodan-python', kali: 'يتطلب تثبيت يدوي' },
    { id: 'theharvester', name: 'theHarvester', icon: 'fa-seedling', category: 'network', description: 'جمع معلومات من مصادر مختلفة', install: 'sudo apt-get install theharvester', usage: 'theHarvester -d domain.com -b all', problems: 'قد يحتاج مفاتيح API', github: 'https://github.com/laramies/theHarvester', kali: 'متوفر مسبقاً' },
    { id: 'recon-ng', name: 'Recon-ng', icon: 'fa-binoculars', category: 'network', description: 'إطار عمل لجمع المعلومات', install: 'sudo apt-get install recon-ng', usage: 'recon-ng', problems: 'معظم الوحدات تحتاج API keys', github: 'https://github.com/lanmaster53/recon-ng', kali: 'متوفر مسبقاً' },
    { id: 'spiderfoot', name: 'SpiderFoot', icon: 'fa-spider', category: 'network', description: 'جمع معلومات تلقائي', install: 'pip install spiderfoot', usage: 'spiderfoot', problems: 'قد يحتاج Python 3', github: 'https://github.com/smicallef/spiderfoot', kali: 'يتطلب تثبيت يدوي' },
    { id: 'ncat', name: 'Ncat', icon: 'fa-terminal', category: 'network', description: 'أداة شبكة متقدمة من Nmap', install: 'sudo apt-get install ncat', usage: 'ncat -lvp 4444', problems: 'قد يحتاج إعدادات جدار ناري', github: 'https://github.com/nmap/nmap', kali: 'متوفر مسبقاً' },
    { id: 'socat', name: 'socat', icon: 'fa-exchange-alt', category: 'network', description: 'نقل البيانات عبر الشبكة', install: 'sudo apt-get install socat', usage: 'socat TCP-LISTEN:4444,fork EXEC:/bin/bash', problems: 'قد يكون معقداً', github: 'https://github.com/3ndG4me/socat', kali: 'متوفر مسبقاً' },
    { id: 'netcat', name: 'Netcat', icon: 'fa-terminal', category: 'network', description: 'أداة الشبكة السويسرية', install: 'sudo apt-get install netcat', usage: 'nc -lvp 4444', problems: 'قد يحتاج إعدادات خاصة', github: 'https://github.com/diegocr/netcat', kali: 'متوفر مسبقاً' },
    { id: 'nessus', name: 'Nessus', icon: 'fa-shield-alt', category: 'network', description: 'مسح الثغرات الأمنية', install: 'تحميل من الموقع الرسمي', usage: 'nessus', problems: 'النسخة المجانية محدودة', github: 'N/A (Commercial)', kali: 'يتطلب تثبيت يدوي' },
    { id: 'openvas', name: 'OpenVAS', icon: 'fa-vial', category: 'network', description: 'نظام مفتوح المصدر لمسح الثغرات', install: 'sudo apt-get install openvas', usage: 'openvas-setup', problems: 'الإعداد الأولي طويل', github: 'https://github.com/greenbone/openvas', kali: 'متوفر مسبقاً' },
    { id: 'cobalt', name: 'Cobalt Strike', icon: 'fa-crosshairs', category: 'exploitation', description: 'محاكاة التهديدات المتقدمة', install: 'تحميل من الموقع الرسمي', usage: 'teamserver', problems: 'تجاري فقط', github: 'N/A (Commercial)', kali: 'يتطلب تثبيت يدوي' },
    { id: 'empire', name: 'Empire', icon: 'fa-crown', category: 'exploitation', description: 'إطار عمل PowerShell للاختراق', install: 'git clone https://github.com/EmpireProject/Empire', usage: './empire', problems: 'قد يحتاج Python 3', github: 'https://github.com/EmpireProject/Empire', kali: 'يتطلب تثبيت يدوي' },
    { id: 'covenant', name: 'Covenant', icon: 'fa-gavel', category: 'exploitation', description: 'إطار عمل C# للاختراق', install: 'git clone https://github.com/cobbr/Covenant', usage: 'dotnet run', problems: 'يتطلب .NET Core', github: 'https://github.com/cobbr/Covenant', kali: 'يتطلب تثبيت يدوي' }
];

function initComprehensiveTools() {
    const grid = document.getElementById('toolsComprehensiveGrid');
    if (!grid) return;
    
    // Render all tools
    renderTools(comprehensiveToolsData);
    
    // Setup search
    const searchInput = document.getElementById('toolsSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterTools(e.target.value, document.getElementById('toolsCategory')?.value || 'all');
        });
    }
    
    // Setup category filter
    const categorySelect = document.getElementById('toolsCategory');
    if (categorySelect) {
        categorySelect.addEventListener('change', (e) => {
            filterTools(document.getElementById('toolsSearch')?.value || '', e.target.value);
        });
    }
}

function renderTools(tools) {
    const grid = document.getElementById('toolsComprehensiveGrid');
    if (!grid) return;
    
    grid.innerHTML = tools.map(tool => `
        <div class="tool-card-comprehensive" data-tool="${tool.id}" data-category="${tool.category}" onclick="openToolModalComprehensive('${tool.id}')">
            <div class="tool-header-comprehensive">
                <div class="tool-icon-comprehensive">
                    <i class="fas ${tool.icon}"></i>
                </div>
                <div class="tool-title-comprehensive">
                    <h3>${tool.name}</h3>
                    <span class="tool-category-badge">${getCategoryName(tool.category)}</span>
                </div>
            </div>
            <p class="tool-description-comprehensive">${tool.description}</p>
            <div class="tool-links-comprehensive">
                ${tool.github !== 'N/A (Commercial)' && tool.github !== 'N/A' ? `<a href="${tool.github}" target="_blank" class="tool-link-btn" onclick="event.stopPropagation()"><i class="fab fa-github"></i> GitHub</a>` : ''}
            </div>
        </div>
    `).join('');
}

function filterTools(searchTerm, category) {
    const cards = document.querySelectorAll('.tool-card-comprehensive');
    const term = searchTerm.toLowerCase();
    
    cards.forEach(card => {
        const toolId = card.getAttribute('data-tool');
        const tool = comprehensiveToolsData.find(t => t.id === toolId);
        const cardCategory = card.getAttribute('data-category');
        
        const matchesSearch = !term || 
            tool.name.toLowerCase().includes(term) || 
            tool.description.toLowerCase().includes(term);
        const matchesCategory = category === 'all' || cardCategory === category;
        
        if (matchesSearch && matchesCategory) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function getCategoryName(category) {
    const categories = {
        'network': 'مسح الشبكات',
        'web': 'أمان الويب',
        'password': 'كسر كلمات المرور',
        'exploitation': 'استغلال الثغرات',
        'forensics': 'التحقيق الجنائي',
        'wireless': 'الشبكات اللاسلكية',
        'analysis': 'تحليل البرمجيات'
    };
    return categories[category] || category;
}

function openToolModalComprehensive(toolId) {
    const tool = comprehensiveToolsData.find(t => t.id === toolId);
    if (!tool) return;
    
    const modal = document.getElementById('toolModal') || createToolModal();
    const modalBody = modal.querySelector('.modal-body');
    
    modalBody.innerHTML = `
        <div style="text-align: center; margin-bottom: var(--spacing-lg);">
            <div style="width: 80px; height: 80px; background: var(--gradient-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto var(--spacing-md); font-size: 2.5rem;">
                <i class="fas ${tool.icon}"></i>
            </div>
            <h2 style="color: var(--text-primary); margin-bottom: var(--spacing-sm);">${tool.name}</h2>
            <span class="tool-category-badge">${getCategoryName(tool.category)}</span>
        </div>
        
        <div style="background: rgba(0, 212, 255, 0.05); border: 1px solid rgba(0, 212, 255, 0.2); border-radius: var(--border-radius); padding: var(--spacing-md); margin-bottom: var(--spacing-lg);">
            <h4 style="color: var(--primary-color); margin-bottom: var(--spacing-sm);"><i class="fas fa-info-circle"></i> الوصف</h4>
            <p style="color: var(--text-secondary); line-height: 1.8;">${tool.description}</p>
        </div>
        
        <div style="background: rgba(0, 255, 136, 0.05); border: 1px solid rgba(0, 255, 136, 0.2); border-radius: var(--border-radius); padding: var(--spacing-md); margin-bottom: var(--spacing-lg);">
            <h4 style="color: var(--success-color); margin-bottom: var(--spacing-sm);"><i class="fas fa-download"></i> التثبيت</h4>
            <code style="background: var(--darker-bg); padding: var(--spacing-sm); border-radius: var(--border-radius); display: block; color: var(--primary-color); margin: var(--spacing-sm) 0; font-family: 'Courier New', monospace;">${tool.install}</code>
            <p style="color: var(--text-secondary); margin-top: var(--spacing-sm); font-size: 0.9rem;">${tool.kali}</p>
        </div>
        
        <div style="background: rgba(255, 170, 0, 0.05); border: 1px solid rgba(255, 170, 0, 0.2); border-radius: var(--border-radius); padding: var(--spacing-md); margin-bottom: var(--spacing-lg);">
            <h4 style="color: var(--warning-color); margin-bottom: var(--spacing-sm);"><i class="fas fa-play"></i> طريقة الاستخدام</h4>
            <code style="background: var(--darker-bg); padding: var(--spacing-sm); border-radius: var(--border-radius); display: block; color: var(--primary-color); margin: var(--spacing-sm) 0; font-family: 'Courier New', monospace;">${tool.usage}</code>
        </div>
        
        <div style="background: rgba(255, 51, 102, 0.05); border: 1px solid rgba(255, 51, 102, 0.2); border-radius: var(--border-radius); padding: var(--spacing-md); margin-bottom: var(--spacing-lg);">
            <h4 style="color: var(--error-color); margin-bottom: var(--spacing-sm);"><i class="fas fa-exclamation-triangle"></i> المشاكل المحتملة</h4>
            <p style="color: var(--text-secondary); line-height: 1.8;">${tool.problems}</p>
        </div>
        
        <div style="display: flex; gap: var(--spacing-md); justify-content: center; flex-wrap: wrap; margin-top: var(--spacing-xl);">
            ${tool.github !== 'N/A (Commercial)' && tool.github !== 'N/A' ? `<a href="${tool.github}" target="_blank" class="btn btn-primary"><i class="fab fa-github"></i> GitHub</a>` : ''}
            <a href="https://www.kali.org/get-kali/#kali-installer-images" target="_blank" class="btn btn-secondary"><i class="fab fa-linux"></i> تحميل Kali Linux</a>
        </div>
    `;
    
    modal.style.display = 'block';
}

function createToolModal() {
    const modal = document.createElement('div');
    modal.id = 'toolModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 800px;">
            <div class="modal-header">
                <h3>تفاصيل الأداة</h3>
                <span class="close" onclick="closeToolModal()">&times;</span>
            </div>
            <div class="modal-body"></div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeToolModal();
        }
    });
    
    return modal;
}

function closeToolModal() {
    const modal = document.getElementById('toolModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// ==================== Kali Linux Terminal Animations ====================

function initKaliTerminal() {
    const terminal = document.getElementById('kaliTerminal');
    if (!terminal) return;
    
    // Animate terminal lines on section show
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateTerminalLines();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(terminal);
}

function animateTerminalLines() {
    const lines = document.querySelectorAll('.terminal-line-hacker .typing-animation');
    lines.forEach((line, index) => {
        setTimeout(() => {
            const text = line.getAttribute('data-text');
            if (text) {
                line.style.width = '0';
                line.textContent = '';
                setTimeout(() => {
                    line.textContent = text;
                    line.style.width = '100%';
                }, 100);
            }
        }, index * 500);
    });
}

// Initialize terminal when Kali section is shown
document.addEventListener('DOMContentLoaded', () => {
    initKaliTerminal();
    
    // Watch for section changes
    const kaliSection = document.getElementById('kali');
    if (kaliSection) {
        const observer = new MutationObserver(() => {
            if (kaliSection.classList.contains('active')) {
                setTimeout(animateTerminalLines, 300);
            }
        });
        
        observer.observe(kaliSection, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
});

// ==================== Certifications System ====================

const certificationsData = {
    ceh: {
        name: 'CEH - Certified Ethical Hacker',
        description: 'شهادة معتمدة في الاختراق الأخلاقي من EC-Council',
        duration: '40 ساعة',
        rating: '4.8/5',
        modules: [
            { title: 'مقدمة في الأمن السيبراني', lessons: 5, duration: '3 ساعات' },
            { title: 'مسح الشبكات والأنظمة', lessons: 8, duration: '5 ساعات' },
            { title: 'كشف الثغرات', lessons: 10, duration: '6 ساعات' },
            { title: 'استغلال الثغرات', lessons: 12, duration: '8 ساعات' },
            { title: 'أدوات الاختراق', lessons: 15, duration: '10 ساعات' },
            { title: 'التحقيق الجنائي الرقمي', lessons: 7, duration: '5 ساعات' },
            { title: 'التقارير والأخلاقيات', lessons: 4, duration: '3 ساعات' }
        ],
        price: 'مجاني',
        includes: ['دروس فيديو', 'تمارين عملية', 'شهادة معتمدة', 'دعم فني']
    },
    cissp: {
        name: 'CISSP - Security Professional',
        description: 'شهادة محترف أمن المعلومات من (ISC)²',
        duration: '60 ساعة',
        rating: '4.9/5',
        modules: [
            { title: 'الأمن والتحكم في الوصول', lessons: 12, duration: '8 ساعات' },
            { title: 'أمن الشبكات والاتصالات', lessons: 15, duration: '10 ساعات' },
            { title: 'إدارة الهوية والوصول', lessons: 10, duration: '7 ساعات' },
            { title: 'تقييم وإدارة المخاطر', lessons: 14, duration: '9 ساعات' },
            { title: 'أمن التطبيقات', lessons: 11, duration: '8 ساعات' },
            { title: 'الأمن العملياتي', lessons: 13, duration: '9 ساعات' },
            { title: 'التحقيق الجنائي والأخلاقيات', lessons: 9, duration: '6 ساعات' },
            { title: 'الأمن السحابي', lessons: 8, duration: '5 ساعات' }
        ],
        price: 'مجاني',
        includes: ['دروس متقدمة', 'حالات دراسية', 'شهادة معتمدة', 'دعم مستمر']
    },
    securityplus: {
        name: 'CompTIA Security+',
        description: 'شهادة أساسية في الأمن السيبراني من CompTIA',
        duration: '30 ساعة',
        rating: '4.7/5',
        modules: [
            { title: 'مقدمة في الأمن السيبراني', lessons: 6, duration: '4 ساعات' },
            { title: 'التهديدات والهجمات', lessons: 8, duration: '5 ساعات' },
            { title: 'التشفير والشهادات', lessons: 7, duration: '5 ساعات' },
            { title: 'أمن الشبكات', lessons: 9, duration: '6 ساعات' },
            { title: 'إدارة الهوية', lessons: 6, duration: '4 ساعات' },
            { title: 'أمان التطبيقات', lessons: 7, duration: '5 ساعات' },
            { title: 'التحقيق والحوادث', lessons: 5, duration: '3 ساعات' }
        ],
        price: 'مجاني',
        includes: ['دروس تفاعلية', 'معامل افتراضية', 'شهادة معتمدة', 'اختبارات تجريبية']
    },
    oscp: {
        name: 'OSCP - Penetration Testing',
        description: 'شهادة اختبار الاختراق العملي من Offensive Security',
        duration: '80 ساعة',
        rating: '5.0/5',
        modules: [
            { title: 'أساسيات Kali Linux', lessons: 10, duration: '8 ساعات' },
            { title: 'مسح الشبكات المتقدم', lessons: 12, duration: '10 ساعات' },
            { title: 'استغلال الثغرات', lessons: 20, duration: '15 ساعة' },
            { title: 'Post-Exploitation', lessons: 15, duration: '12 ساعة' },
            { title: 'Buffer Overflow', lessons: 18, duration: '14 ساعة' },
            { title: 'Privilege Escalation', lessons: 14, duration: '11 ساعة' },
            { title: 'التحرك الأفقي', lessons: 10, duration: '8 ساعات' },
            { title: 'التحقيق الجنائي', lessons: 8, duration: '6 ساعات' }
        ],
        price: 'مجاني',
        includes: ['مختبر حقيقي', 'هجمات عملية', 'شهادة معتمدة', 'دعم 24/7']
    }
};

function openCertificationCourse(certId) {
    const cert = certificationsData[certId];
    if (!cert) {
        showNotification('error', 'الشهادة غير موجودة');
        return;
    }
    
    const modal = document.getElementById('certModal') || createCertModal();
    const modalBody = modal.querySelector('.modal-body');
    
    modalBody.innerHTML = `
        <div class="cert-course-header" style="text-align: center; margin-bottom: var(--spacing-xl); padding-bottom: var(--spacing-lg); border-bottom: 2px solid var(--border-color);">
            <h2 style="color: var(--primary-color); margin-bottom: var(--spacing-sm); font-size: 2rem;">${cert.name}</h2>
            <p style="color: var(--text-secondary); font-size: 1.1rem; margin-bottom: var(--spacing-md);">${cert.description}</p>
            <div style="display: flex; justify-content: center; gap: var(--spacing-lg); flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-clock" style="color: var(--primary-color);"></i>
                    <span style="color: var(--text-secondary);">${cert.duration}</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-star" style="color: var(--warning-color);"></i>
                    <span style="color: var(--text-secondary);">${cert.rating}</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-tag" style="color: var(--success-color);"></i>
                    <span style="color: var(--text-secondary); font-weight: 600;">${cert.price}</span>
                </div>
            </div>
        </div>
        
        <div class="cert-includes" style="background: rgba(0, 212, 255, 0.05); border: 1px solid rgba(0, 212, 255, 0.2); border-radius: var(--border-radius); padding: var(--spacing-md); margin-bottom: var(--spacing-lg);">
            <h4 style="color: var(--primary-color); margin-bottom: var(--spacing-md);"><i class="fas fa-check-circle"></i> ما يشمل هذه الدورة:</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-sm);">
                ${cert.includes.map(item => `
                    <div style="display: flex; align-items: center; gap: var(--spacing-xs); color: var(--text-secondary);">
                        <i class="fas fa-check" style="color: var(--success-color);"></i>
                        <span>${item}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="cert-modules" style="margin-bottom: var(--spacing-lg);">
            <h4 style="color: var(--text-primary); margin-bottom: var(--spacing-md); font-size: 1.3rem;"><i class="fas fa-list"></i> محتويات الدورة:</h4>
            <div style="display: flex; flex-direction: column; gap: var(--spacing-sm);">
                ${cert.modules.map((module, index) => `
                    <div class="module-card" style="background: var(--card-bg); border: 1px solid var(--border-color); border-radius: var(--border-radius); padding: var(--spacing-md); transition: var(--transition-normal); cursor: pointer;" onclick="toggleModule(${index})">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div style="display: flex; align-items: center; gap: var(--spacing-md);">
                                <div style="width: 40px; height: 40px; background: var(--gradient-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--text-primary); font-weight: 600;">
                                    ${index + 1}
                                </div>
                                <div>
                                    <h5 style="color: var(--text-primary); margin-bottom: var(--spacing-xs); font-size: 1.1rem;">${module.title}</h5>
                                    <div style="display: flex; gap: var(--spacing-md); color: var(--text-secondary); font-size: 0.9rem;">
                                        <span><i class="fas fa-book"></i> ${module.lessons} درس</span>
                                        <span><i class="fas fa-clock"></i> ${module.duration}</span>
                                    </div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-down" style="color: var(--primary-color);"></i>
                        </div>
                        <div class="module-content" style="display: none; margin-top: var(--spacing-md); padding-top: var(--spacing-md); border-top: 1px solid var(--border-color);">
                            <p style="color: var(--text-secondary); line-height: 1.8; margin-bottom: var(--spacing-md);">سنتعلم في هذا الوحدة: ${module.title} بشكل شامل مع تطبيق عملي</p>
                            <button class="btn btn-primary" style="width: 100%;" onclick="startModule('${certId}', ${index})">
                                <i class="fas fa-play"></i> ابدأ الوحدة
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="display: flex; gap: var(--spacing-md); justify-content: center; margin-top: var(--spacing-xl);">
            <button class="btn btn-primary" onclick="enrollInCourse('${certId}')" style="font-size: 1.1rem; padding: var(--spacing-md) var(--spacing-xl);">
                <i class="fas fa-user-plus"></i> سجل في الدورة الآن
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function createCertModal() {
    const modal = document.createElement('div');
    modal.id = 'certModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 900px; max-height: 90vh; overflow-y: auto;">
            <div class="modal-header">
                <h3>الدورة التدريبية</h3>
                <span class="close" onclick="closeCertModal()">&times;</span>
            </div>
            <div class="modal-body"></div>
        </div>
    `;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeCertModal();
    });
    
    return modal;
}

function closeCertModal() {
    const modal = document.getElementById('certModal');
    if (modal) modal.style.display = 'none';
}

function toggleModule(index) {
    const modules = document.querySelectorAll('.module-card');
    const module = modules[index];
    const content = module.querySelector('.module-content');
    const icon = module.querySelector('.fa-chevron-down');
    
    content.style.display = content.style.display === 'none' ? 'block' : 'none';
    icon.style.transform = content.style.display === 'none' ? 'rotate(0deg)' : 'rotate(180deg)';
}

function startModule(certId, moduleIndex) {
    const cert = certificationsData[certId];
    const module = cert.modules[moduleIndex];
    showNotification('success', `بدأت الوحدة: ${module.title}`);
    // يمكن إضافة انتقال إلى صفحة الدرس هنا
}

function enrollInCourse(certId) {
    const cert = certificationsData[certId];
    showNotification('success', `تم التسجيل بنجاح في دورة ${cert.name}! 🎉`);
    closeCertModal();
}

// ==================== Blog System ====================

const blogArticles = {
    basics: {
        title: 'دليل شامل لأساسيات الأمن السيبراني',
        author: 'محمد المساعيد',
        date: '15 يناير 2024',
        category: 'أساسيات الأمن',
        content: `
            <h2>مقدمة في الأمن السيبراني</h2>
            <p>الأمن السيبراني هو ممارسة حماية الأنظمة والشبكات والبرامج من الهجمات الرقمية. هذه الهجمات عادة ما تستهدف الوصول إلى المعلومات الحساسة أو تغييرها أو تدميرها أو ابتزاز المال من المستخدمين.</p>
            
            <h3>المبادئ الأساسية:</h3>
            <ul>
                <li><strong>السرية (Confidentiality):</strong> ضمان عدم وصول الأشخاص غير المصرح لهم إلى المعلومات</li>
                <li><strong>السلامة (Integrity):</strong> ضمان دقة واكتمال المعلومات</li>
                <li><strong>التوفر (Availability):</strong> ضمان أن الخدمات والمعلومات متاحة عند الحاجة</li>
            </ul>
            
            <h3>أنواع التهديدات:</h3>
            <ol>
                <li><strong>البرمجيات الخبيثة:</strong> فيروسات، أحصنة طروادة، برمجيات الفدية</li>
                <li><strong>هجمات Phishing:</strong> محاولات خداع المستخدمين للحصول على معلومات حساسة</li>
                <li><strong>هجمات DDoS:</strong> إغراق الخوادم بالطلبات لتجاوز قدرتها</li>
                <li><strong>استغلال الثغرات:</strong> استخدام نقاط الضعف في الأنظمة</li>
            </ol>
            
            <h3>أفضل الممارسات:</h3>
            <ul>
                <li>استخدام كلمات مرور قوية وفريدة</li>
                <li>تفعيل المصادقة الثنائية (2FA)</li>
                <li>تحديث البرامج باستمرار</li>
                <li>تجنب فتح الروابط المشبوهة</li>
                <li>استخدام جدار ناري وبرامج مكافحة الفيروسات</li>
            </ul>
        `
    },
    pentesting: {
        title: 'كيف تبدأ في اختبار الاختراق',
        author: 'محمد المساعيد',
        date: '12 يناير 2024',
        category: 'اختبار الاختراق',
        content: `
            <h2>مقدمة في اختبار الاختراق</h2>
            <p>اختبار الاختراق (Penetration Testing) هو عملية محاكاة هجوم إلكتروني على نظام أو شبكة لتحديد نقاط الضعف قبل أن يستغلها المهاجمون الحقيقيون.</p>
            
            <h3>الخطوات الأساسية:</h3>
            <ol>
                <li><strong>جمع المعلومات (Reconnaissance):</strong> جمع المعلومات عن الهدف باستخدام أدوات مثل Nmap و Shodan</li>
                <li><strong>المسح (Scanning):</strong> تحديد المنافذ المفتوحة والخدمات قيد التشغيل</li>
                <li><strong>كشف الثغرات:</strong> استخدام أدوات مثل Nessus أو OpenVAS</li>
                <li><strong>الاستغلال:</strong> استغلال الثغرات المكتشفة باستخدام Metasploit</li>
                <li><strong>Post-Exploitation:</strong> الحفاظ على الوصول وجمع المزيد من المعلومات</li>
                <li><strong>التقارير:</strong> توثيق النتائج والتوصيات</li>
            </ol>
            
            <h3>الأدوات الأساسية:</h3>
            <ul>
                <li><strong>Kali Linux:</strong> توزيعة متخصصة تحتوي على 600+ أداة</li>
                <li><strong>Nmap:</strong> مسح الشبكات والمنافذ</li>
                <li><strong>Metasploit:</strong> إطار عمل لاستغلال الثغرات</li>
                <li><strong>Burp Suite:</strong> اختبار أمان تطبيقات الويب</li>
                <li><strong>Wireshark:</strong> تحليل حركة الشبكة</li>
            </ul>
            
            <h3>المختبرات التدريبية:</h3>
            <p>ابدأ بمختبرات آمنة مثل:</p>
            <ul>
                <li>DVWA (Damn Vulnerable Web Application)</li>
                <li>Metasploitable</li>
                <li>HackTheBox</li>
                <li>TryHackMe</li>
            </ul>
        `
    },
    tools: {
        title: 'أفضل 10 أدوات أمنية لعام 2024',
        author: 'محمد المساعيد',
        date: '10 يناير 2024',
        category: 'أدوات الأمن',
        content: `
            <h2>أفضل أدوات الأمن السيبراني لعام 2024</h2>
            <p>اخترنا لك أفضل الأدوات الأمنية التي يجب أن تكون في صندوق أدواتك:</p>
            
            <h3>1. Nmap - Network Mapper</h3>
            <p>أداة مسح الشبكات الأكثر شعبية. تستخدم لاكتشاف المضيفين والخدمات على الشبكة.</p>
            <code>nmap -sS target.com</code>
            
            <h3>2. Metasploit Framework</h3>
            <p>إطار عمل شامل لاختبار الاختراق مع قاعدة بيانات ضخمة من الثغرات.</p>
            
            <h3>3. Burp Suite</h3>
            <p>منصة شاملة لاختبار أمان تطبيقات الويب.</p>
            
            <h3>4. Wireshark</h3>
            <p>محلل بروتوكولات الشبكة لفحص حركة البيانات.</p>
            
            <h3>5. SQLMap</h3>
            <p>أداة متخصصة في اكتشاف واستغلال ثغرات SQL Injection.</p>
            
            <h3>6. Aircrack-ng</h3>
            <p>مجموعة أدوات لاختبار أمان الشبكات اللاسلكية.</p>
            
            <h3>7. John the Ripper</h3>
            <p>أداة قوية لكسر كلمات المرور.</p>
            
            <h3>8. Hashcat</h3>
            <p>أسرع أداة لكسر كلمات المرور باستخدام GPU.</p>
            
            <h3>9. Ghidra</h3>
            <p>أداة عكس هندسة من NSA لمحلل البرمجيات.</p>
            
            <h3>10. OWASP ZAP</h3>
            <p>أداة مفتوحة المصدر لاختبار أمان تطبيقات الويب.</p>
        `
    }
};

function openBlogArticle(articleId) {
    const article = blogArticles[articleId];
    if (!article) {
        showNotification('error', 'المقال غير موجود');
        return;
    }
    
    const modal = document.getElementById('blogModal') || createBlogModal();
    const modalBody = modal.querySelector('.modal-body');
    
    modalBody.innerHTML = `
        <div class="blog-article-header" style="margin-bottom: var(--spacing-xl); padding-bottom: var(--spacing-lg); border-bottom: 2px solid var(--border-color);">
            <div class="blog-category" style="display: inline-block; background: rgba(0, 212, 255, 0.1); color: var(--primary-color); padding: 6px 16px; border-radius: 20px; margin-bottom: var(--spacing-md); border: 1px solid rgba(0, 212, 255, 0.3);">
                ${article.category}
            </div>
            <h2 style="color: var(--text-primary); margin-bottom: var(--spacing-md); font-size: 2rem; line-height: 1.4;">${article.title}</h2>
            <div style="display: flex; gap: var(--spacing-lg); color: var(--text-secondary); flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-user"></i>
                    <span>${article.author}</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-calendar"></i>
                    <span>${article.date}</span>
                </div>
            </div>
        </div>
        
        <div class="blog-article-content" style="color: var(--text-secondary); line-height: 1.9; font-size: 1.05rem;">
            ${article.content}
        </div>
        
        <div style="margin-top: var(--spacing-xl); padding-top: var(--spacing-lg); border-top: 2px solid var(--border-color); text-align: center;">
            <button class="btn btn-primary" onclick="shareArticle('${articleId}')">
                <i class="fas fa-share"></i> شارك المقال
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function createBlogModal() {
    const modal = document.createElement('div');
    modal.id = 'blogModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 900px; max-height: 90vh; overflow-y: auto;">
            <div class="modal-header">
                <h3>مقال المدونة</h3>
                <span class="close" onclick="closeBlogModal()">&times;</span>
            </div>
            <div class="modal-body"></div>
        </div>
    `;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeBlogModal();
    });
    
    return modal;
}

function closeBlogModal() {
    const modal = document.getElementById('blogModal');
    if (modal) modal.style.display = 'none';
}

function shareArticle(articleId) {
    if (navigator.share) {
        navigator.share({
            title: blogArticles[articleId].title,
            text: blogArticles[articleId].description || '',
            url: window.location.href
        });
    } else {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
        showNotification('success', 'تم نسخ الرابط!');
    }
}

// ==================== Challenges System (Unified & Working) ====================

// Make all functions globally accessible
window.startChallenge = function(challengeType) {
    const challenges = {
        sql: {
            title: 'تحدي SQL Injection',
            description: 'اكتشف ثغرة SQL Injection في الموقع',
            difficulty: 'سهل',
            hints: [
                'جرب إدخال رموز خاصة في خانة البحث',
                'استخدم أوامر SQL مثل UNION SELECT',
                'الهدف: استخراج كلمات المرور من قاعدة البيانات'
            ],
            flag: 'CTF{CyberSec_SQL_Master_2024}'
        },
        xss: {
            title: 'تحدي XSS',
            description: 'استغل ثغرة XSS لتنفيذ JavaScript',
            difficulty: 'متوسط',
            hints: [
                'جرب إدخال <script> في خانة التعليق',
                'استخدم alert() لإثبات النجاح',
                'الهدف: تنفيذ كود JavaScript على المتصفح'
            ],
            flag: 'CTF{XSS_Hunter_2024}'
        },
        rce: {
            title: 'تحدي RCE',
            description: 'حقق تنفيذ أوامر عن بُعد',
            difficulty: 'صعب',
            hints: [
                'ابحث عن مجلد upload في الموقع',
                'جرب رفع ملف shell',
                'الهدف: الوصول إلى Shell على الخادم'
            ],
            flag: 'CTF{RCE_Expert_2024}'
        },
        expert: {
            title: 'تحدي المختبر الكامل',
            description: 'اختبر جميع مهاراتك',
            difficulty: 'خبير',
            hints: [
                'استخدم جميع الأدوات المتاحة',
                'جمع المعلومات أولاً',
                'الهدف: تحقيق Shell + استخراج FLAG'
            ],
            flag: 'CTF{Ultimate_CyberSec_Master_2024}'
        }
    };
    
    const challenge = challenges[challengeType];
    if (!challenge) {
        showNotification('warning', 'نوع التحدي غير صحيح');
        return;
    }
    
    showChallengeModal(challenge);
};

// Make submitFlag globally accessible
window.submitFlag = function(correctFlag, button) {
    const input = document.getElementById('flagInput');
    const userFlag = input.value.trim();
    
    if (!userFlag) {
        showNotification('warning', 'يرجى إدخال الـ Flag');
        return;
    }
    
    if (userFlag === correctFlag) {
        button.innerHTML = '<i class="fas fa-check-circle"></i> صحيح!';
        button.classList.add('success');
        showNotification('success', 'مبروك! لقد حللت التحدي بنجاح! 🎉');
        
        // Save achievement
        if (typeof Database !== 'undefined') {
            Database.load();
            const currentUser = sessionStorage.getItem('currentUser');
            if (currentUser) {
                const user = JSON.parse(currentUser);
                if (!user.achievements) {
                    user.achievements = [];
                }
                if (!user.achievements.includes(correctFlag)) {
                    user.achievements.push(correctFlag);
                    Database.updateUser(user.id, { achievements: user.achievements });
                    sessionStorage.setItem('currentUser', JSON.stringify(user));
                }
            }
        }
    } else {
        button.innerHTML = '<i class="fas fa-times-circle"></i> خاطئ';
        button.classList.add('error');
        showNotification('error', 'الـ Flag غير صحيح، حاول مرة أخرى');
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i> تحقق من الـ Flag';
            button.classList.remove('error');
        }, 2000);
    }
};

function showChallengeModal(challenge) {
    // Close any existing modals
    const existingModals = document.querySelectorAll('.modal');
    existingModals.forEach(m => {
        if (m.id !== 'toolModal' && m.id !== 'certModal' && m.id !== 'blogModal') {
            m.remove();
        }
    });
    
    const modal = document.createElement('div');
    modal.className = 'modal challenge-modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content challenge-modal-content" style="max-width: 700px;">
            <div class="modal-header">
                <h3>${challenge.title}</h3>
                <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            </div>
            <div class="modal-body">
                <div class="challenge-modal-content">
                    <div class="challenge-difficulty" style="text-align: center; margin-bottom: var(--spacing-md);">
                        <span class="difficulty-badge ${getDifficultyClass(challenge.difficulty)}">
                            ${challenge.difficulty}
                        </span>
                    </div>
                    <p class="challenge-description" style="text-align: center; color: var(--text-primary); font-size: 1.1rem; margin-bottom: var(--spacing-lg);">${challenge.description}</p>
                    
                    <div class="challenge-hints">
                        <h4><i class="fas fa-lightbulb"></i> تلميحات:</h4>
                        <ul>
                            ${challenge.hints.map(hint => `<li>${hint}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="challenge-flag-input" style="margin-top: var(--spacing-lg);">
                        <label for="flagInput" style="display: flex; align-items: center; justify-content: center; gap: var(--spacing-xs); margin-bottom: var(--spacing-sm); color: var(--text-primary); font-weight: 600;">
                            <i class="fas fa-flag"></i> أدخل الـ Flag:
                        </label>
                        <input type="text" id="flagInput" placeholder="CTF{...}" style="width: 100%; padding: var(--spacing-md); background: var(--darker-bg); border: 2px solid var(--border-color); border-radius: var(--border-radius); color: var(--text-primary); font-size: 1.1rem; text-align: center; font-family: 'Courier New', monospace;">
                        <button class="submit-flag-btn" onclick="submitFlag('${challenge.flag}', this)" style="width: 100%; margin-top: var(--spacing-md); padding: var(--spacing-md); background: var(--gradient-primary); border: none; border-radius: var(--border-radius); color: var(--text-primary); font-weight: 600; cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; gap: var(--spacing-sm);">
                            <i class="fas fa-check"></i> تحقق من الـ Flag
                        </button>
                    </div>
                    
                    <div class="challenge-actions" style="display: flex; gap: var(--spacing-md); justify-content: center; margin-top: var(--spacing-lg);">
                        <button class="challenge-help-btn" onclick="showNotification('info', 'استخدم Terminal والأدوات المتاحة لحل التحدي!')">
                            <i class="fas fa-question-circle"></i> مساعدة
                        </button>
                        <button class="challenge-start-btn" onclick="scrollToSection('terminal'); this.closest('.modal').remove(); showNotification('success', 'انتقل إلى Terminal لبدء التحدي!')">
                            <i class="fas fa-play"></i> ابدأ في Terminal
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Focus on input
    setTimeout(() => {
        const input = modal.querySelector('#flagInput');
        if (input) input.focus();
    }, 100);
}

function getDifficultyClass(difficulty) {
    const map = {
        'سهل': 'sahl',
        'متوسط': 'mtwst',
        'صعب': 's3b',
        'خبير': 'khybr'
    };
    return map[difficulty] || 'mtwst';
}

// ==================== Real Courses System ====================

const realCoursesData = {
    'penetration-testing': {
        title: 'دورة اختبار الاختراق الكاملة',
        description: 'دورة شاملة من الصفر إلى الاحتراف في اختبار الاختراق',
        duration: '30+ ساعة',
        videos: 50,
        level: 'من المبتدئ إلى المتقدم',
        modules: [
            {
                title: 'الوحدة 1: مقدمة في اختبار الاختراق',
                lessons: [
                    { name: 'ما هو اختبار الاختراق؟', duration: '15 دقيقة', type: 'video' },
                    { name: 'أنواع اختبار الاختراق', duration: '20 دقيقة', type: 'video' },
                    { name: 'الإطار القانوني والأخلاقيات', duration: '18 دقيقة', type: 'video' },
                    { name: 'إعداد بيئة العمل', duration: '25 دقيقة', type: 'video' },
                    { name: 'تمرين عملي: إعداد Kali Linux', duration: '30 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 2: جمع المعلومات (Reconnaissance)',
                lessons: [
                    { name: 'أنواع جمع المعلومات', duration: '20 دقيقة', type: 'video' },
                    { name: 'الأدوات: Nmap, Shodan, theHarvester', duration: '35 دقيقة', type: 'video' },
                    { name: 'OSINT - الاستخبارات المفتوحة', duration: '30 دقيقة', type: 'video' },
                    { name: 'تمرين: جمع معلومات عن هدف', duration: '45 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 3: مسح الشبكات والأنظمة',
                lessons: [
                    { name: 'مبادئ مسح الشبكات', duration: '22 دقيقة', type: 'video' },
                    { name: 'Nmap: من الأساسيات إلى المتقدم', duration: '40 دقيقة', type: 'video' },
                    { name: 'اكتشاف الخدمات والمنافذ', duration: '28 دقيقة', type: 'video' },
                    { name: 'تحديد أنظمة التشغيل', duration: '25 دقيقة', type: 'video' },
                    { name: 'تمرين: مسح شبكة كاملة', duration: '50 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 4: كشف الثغرات',
                lessons: [
                    { name: 'أنواع الثغرات الأمنية', duration: '30 دقيقة', type: 'video' },
                    { name: 'استخدام Nessus و OpenVAS', duration: '35 دقيقة', type: 'video' },
                    { name: 'تحليل النتائج والتقارير', duration: '20 دقيقة', type: 'video' },
                    { name: 'تمرين: كشف ثغرات في نظام', duration: '60 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 5: استغلال الثغرات',
                lessons: [
                    { name: 'مقدمة في Metasploit', duration: '25 دقيقة', type: 'video' },
                    { name: 'البحث عن الثغرات', duration: '20 دقيقة', type: 'video' },
                    { name: 'استغلال الثغرات الأساسية', duration: '35 دقيقة', type: 'video' },
                    { name: 'Meterpreter Shell', duration: '30 دقيقة', type: 'video' },
                    { name: 'تمرين: استغلال ثغرة حقيقية', duration: '45 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 6: Post-Exploitation',
                lessons: [
                    { name: 'الحفاظ على الوصول', duration: '28 دقيقة', type: 'video' },
                    { name: 'جمع المزيد من المعلومات', duration: '25 دقيقة', type: 'video' },
                    { name: 'Privilege Escalation', duration: '35 دقيقة', type: 'video' },
                    { name: 'التحرك الأفقي في الشبكة', duration: '30 دقيقة', type: 'video' },
                    { name: 'تمرين: Post-Exploitation كامل', duration: '60 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 7: كتابة التقارير',
                lessons: [
                    { name: 'هيكل التقرير الاحترافي', duration: '20 دقيقة', type: 'video' },
                    { name: 'توثيق النتائج', duration: '18 دقيقة', type: 'video' },
                    { name: 'تقديم التوصيات', duration: '15 دقيقة', type: 'video' },
                    { name: 'تمرين: كتابة تقرير كامل', duration: '40 دقيقة', type: 'lab' }
                ]
            }
        ],
        instructor: 'محمد المساعيد',
        students: 15234,
        rating: 4.9
    },
    'web-security': {
        title: 'أمان تطبيقات الويب المتقدم',
        description: 'تعلم اكتشاف واستغلال ثغرات OWASP Top 10',
        duration: '25+ ساعة',
        videos: 40,
        level: 'متوسط إلى متقدم',
        modules: [
            {
                title: 'الوحدة 1: مقدمة في أمان الويب',
                lessons: [
                    { name: 'OWASP Top 10 2024', duration: '30 دقيقة', type: 'video' },
                    { name: 'أساسيات HTTP و HTTPS', duration: '25 دقيقة', type: 'video' },
                    { name: 'Burp Suite: دليل شامل', duration: '40 دقيقة', type: 'video' }
                ]
            },
            {
                title: 'الوحدة 2: SQL Injection',
                lessons: [
                    { name: 'ما هو SQL Injection؟', duration: '20 دقيقة', type: 'video' },
                    { name: 'أنواع SQL Injection', duration: '30 دقيقة', type: 'video' },
                    { name: 'استخدام SQLMap', duration: '35 دقيقة', type: 'video' },
                    { name: 'تمرين: استغلال SQL Injection', duration: '50 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 3: XSS - Cross-Site Scripting',
                lessons: [
                    { name: 'Reflected XSS', duration: '25 دقيقة', type: 'video' },
                    { name: 'Stored XSS', duration: '28 دقيقة', type: 'video' },
                    { name: 'DOM-based XSS', duration: '30 دقيقة', type: 'video' },
                    { name: 'تمرين: استغلال XSS', duration: '45 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 4: CSRF و SSRF',
                lessons: [
                    { name: 'Cross-Site Request Forgery', duration: '30 دقيقة', type: 'video' },
                    { name: 'Server-Side Request Forgery', duration: '35 دقيقة', type: 'video' },
                    { name: 'تمرين عملي', duration: '50 دقيقة', type: 'lab' }
                ]
            },
            {
                title: 'الوحدة 5: Authentication Bypass',
                lessons: [
                    { name: 'كسر جلسات المستخدمين', duration: '28 دقيقة', type: 'video' },
                    { name: 'JWT Token Manipulation', duration: '35 دقيقة', type: 'video' },
                    { name: 'تمرين: Authentication Bypass', duration: '55 دقيقة', type: 'lab' }
                ]
            }
        ],
        instructor: 'محمد المساعيد',
        students: 9876,
        rating: 4.8
    },
    'kali-advanced': {
        title: 'Kali Linux - من المبتدئ إلى الخبير',
        description: 'إتقان Kali Linux والأدوات المدمجة',
        duration: '40+ ساعة',
        videos: 60,
        level: 'مبتدئ إلى متقدم',
        modules: [
            {
                title: 'الوحدة 1: تثبيت وإعداد Kali Linux',
                lessons: [
                    { name: 'تحميل Kali Linux', duration: '15 دقيقة', type: 'video' },
                    { name: 'التثبيت على VirtualBox', duration: '30 دقيقة', type: 'video' },
                    { name: 'إعدادات أولية', duration: '25 دقيقة', type: 'video' },
                    { name: 'تحديث النظام والأدوات', duration: '20 دقيقة', type: 'video' }
                ]
            },
            {
                title: 'الوحدة 2: أدوات مسح الشبكات',
                lessons: [
                    { name: 'Nmap: دليل شامل', duration: '45 دقيقة', type: 'video' },
                    { name: 'Masscan و Zenmap', duration: '30 دقيقة', type: 'video' },
                    { name: 'Netdiscover', duration: '20 دقيقة', type: 'video' }
                ]
            },
            {
                title: 'الوحدة 3: أدوات أمان الويب',
                lessons: [
                    { name: 'Burp Suite', duration: '50 دقيقة', type: 'video' },
                    { name: 'OWASP ZAP', duration: '35 دقيقة', type: 'video' },
                    { name: 'SQLMap و Nikto', duration: '40 دقيقة', type: 'video' }
                ]
            },
            {
                title: 'الوحدة 4: أدوات كسر كلمات المرور',
                lessons: [
                    { name: 'John the Ripper', duration: '35 دقيقة', type: 'video' },
                    { name: 'Hashcat', duration: '40 دقيقة', type: 'video' },
                    { name: 'Hydra', duration: '30 دقيقة', type: 'video' }
                ]
            },
            {
                title: 'الوحدة 5: أدوات استغلال الثغرات',
                lessons: [
                    { name: 'Metasploit Framework', duration: '60 دقيقة', type: 'video' },
                    { name: 'Exploit-DB', duration: '25 دقيقة', type: 'video' },
                    { name: 'SearchSploit', duration: '20 دقيقة', type: 'video' }
                ]
            }
        ],
        instructor: 'محمد المساعيد',
        students: 23456,
        rating: 5.0
    },
    'top-tools': {
        title: 'أقوى 10 أدوات أمنية',
        description: 'دورة شاملة تغطي أقوى 10 أدوات في الأمن السيبراني',
        duration: '20+ ساعة',
        videos: 35,
        level: 'متوسط',
        modules: [
            {
                title: 'الأدوات العشرة الأساسية',
                lessons: [
                    { name: '1. Nmap - مسح الشبكات', duration: '45 دقيقة', type: 'video' },
                    { name: '2. Metasploit - استغلال الثغرات', duration: '50 دقيقة', type: 'video' },
                    { name: '3. Burp Suite - أمان الويب', duration: '55 دقيقة', type: 'video' },
                    { name: '4. Wireshark - تحليل الشبكة', duration: '40 دقيقة', type: 'video' },
                    { name: '5. SQLMap - SQL Injection', duration: '35 دقيقة', type: 'video' },
                    { name: '6. John the Ripper - كسر كلمات المرور', duration: '30 دقيقة', type: 'video' },
                    { name: '7. Aircrack-ng - أمان WiFi', duration: '38 دقيقة', type: 'video' },
                    { name: '8. OWASP ZAP - أمان الويب', duration: '32 دقيقة', type: 'video' },
                    { name: '9. Ghidra - عكس الهندسة', duration: '45 دقيقة', type: 'video' },
                    { name: '10. Volatility - تحليل الذاكرة', duration: '40 دقيقة', type: 'video' }
                ]
            }
        ],
        instructor: 'محمد المساعيد',
        students: 12345,
        rating: 4.7
    }
};

function openCourseDetails(courseId) {
    const course = realCoursesData[courseId];
    if (!course) {
        showNotification('error', 'الدورة غير موجودة');
        return;
    }
    
    const modal = document.getElementById('courseModal') || createCourseModal();
    const modalBody = modal.querySelector('.modal-body');
    
    modalBody.innerHTML = `
        <div class="course-detail-header" style="text-align: center; margin-bottom: var(--spacing-xl); padding-bottom: var(--spacing-lg); border-bottom: 2px solid var(--border-color);">
            <h2 style="color: var(--primary-color); margin-bottom: var(--spacing-sm); font-size: 2rem;">${course.title}</h2>
            <p style="color: var(--text-secondary); font-size: 1.1rem; margin-bottom: var(--spacing-md);">${course.description}</p>
            <div style="display: flex; justify-content: center; gap: var(--spacing-lg); flex-wrap: wrap; margin-top: var(--spacing-md);">
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-clock" style="color: var(--primary-color);"></i>
                    <span style="color: var(--text-secondary);">${course.duration}</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-video" style="color: var(--primary-color);"></i>
                    <span style="color: var(--text-secondary);">${course.videos} فيديو</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-chart-line" style="color: var(--primary-color);"></i>
                    <span style="color: var(--text-secondary);">${course.level}</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-users" style="color: var(--primary-color);"></i>
                    <span style="color: var(--text-secondary);">${course.students.toLocaleString()} طالب</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
                    <i class="fas fa-star" style="color: var(--warning-color);"></i>
                    <span style="color: var(--text-secondary);">${course.rating}/5</span>
                </div>
            </div>
            <div style="margin-top: var(--spacing-md);">
                <span style="display: inline-block; background: rgba(0, 212, 255, 0.1); color: var(--primary-color); padding: 8px 20px; border-radius: 20px; border: 1px solid rgba(0, 212, 255, 0.3);">
                    <i class="fas fa-user-tie"></i> المدرب: ${course.instructor}
                </span>
            </div>
        </div>
        
        <div class="course-modules-detailed" style="margin-bottom: var(--spacing-xl);">
            <h4 style="color: var(--text-primary); margin-bottom: var(--spacing-lg); font-size: 1.5rem;"><i class="fas fa-list-ul"></i> محتويات الدورة:</h4>
            <div style="display: flex; flex-direction: column; gap: var(--spacing-md);">
                ${course.modules.map((module, moduleIndex) => `
                    <div class="course-module-card" style="background: var(--card-bg); border: 1px solid var(--border-color); border-radius: var(--border-radius-lg); overflow: hidden;">
                        <div class="module-header" style="padding: var(--spacing-md); background: rgba(0, 212, 255, 0.05); border-bottom: 1px solid var(--border-color); cursor: pointer;" onclick="toggleModuleDetails(${moduleIndex})">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div style="display: flex; align-items: center; gap: var(--spacing-md);">
                                    <div style="width: 40px; height: 40px; background: var(--gradient-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--text-primary); font-weight: 600;">
                                        ${moduleIndex + 1}
                                    </div>
                                    <h5 style="color: var(--text-primary); margin: 0; font-size: 1.2rem;">${module.title}</h5>
                                </div>
                                <i class="fas fa-chevron-down module-arrow" style="color: var(--primary-color); transition: transform 0.3s ease;"></i>
                            </div>
                        </div>
                        <div class="module-lessons" style="display: none; padding: var(--spacing-md);">
                            <div style="display: flex; flex-direction: column; gap: var(--spacing-sm);">
                                ${module.lessons.map((lesson, lessonIndex) => `
                                    <div class="lesson-item" style="display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-sm); background: rgba(0, 212, 255, 0.03); border-radius: var(--border-radius); border-left: 3px solid var(--primary-color);">
                                        <div style="display: flex; align-items: center; gap: var(--spacing-md);">
                                            <div style="width: 30px; height: 30px; background: ${lesson.type === 'video' ? 'rgba(0, 212, 255, 0.2)' : 'rgba(255, 170, 0, 0.2)'}; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: ${lesson.type === 'video' ? 'var(--primary-color)' : 'var(--warning-color)'};">
                                                <i class="fas ${lesson.type === 'video' ? 'fa-play' : 'fa-flask'}"></i>
                                            </div>
                                            <div>
                                                <div style="color: var(--text-primary); font-weight: 500;">${lessonIndex + 1}. ${lesson.name}</div>
                                                <div style="color: var(--text-secondary); font-size: 0.9rem;"><i class="fas fa-clock"></i> ${lesson.duration}</div>
                                            </div>
                                        </div>
                                        <button class="btn btn-primary" style="padding: 6px 16px; font-size: 0.9rem;" onclick="startLesson('${courseId}', ${moduleIndex}, ${lessonIndex})">
                                            <i class="fas fa-play"></i> شاهد
                                        </button>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="display: flex; gap: var(--spacing-md); justify-content: center; margin-top: var(--spacing-xl);">
            <button class="btn btn-primary" onclick="enrollInRealCourse('${courseId}')" style="font-size: 1.1rem; padding: var(--spacing-md) var(--spacing-xl);">
                <i class="fas fa-user-plus"></i> سجل في الدورة الآن
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function createCourseModal() {
    const modal = document.createElement('div');
    modal.id = 'courseModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 1000px; max-height: 90vh; overflow-y: auto;">
            <div class="modal-header">
                <h3>تفاصيل الدورة</h3>
                <span class="close" onclick="closeCourseModal()">&times;</span>
            </div>
            <div class="modal-body"></div>
        </div>
    `;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeCourseModal();
    });
    
    return modal;
}

function closeCourseModal() {
    const modal = document.getElementById('courseModal');
    if (modal) modal.style.display = 'none';
}

function toggleModuleDetails(moduleIndex) {
    const modules = document.querySelectorAll('.course-module-card');
    const module = modules[moduleIndex];
    const lessons = module.querySelector('.module-lessons');
    const arrow = module.querySelector('.module-arrow');
    
    lessons.style.display = lessons.style.display === 'none' ? 'block' : 'none';
    arrow.style.transform = lessons.style.display === 'none' ? 'rotate(0deg)' : 'rotate(180deg)';
}

function startLesson(courseId, moduleIndex, lessonIndex) {
    const course = realCoursesData[courseId];
    const lesson = course.modules[moduleIndex].lessons[lessonIndex];
    
    showNotification('success', `بدأت: ${lesson.name}`);
    // يمكن إضافة انتقال إلى مشغل الفيديو هنا
}

function enrollInRealCourse(courseId) {
    const course = realCoursesData[courseId];
    showNotification('success', `تم التسجيل بنجاح في دورة "${course.title}"! 🎉`);
    closeCourseModal();
}

function purchaseCourse(type) {
    showNotification('info', 'الدورة مجانية! اضغط على "ابدأ الدورة" للوصول إلى المحتوى');
}

  