// ============================================
// APPLICATION DATA & STATE MANAGEMENT
// ============================================
const appData = {
    currentUser: null,
    isLoggedIn: false,
    darkMode: false,
    students: [],
    courses: {
        'اعدادي': [],
        'ثانوي': []
    }
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    loadSavedData();
    setupEventListeners();
    setupSmoothScrolling();
    setupMobileMenu();
    setupThemeToggle();
    setupForms();
    loadStudentsData();
    setupNavbarScrollEffect();
    setupSectionObserver();
});

// ============================================
// DATA PERSISTENCE
// ============================================
function loadSavedData() {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        appData.darkMode = true;
        document.body.classList.add('dark-mode');
    }
    
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        try {
            appData.currentUser = JSON.parse(savedUser);
            appData.isLoggedIn = true;
            updateUIForLogin();
        } catch (e) {
            console.error('Error parsing user data:', e);
        }
    }
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================
function setupEventListeners() {
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        const loginModal = document.getElementById('loginModal');
        const subscribeModal = document.getElementById('subscribeModal');
        
        if (e.target === loginModal) closeLoginModal();
        if (e.target === subscribeModal) closeSubscribeModal();
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ============================================
// MOBILE MENU
// ============================================
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navButtons = document.querySelector('.nav-buttons');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            
            if (navLinks) navLinks.classList.toggle('active');
            if (navButtons) navButtons.classList.toggle('active');
            
            const icon = this.querySelector('i');
            if (icon) {
                if (navLinks && navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                    document.body.style.overflow = 'hidden';
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                    document.body.style.overflow = 'auto';
                }
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target)) {
                if (navLinks) navLinks.classList.remove('active');
                if (navButtons) navButtons.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// ============================================
// THEME TOGGLE
// ============================================
function setupThemeToggle() {
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            appData.darkMode = !appData.darkMode;
            document.body.classList.toggle('dark-mode', appData.darkMode);
            localStorage.setItem('darkMode', appData.darkMode);
        });
    }
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function setupNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// ============================================
// SECTION OBSERVER FOR ACTIVE NAV LINKS
// ============================================
function setupSectionObserver() {
    const sections = document.querySelectorAll('section[id]');
    if (sections.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
                    
                    if (navLink) {
                        document.querySelectorAll('.nav-link').forEach(link => {
                            link.classList.remove('active');
                        });
                        navLink.classList.add('active');
                    }
                }
            });
        }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });
        
        sections.forEach(section => observer.observe(section));
    }
}

// ============================================
// FORM SETUP
// ============================================
function setupForms() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', handleSubscribe);
        
        const transferImageInput = document.getElementById('transferImage');
        if (transferImageInput) {
            transferImageInput.addEventListener('change', previewImage);
        }
    }
}

