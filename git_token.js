// ملف إدارة التوكنات والتحكم في الوصول

// توكنات GitHub المسموح بها للوصول للوحة التحكم
const ALLOWED_TOKENS = [
    "ghp_1234567890abcdefghijklmnopqrstuvwxyzABCD", // مثال لتوكن
    "ghp_9876543210zyxwvutsrqponmlkjihgfedcbaZYXW" // مثال آخر
];

// معلومات المنصة
const PLATFORM_INFO = {
    name: "Education",
    version: "1.0.0",
    author: "Education",
    repository: "https://github.com/eslam55pro-lgtm/education",
    lastUpdate: "2023-11-15",
    supportedBrowsers: ["Chrome", "Firefox", "Safari", "Edge"]
};

// إعدادات الـ SEO
const SEO_CONFIG = {
    title: "منصة  التعليمية - تعليم اللغة العربية",
    description: "منصة تعليمية متخصصة في تدريس اللغة العربية للمرحلتين الإعدادية والثانوية   ",
    keywords: "تعليم, لغة عربية, نحو, بلاغة, إعدادي, ثانوي, مصر, دروس أونلاين",
    author: "Education",
    ogImage: "assets/images/og-image.jpg",
    twitterCard: "summary_large_image",
    canonicalUrl: "https://github.com/eslam55pro-lgtm/education"
};

// التحقق من صحة التوكن
function validateGitToken(token) {
    if (!token) {
        return {
            valid: false,
            message: "لم يتم تقديم توكن",
            code: "NO_TOKEN"
        };
    }
    
    // التحقق من صيغة التوكن
    const tokenPattern = /^ghp_[a-zA-Z0-9]{36}$/;
    if (!tokenPattern.test(token)) {
        return {
            valid: false,
            message: "صيغة التوكن غير صحيحة",
            code: "INVALID_FORMAT"
        };
    }
    
    // التحقق من وجود التوكن في القائمة المسموح بها
    const isValid = ALLOWED_TOKENS.includes(token);
    
    return {
        valid: isValid,
        message: isValid ? "التوكن صالح" : "التوكن غير مصرح به",
        code: isValid ? "VALID" : "UNAUTHORIZED",
        token: token,
        timestamp: new Date().toISOString()
    };
}

// إنشاء توكن جديد (للأغراض التنموية فقط)
function generateTestToken() {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let token = 'ghp_';
    
    for (let i = 0; i < 36; i++) {
        token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return {
        token: token,
        generatedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 يوم
        purpose: "اختبار وتطوير"
    };
}

// إعدادات SEO ديناميكية
function setupSEO() {
    // تعيين بيانات SEO في الـ head
    document.title = SEO_CONFIG.title;
    
    // إضافة meta tags ديناميكياً
    const metaTags = [
        { name: 'description', content: SEO_CONFIG.description },
        { name: 'keywords', content: SEO_CONFIG.keywords },
        { name: 'author', content: SEO_CONFIG.author },
        { property: 'og:title', content: SEO_CONFIG.title },
        { property: 'og:description', content: SEO_CONFIG.description },
        { property: 'og:image', content: SEO_CONFIG.ogImage },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: SEO_CONFIG.canonicalUrl },
        { name: 'twitter:card', content: SEO_CONFIG.twitterCard },
        { name: 'twitter:title', content: SEO_CONFIG.title },
        { name: 'twitter:description', content: SEO_CONFIG.description },
        { name: 'twitter:image', content: SEO_CONFIG.ogImage },
        { rel: 'canonical', href: SEO_CONFIG.canonicalUrl }
    ];
    
    metaTags.forEach(tag => {
        let element;
        
        if (tag.property) {
            element = document.querySelector(`meta[property="${tag.property}"]`);
            if (!element) {
                element = document.createElement('meta');
                element.setAttribute('property', tag.property);
                document.head.appendChild(element);
            }
            element.setAttribute('content', tag.content);
        } else if (tag.name) {
            element = document.querySelector(`meta[name="${tag.name}"]`);
            if (!element) {
                element = document.createElement('meta');
                element.setAttribute('name', tag.name);
                document.head.appendChild(element);
            }
            element.setAttribute('content', tag.content);
        } else if (tag.rel) {
            element = document.querySelector(`link[rel="${tag.rel}"]`);
            if (!element) {
                element = document.createElement('link');
                element.setAttribute('rel', tag.rel);
                document.head.appendChild(element);
            }
            element.setAttribute('href', tag.content);
        }
    });
}

// تسجيل أحداث المنصة
const platformLogger = {
    log: function(event, data = {}) {
        const logEntry = {
            event: event,
            data: data,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        console.log(`[Platform Log] ${event}:`, logEntry);
        
        // حفظ في localStorage للرجوع إليها
        const logs = JSON.parse(localStorage.getItem('platform_logs') || '[]');
        logs.push(logEntry);
        
        // الاحتفاظ بـ 100 سجل فقط
        if (logs.length > 100) {
            logs.shift();
        }
        
        localStorage.setItem('platform_logs', JSON.stringify(logs));
    },
    
    getLogs: function() {
        return JSON.parse(localStorage.getItem('platform_logs') || '[]');
    },
    
    clearLogs: function() {
        localStorage.removeItem('platform_logs');
    }
};

// إعداد تحليلات الأداء
function setupPerformanceTracking() {
    if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                platformLogger.log('performance', {
                    type: entry.entryType,
                    name: entry.name,
                    duration: entry.duration,
                    startTime: entry.startTime
                });
            }
        });
        
        observer.observe({ entryTypes: ['paint', 'largest-contentful-paint', 'layout-shift', 'first-input'] });
    }
}

// تهيئة إدارة التوكنات
function initTokenManagement() {
    // التحقق من التوكن في localStorage
    const savedToken = localStorage.getItem('github_token');
    
    if (savedToken) {
        const validation = validateGitToken(savedToken);
        
        if (validation.valid) {
            console.log('✅ تم التحقق من التوكن بنجاح');
            return {
                token: savedToken,
                valid: true,
                canAccessAdmin: true
            };
        } else {
            console.warn('⚠️ التوكن المحفوظ غير صالح:', validation.message);
            localStorage.removeItem('github_token');
        }
    }
    
    return {
        token: null,
        valid: false,
        canAccessAdmin: false
    };
}

// تصدير الوظائف للاستخدام في الملفات الأخرى
window.TokenManager = {
    validate: validateGitToken,
    generateTestToken: generateTestToken,
    init: initTokenManagement,
    setupSEO: setupSEO,
    logger: platformLogger,
    setupPerformanceTracking: setupPerformanceTracking,
    config: {
        SEO: SEO_CONFIG,
        PLATFORM: PLATFORM_INFO
    }
};

// تهيئة تلقائية عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    // إعداد SEO
    TokenManager.setupSEO();
    
    // بدء تتبع الأداء
    TokenManager.setupPerformanceTracking();
    
    // تسجيل حدث التحميل
    TokenManager.logger.log('page_load', {
        path: window.location.pathname,
        referrer: document.referrer
    });
});