// ============================================
// MODAL CONTROLS
// ============================================
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function openSubscribeModal() {
    const modal = document.getElementById('subscribeModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeSubscribeModal() {
    const modal = document.getElementById('subscribeModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// ============================================
// LOGIN HANDLER
// ============================================
function handleLogin(e) {
    e.preventDefault();
    
    const phone = document.getElementById('loginPhone')?.value;
    const password = document.getElementById('loginPassword')?.value;
    const stage = document.getElementById('loginStage')?.value;
    
    if (!phone || !password || !stage) {
        showNotification('الرجاء تعبئة جميع الحقول', 'error');
        return;
    }
    
    const student = appData.students.find(s => 
        s.phone === phone && s.password === password && s.stage === stage
    );
    
    if (student) {
        appData.currentUser = student;
        appData.isLoggedIn = true;
        localStorage.setItem('currentUser', JSON.stringify(student));
        
        updateUIForLogin();
        closeLoginModal();
        showNotification('تم تسجيل الدخول بنجاح!', 'success');
        
        setTimeout(() => {
            window.location.href = 'courses.html';
        }, 1500);
    } else {
        showNotification('بيانات الدخول غير صحيحة. حاول مرة أخرى.', 'error');
    }
}

function updateUIForLogin() {
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn && appData.currentUser) {
        loginBtn.innerHTML = `<span>${appData.currentUser.name || 'مرحباً'}</span>`;
        loginBtn.onclick = () => showUserMenu();
    }
}

// ============================================
// SUBSCRIBE HANDLER
// ============================================
function handleSubscribe(e) {
    e.preventDefault();
    
    const subscriptionData = {
        name: document.getElementById('studentName')?.value,
        phone: document.getElementById('studentPhone')?.value,
        parentPhone: document.getElementById('parentPhone')?.value,
        governorate: document.getElementById('governorate')?.value,
        stage: document.getElementById('stage')?.value,
        grade: document.getElementById('grade')?.value,
        transferNumber: document.getElementById('transferNumber')?.value,
        transferFrom: document.getElementById('transferFrom')?.value,
        transferImage: document.getElementById('transferImage')?.files[0],
        date: new Date().toISOString()
    };
    
    if (!validateSubscription(subscriptionData)) return;
    
    sendWhatsAppMessage(subscriptionData);
    saveSubscription(subscriptionData);
    
    showNotification('تم إرسال طلب الاشتراك بنجاح! سنتواصل معك قريباً.', 'success');
    closeSubscribeModal();
    
    const form = document.getElementById('subscribeForm');
    if (form) form.reset();
    const preview = document.getElementById('filePreview');
    if (preview) preview.innerHTML = '';
}

function validateSubscription(data) {
    if (!data.name || data.name.length < 5) {
        showNotification('الرجاء إدخال الاسم الرباعي كاملاً', 'error');
        return false;
    }
    
    if (!data.phone || !/^\d{11}$/.test(data.phone)) {
        showNotification('الرجاء إدخال رقم هاتف صحيح (11 رقم)', 'error');
        return false;
    }
    
    if (!data.parentPhone || !/^\d{11}$/.test(data.parentPhone)) {
        showNotification('الرجاء إدخال رقم ولي الأمر صحيح (11 رقم)', 'error');
        return false;
    }
    
    if (!data.transferImage) {
        showNotification('الرجاء رفع صورة التحويل', 'error');
        return false;
    }
    
    return true;
}

function sendWhatsAppMessage(data) {
    const message = `🎓 طلب اشتراك جديد في منصة المحمدي التعليمية:
    
👤 الاسم: ${data.name}
📱 رقم الطالب: ${data.phone}
👨‍👦 رقم ولي الأمر: ${data.parentPhone}
📍 المحافظة: ${data.governorate}
📚 المرحلة: ${data.stage}
🏫 الصف: ${data.grade}
💰 رقم التحويل: ${data.transferNumber}
📞 التحويل من رقم: ${data.transferFrom}
📅 تاريخ الطلب: ${new Date(data.date).toLocaleDateString('ar-EG')}
    
يرجى التواصل مع الطالب لتأكيد الاشتراك.`;
    
    const phoneNumber = '201123961290';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

function saveSubscription(data) {
    const subscriptions = JSON.parse(localStorage.getItem('subscriptions') || '[]');
    subscriptions.push(data);
    localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
}

function previewImage(event) {
    const file = event.target.files[0];
    const preview = document.getElementById('filePreview');
    
    if (file && preview) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="صورة التحويل" style="max-width: 100px; border-radius: 8px;">`;
        };
        reader.readAsDataURL(file);
    } else if (preview) {
        preview.innerHTML = '';
    }
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) existingNotification.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ============================================
// LOAD STUDENTS DATA
// ============================================
function loadStudentsData() {
    if (window.studentsData && Array.isArray(window.studentsData)) {
        appData.students = window.studentsData;
    } else {
        // Demo data for testing
        appData.students = [
            { name: 'أحمد محمد', phone: '01000000000', password: '123456', stage: 'اعدادي' },
            { name: 'محمد علي', phone: '01111111111', password: '123456', stage: 'ثانوي' }
        ];
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function showUserMenu() {
    // يمكن تخصيص قائمة المستخدم هنا
    showNotification(`مرحباً ${appData.currentUser?.name || 'مستخدم'}`, 'info');
}

// ============================================
// NOTIFICATION STYLES
// ============================================
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--bg-card, white);
        color: var(--primary, #333);
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        min-width: 280px;
        max-width: 400px;
        z-index: 9999;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        border-right: 4px solid;
        font-weight: 500;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        border-right-color: #10b981;
        background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
        color: #064e3b;
    }
    
    .notification.error {
        border-right-color: #ef4444;
        background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
        color: #991b1b;
    }
    
    .notification.info {
        border-right-color: #3b82f6;
        background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
        color: #1e3a8a;
    }
    
    .dark-mode .notification.success {
        background: linear-gradient(135deg, #064e3b 0%, #065f46 100%);
        color: #d1fae5;
    }
    
    .dark-mode .notification.error {
        background: linear-gradient(135deg, #7f1d1d 0%, #991b1b 100%);
        color: #fee2e2;
    }
    
    .dark-mode .notification.info {
        background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%);
        color: #dbeafe;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex: 1;
    }
    
    .notification-content i {
        font-size: 1.25rem;
    }
    
    .notification-close {
        background: rgba(0,0,0,0.1);
        border: none;
        font-size: 1.25rem;
        cursor: pointer;
        color: inherit;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.2s ease;
    }
    
    .notification-close:hover {
        background: rgba(0,0,0,0.2);
        transform: scale(1.1);
    }
    
    /* Navbar scrolled effect */
    .navbar.scrolled {
        padding: 0.5rem 0;
        background: var(--bg-primary);
        box-shadow: var(--shadow-lg);
    }
    
    /* Ripple effect removed to prevent button growth */
    .btn {
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    
    .btn:active {
        transform: scale(0.98);
    }
    
    .btn:hover {
        transform: translateY(-2px);
    }
    
    /* Mobile menu improvements */
    @media (max-width: 768px) {
        .notification {
            top: 70px;
            right: 10px;
            left: 10px;
            max-width: none;
            min-width: auto;
        }
    }
`;

document.head.appendChild(notificationStyles);