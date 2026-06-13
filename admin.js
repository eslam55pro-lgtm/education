// إدارة لوحة تحكم المدرس

class AdminDashboard {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.currentSection = 'dashboard';
        this.chart = null;
        this.initialize();
    }
    
    initialize() {
        this.checkAuth();
        this.setupEventListeners();
        this.loadDashboardData();
    }
    
    checkAuth() {
        const token = localStorage.getItem('admin_token');
        const tokenData = TokenManager.validate(token);
        
        if (tokenData.valid) {
            this.isAuthenticated = true;
            this.showDashboard();
            this.loadAllData();
        } else {
            this.showLogin();
        }
    }
    
    showLogin() {
        document.getElementById('adminLogin').style.display = 'flex';
        document.getElementById('adminDashboard').style.display = 'none';
    }
    
    showDashboard() {
        document.getElementById('adminLogin').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'block';
    }
    
    setupEventListeners() {
        // تسجيل الدخول
        const loginForm = document.getElementById('adminLoginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
        
        // التنقل بين الأقسام
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchSection(item.getAttribute('data-section'));
            });
        });
        
        // الأقسام السريعة
        const viewAllLinks = document.querySelectorAll('.view-all');
        viewAllLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.switchSection(section);
            });
        });
        
        // إدارة الطلاب
        const studentSearch = document.getElementById('studentSearch');
        if (studentSearch) {
            studentSearch.addEventListener('input', () => this.filterStudents());
        }
        
        const studentStageFilter = document.getElementById('studentStageFilter');
        if (studentStageFilter) {
            studentStageFilter.addEventListener('change', () => this.filterStudents());
        }
        
        const studentStatusFilter = document.getElementById('studentStatusFilter');
        if (studentStatusFilter) {
            studentStatusFilter.addEventListener('change', () => this.filterStudents());
        }
        
        // إدارة الفيديوهات
        const videoSearch = document.getElementById('videoSearch');
        if (videoSearch) {
            videoSearch.addEventListener('input', () => this.filterVideos());
        }
        
        // النماذج
        this.setupForms();
        
        // التبويبات في الإعدادات
        this.setupSettingsTabs();
    }
    
    handleLogin(e) {
        e.preventDefault();
        
        const tokenInput = document.getElementById('adminToken');
        const token = tokenInput.value.trim();
        
        const validation = TokenManager.validate(token);
        
        if (validation.valid) {
            localStorage.setItem('admin_token', token);
            this.isAuthenticated = true;
            this.showDashboard();
            this.loadAllData();
            showNotification('تم تسجيل الدخول بنجاح!', 'success');
        } else {
            showNotification(validation.message, 'error');
        }
    }
    
    logoutAdmin() {
        localStorage.removeItem('admin_token');
        this.isAuthenticated = false;
        this.showLogin();
        showNotification('تم تسجيل الخروج', 'info');
    }
    
    switchSection(section) {
        // إخفاء جميع الأقسام
        document.querySelectorAll('.admin-section').forEach(sec => {
            sec.classList.remove('active');
        });
        
        // إزالة النشاط من جميع عناصر التنقل
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // إظهار القسم المطلوب
        const targetSection = document.getElementById(section + 'Section');
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // تفعيل عنصر التنقل
        const navItem = document.querySelector(`.nav-item[data-section="${section}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }
        
        this.currentSection = section;
        
        // تحميل بيانات القسم إذا لزم الأمر
        this.loadSectionData(section);
    }
    
    loadAllData() {
        this.loadDashboardData();
        this.loadStudentsData();
        this.loadVideosData();
        this.loadCoursesData();
        this.loadPdfsData();
        this.loadSubscriptionsData();
        this.loadMessagesData();
    }
    
    loadDashboardData() {
        // تحديث الإحصائيات
        this.updateStats();
        
        // تحديث الطلاب الجدد
        this.updateRecentStudents();
        
        // إنشاء الرسم البياني
        this.createStatsChart();
        
        // تحديث معلومات النظام
        this.updateSystemInfo();
    }
    
    updateStats() {
        const students = studentsData.length;
        const videos = videosData.length;
        const courses = Object.values(coursesData).flat().length;
        const revenue = students * 500; // 500 جنيهاً لكل طالب
        
        document.getElementById('totalStudents').textContent = students;
        document.getElementById('totalVideos').textContent = videos;
        document.getElementById('totalCourses').textContent = courses;
        document.getElementById('totalRevenue').textContent = revenue.toLocaleString();
    }
    
    updateRecentStudents() {
        const recentStudents = studentsData.slice(0, 5);
        const container = document.getElementById('recentStudentsList');
        
        if (container) {
            container.innerHTML = recentStudents.map(student => `
                <div class="student-item">
                    <div class="student-avatar">
                        ${student.name.charAt(0)}
                    </div>
                    <div class="student-info">
                        <h4>${student.name}</h4>
                        <p>${student.stage} - ${student.grade}</p>
                    </div>
                </div>
            `).join('');
        }
    }
    
    createStatsChart() {
        const ctx = document.getElementById('platformStatsChart');
        if (!ctx) return;
        
        if (this.chart) {
            this.chart.destroy();
        }
        
        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                datasets: [{
                    label: 'عدد الطلاب الجدد',
                    data: [12, 19, 15, 25, 22, 30],
                    backgroundColor: 'rgba(52, 152, 219, 0.8)',
                    borderColor: 'rgba(52, 152, 219, 1)',
                    borderWidth: 1
                }, {
                    label: 'الإيرادات (×1000)',
                    data: [6, 9.5, 7.5, 12.5, 11, 15],
                    backgroundColor: 'rgba(46, 204, 113, 0.8)',
                    borderColor: 'rgba(46, 204, 113, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: {
                        rtl: true,
                        labels: {
                            font: {
                                family: 'Cairo'
                            }
                        }
                    }
                }
            }
        });
    }
    
    updateSystemInfo() {
        document.getElementById('platformVersion').textContent = TokenManager.config.PLATFORM.version;
        document.getElementById('lastUpdate').textContent = TokenManager.config.PLATFORM.lastUpdate;
        
        // هذه القيم ستأتي من قاعدة البيانات في التطبيق الحقيقي
        document.getElementById('totalVisits').textContent = '1,245';
        document.getElementById('storageUsed').textContent = '245 ميجابايت / 1 جيجابايت';
    }
    
    loadStudentsData() {
        const tableBody = document.getElementById('studentsTableBody');
        if (!tableBody) return;
        
        tableBody.innerHTML = studentsData.map((student, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.phone}</td>
                <td>${student.stage}</td>
                <td>الصف ${student.grade}</td>
                <td>${student.parentPhone}</td>
                <td>${new Date(student.registrationDate).toLocaleDateString('ar-EG')}</td>
                <td>
                    <span class="status-badge ${student.subscriptionActive ? 'status-active' : 'status-inactive'}">
                        ${student.subscriptionActive ? 'نشط' : 'غير نشط'}
                    </span>
                </td>
                <td>
                    <div class="table-actions">
                        <button class="action-icon edit-btn" onclick="adminDashboard.editStudent(${student.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-icon delete-btn" onclick="adminDashboard.deleteStudent(${student.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                        <button class="action-icon view-btn" onclick="adminDashboard.viewStudent(${student.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        document.getElementById('studentsCount').textContent = studentsData.length;
    }
    
    filterStudents() {
        const search = document.getElementById('studentSearch').value.toLowerCase();
        const stageFilter = document.getElementById('studentStageFilter').value;
        const statusFilter = document.getElementById('studentStatusFilter').value;
        
        const rows = document.querySelectorAll('#studentsTableBody tr');
        
        rows.forEach(row => {
            const name = row.cells[1].textContent.toLowerCase();
            const phone = row.cells[2].textContent;
            const stage = row.cells[3].textContent;
            const status = row.cells[7].querySelector('.status-badge').textContent;
            
            const matchesSearch = name.includes(search) || phone.includes(search);
            const matchesStage = !stageFilter || stage === stageFilter;
            const matchesStatus = !statusFilter || 
                (statusFilter === 'active' && status === 'نشط') ||
                (statusFilter === 'inactive' && status === 'غير نشط');
            
            row.style.display = (matchesSearch && matchesStage && matchesStatus) ? '' : 'none';
        });
    }
    
    loadVideosData() {
        const container = document.querySelector('.videos-grid');
        if (!container) return;
        
        // تحديث قائمة الكورسات في المرشحات
        this.updateCourseFilters();
        
        container.innerHTML = videosData.map(video => {
            const course = this.getCourseById(video.courseId);
            return `
                <div class="video-admin-card">
                    <div class="video-admin-thumbnail">
                        <img src="${video.thumbnail}" alt="${video.title}">
                        <div class="video-admin-overlay">
                            <i class="fas fa-play"></i>
                        </div>
                    </div>
                    <div class="video-admin-info">
                        <h4 class="video-admin-title">${video.title}</h4>
                        <div class="video-admin-meta">
                            <span>${course ? course.title : 'غير محدد'}</span>
                            <span>${video.duration}</span>
                        </div>
                        <div class="video-admin-actions">
                            <button class="btn edit-btn" onclick="adminDashboard.editVideo(${video.id})">
                                <span>تعديل</span>
                            </button>
                            <button class="btn delete-btn" onclick="adminDashboard.deleteVideo(${video.id})">
                                <span>حذف</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    filterVideos() {
        const search = document.getElementById('videoSearch').value.toLowerCase();
        const stageFilter = document.getElementById('videoStageFilter').value;
        const courseFilter = document.getElementById('videoCourseFilter').value;
        
        const videos = document.querySelectorAll('.video-admin-card');
        
        videos.forEach(video => {
            const title = video.querySelector('.video-admin-title').textContent.toLowerCase();
            const course = video.querySelector('.video-admin-meta span:first-child').textContent;
            const videoStage = this.getVideoStage(video); // هذه دالة تحتاج إلى تنفيذ
            
            const matchesSearch = title.includes(search);
            const matchesStage = !stageFilter || videoStage === stageFilter;
            const matchesCourse = !courseFilter || course === courseFilter;
            
            video.style.display = (matchesSearch && matchesStage && matchesCourse) ? '' : 'none';
        });
    }
    
    loadCoursesData() {
        const container = document.querySelector('.courses-grid-admin');
        if (!container) return;
        
        const allCourses = [...coursesData['اعدادي'], ...coursesData['ثانوي']];
        
        container.innerHTML = allCourses.map(course => `
            <div class="course-admin-card">
                <div class="course-admin-header">
                    <div>
                        <h4 class="course-admin-title">${course.title}</h4>
                        <span class="course-admin-type">${course.type}</span>
                    </div>
                    <span class="status-badge status-active">نشط</span>
                </div>
                <div class="course-admin-body">
                    <p>${course.description}</p>
                    <div class="course-admin-stats">
                        <div class="course-admin-stat">
                            <h4>${course.videos}</h4>
                            <p>فيديو</p>
                        </div>
                        <div class="course-admin-stat">
                            <h4>${course.pdfs}</h4>
                            <p>ملف PDF</p>
                        </div>
                        <div class="course-admin-stat">
                            <h4>${course.tests}</h4>
                            <p>اختبار</p>
                        </div>
                    </div>
                    <div class="course-admin-actions">
                        <button class="btn edit-btn" onclick="adminDashboard.editCourse(${course.id})">
                            <span>تعديل</span>
                        </button>
                        <button class="btn delete-btn" onclick="adminDashboard.deleteCourse(${course.id})">
                            <span>حذف</span>
                        </button>
                        <button class="btn" onclick="adminDashboard.viewCourse(${course.id})">
                            <span>عرض</span>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    loadPdfsData() {
        const tableBody = document.getElementById('pdfsTableBody');
        if (!tableBody) return;
        
        tableBody.innerHTML = pdfsData.map((pdf, index) => {
            const course = this.getCourseById(pdf.courseId);
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td>${pdf.title}</td>
                    <td>${pdf.description}</td>
                    <td>${course ? course.title : 'غير محدد'}</td>
                    <td>${pdf.stage}</td>
                    <td>${pdf.size}</td>
                    <td>${new Date().toLocaleDateString('ar-EG')}</td>
                    <td>
                        <div class="table-actions">
                            <button class="action-icon edit-btn" onclick="adminDashboard.editPdf(${pdf.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-icon delete-btn" onclick="adminDashboard.deletePdf(${pdf.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                            <button class="action-icon view-btn" onclick="adminDashboard.viewPdf('${pdf.url}')">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    loadSubscriptionsData() {
        const container = document.querySelector('.subscriptions-list');
        if (!container) return;
        
        const subscriptions = JSON.parse(localStorage.getItem('subscriptions') || '[]');
        
        if (subscriptions.length === 0) {
            container.innerHTML = '<p class="no-content">لا توجد طلبات اشتراك جديدة.</p>';
            return;
        }
        
        container.innerHTML = subscriptions.map((sub, index) => `
            <div class="subscription-card">
                <div class="subscription-header">
                    <div>
                        <h4 class="subscription-title">طلب اشتراك جديد #${index + 1}</h4>
                        <p class="subscription-date">${new Date(sub.date).toLocaleDateString('ar-EG')}</p>
                    </div>
                    <span class="subscription-status status-pending">قيد الانتظار</span>
                </div>
                <div class="subscription-details">
                    <p><strong>الطالب:</strong> ${sub.name}</p>
                    <p><strong>رقم الهاتف:</strong> ${sub.phone}</p>
                    <p><strong>ولي الأمر:</strong> ${sub.parentPhone}</p>
                    <p><strong>المحافظة:</strong> ${sub.governorate}</p>
                    <p><strong>المرحلة:</strong> ${sub.stage} - الصف ${sub.grade}</p>
                    <p><strong>رقم التحويل:</strong> ${sub.transferNumber}</p>
                </div>
                <div class="subscription-actions">
                    <button class="btn confirm-btn" onclick="adminDashboard.confirmSubscription(${index})">
                        <span>تأكيد الاشتراك</span>
                    </button>
                    <button class="btn reject-btn" onclick="adminDashboard.rejectSubscription(${index})">
                        <span>رفض الطلب</span>
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    loadMessagesData() {
        // في التطبيق الحقيقي، هذه البيانات ستأتي من قاعدة البيانات
        const messages = [
            {
                id: 1,
                name: "أحمد محمد",
                phone: "01012345678",
                type: "استفسار أكاديمي",
                message: "أريد معرفة مواعيد دروس النحو للمرحلة الثانوية",
                date: new Date().toISOString()
            },
            {
                id: 2,
                name: "سارة خالد",
                phone: "01123456789",
                type: "استفسار فني",
                message: "لا يمكنني تسجيل الدخول إلى حسابي رغم أن كلمة المرور صحيحة",
                date: new Date(Date.now() - 86400000).toISOString() // يوم مضى
            }
        ];
        
        const container = document.querySelector('.messages-container');
        if (!container) return;
        
        if (messages.length === 0) {
            container.innerHTML = '<p class="no-content">لا توجد رسائل جديدة.</p>';
            return;
        }
        
        container.innerHTML = messages.map(msg => `
            <div class="message-card">
                <div class="message-header">
                    <div>
                        <h4 class="message-title">${msg.type}</h4>
                        <p class="message-date">${new Date(msg.date).toLocaleDateString('ar-EG')}</p>
                    </div>
                    <span class="subscription-status status-pending">جديد</span>
                </div>
                <div class="message-content">
                    <p><strong>المرسل:</strong> ${msg.name}</p>
                    <p><strong>الهاتف:</strong> ${msg.phone}</p>
                    <p><strong>الرسالة:</strong> ${msg.message}</p>
                </div>
                <div class="message-actions">
                    <button class="btn reply-btn" onclick="adminDashboard.replyToMessage(${msg.id})">
                        <span>رد</span>
                    </button>
                    <button class="btn" onclick="adminDashboard.markMessageAsRead(${msg.id})">
                        <span>تمت القراءة</span>
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    loadSectionData(section) {
        switch(section) {
            case 'students':
                this.loadStudentsData();
                break;
            case 'videos':
                this.loadVideosData();
                break;
            case 'courses':
                this.loadCoursesData();
                break;
            case 'pdfs':
                this.loadPdfsData();
                break;
            case 'subscriptions':
                this.loadSubscriptionsData();
                break;
            case 'messages':
                this.loadMessagesData();
                break;
            case 'settings':
                this.loadSettingsData();
                break;
        }
    }
    
    setupForms() {
        // إضافة طالب
        const addStudentForm = document.getElementById('addStudentForm');
        if (addStudentForm) {
            addStudentForm.addEventListener('submit', (e) => this.handleAddStudent(e));
        }
        
        // إضافة فيديو
        const addVideoForm = document.getElementById('addVideoForm');
        if (addVideoForm) {
            addVideoForm.addEventListener('submit', (e) => this.handleAddVideo(e));
        }
        
        // إضافة ملف PDF
        const addPdfForm = document.getElementById('addPdfForm');
        if (addPdfForm) {
            addPdfForm.addEventListener('submit', (e) => this.handleAddPdf(e));
        }
        
        // إضافة كورس
        const addCourseForm = document.getElementById('addCourseForm');
        if (addCourseForm) {
            addCourseForm.addEventListener('submit', (e) => this.handleAddCourse(e));
        }
        
        // إعدادات عامة
        const generalSettingsForm = document.getElementById('generalSettingsForm');
        if (generalSettingsForm) {
            generalSettingsForm.addEventListener('submit', (e) => this.handleGeneralSettings(e));
        }
        
        // إعدادات SEO
        const seoSettingsForm = document.getElementById('seoSettingsForm');
        if (seoSettingsForm) {
            seoSettingsForm.addEventListener('submit', (e) => this.handleSeoSettings(e));
        }
        
        // إعدادات الدفع
        const paymentSettingsForm = document.getElementById('paymentSettingsForm');
        if (paymentSettingsForm) {
            paymentSettingsForm.addEventListener('submit', (e) => this.handlePaymentSettings(e));
        }
        
        // معاينة الصور
        this.setupFilePreviews();
    }
    
    setupFilePreviews() {
        // معاينة صورة الفيديو
        const videoThumbnail = document.getElementById('videoThumbnail');
        if (videoThumbnail) {
            videoThumbnail.addEventListener('change', function(e) {
                const preview = document.getElementById('thumbnailPreview');
                const file = e.target.files[0];
                
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        preview.innerHTML = `<img src="${e.target.result}" alt="صورة مصغرة" style="max-width: 200px; max-height: 150px;">`;
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
        
        // معاينة صورة الكورس
        const courseThumbnail = document.getElementById('courseThumbnail');
        if (courseThumbnail) {
            courseThumbnail.addEventListener('change', function(e) {
                const preview = document.getElementById('courseThumbnailPreview');
                const file = e.target.files[0];
                
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        preview.innerHTML = `<img src="${e.target.result}" alt="صورة الكورس" style="max-width: 200px; max-height: 150px;">`;
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
        
        // معلومات ملف PDF
        const pdfFile = document.getElementById('pdfFile');
        if (pdfFile) {
            pdfFile.addEventListener('change', function(e) {
                const info = document.getElementById('pdfFileInfo');
                const file = e.target.files[0];
                
                if (file) {
                    const size = (file.size / 1024 / 1024).toFixed(2);
                    info.innerHTML = `
                        <strong>اسم الملف:</strong> ${file.name}<br>
                        <strong>الحجم:</strong> ${size} MB<br>
                        <strong>النوع:</strong> ${file.type}
                    `;
                }
            });
        }
    }
    
    setupSettingsTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');
                
                // إزالة النشاط من جميع الأزرار
                tabButtons.forEach(btn => btn.classList.remove('active'));
                
                // إضافة النشاط للزر المختار
                button.classList.add('active');
                
                // إخفاء جميع المحتويات
                document.querySelectorAll('.tab-pane').forEach(pane => {
                    pane.classList.remove('active');
                });
                
                // إظهار المحتوى المختار
                document.getElementById(tabId + 'Tab').classList.add('active');
            });
        });
    }
    
    loadSettingsData() {
        // تحميل الإعدادات المحفوظة
        const settings = JSON.parse(localStorage.getItem('platform_settings') || '{}');
        
        // تعبئة النماذج بالقيم المحفوظة
        if (settings.general) {
            document.getElementById('platformName').value = settings.general.platformName || 'منصة المحمدي التعليمية';
            document.getElementById('teacherName').value = settings.general.teacherName || 'أسامة المحمدي';
            document.getElementById('teacherPhone').value = settings.general.teacherPhone || '+201123961290';
            document.getElementById('teacherEmail').value = settings.general.teacherEmail || 'info@almohamady.com';
            document.getElementById('subscriptionPrice').value = settings.general.subscriptionPrice || 500;
        }
        
        if (settings.seo) {
            document.getElementById('metaTitle').value = settings.seo.metaTitle || 'منصة المحمدي التعليمية - تعليم اللغة العربية';
            document.getElementById('metaDescription').value = settings.seo.metaDescription || 'منصة تعليمية متخصصة في تدريس اللغة العربية للمرحلتين الإعدادية والثانوية مع الأستاذ أسامة المحمدي';
            document.getElementById('metaKeywords').value = settings.seo.metaKeywords || 'تعليم, لغة عربية, نحو, بلاغة, إعدادي, ثانوي, مصر, دروس أونلاين';
            document.getElementById('googleAnalytics').value = settings.seo.googleAnalytics || '';
        }
        
        if (settings.payment) {
            document.getElementById('bankName').value = settings.payment.bankName || 'البنك الأهلي المصري';
            document.getElementById('accountNumber').value = settings.payment.accountNumber || '123456789';
            document.getElementById('accountName').value = settings.payment.accountName || 'أسامة المحمدي';
            document.getElementById('paymentInstructions').value = settings.payment.instructions || 'قم بالتحويل على الحساب المذكور ثم أرسل صورة التحويل مع بياناتك عبر نموذج الاشتراك';
        }
    }
    
    // معالجة النماذج
    handleAddStudent(e) {
        e.preventDefault();
        
        const studentData = {
            id: studentsData.length + 1,
            name: document.getElementById('newStudentName').value,
            phone: document.getElementById('newStudentPhone').value,
            password: document.getElementById('newStudentPassword').value,
            stage: document.getElementById('newStudentStage').value,
            grade: document.getElementById('newStudentGrade').value,
            parentPhone: document.getElementById('newStudentParent').value,
            governorate: document.getElementById('newStudentGovernorate').value,
            registrationDate: new Date().toISOString(),
            subscriptionActive: true
        };
        
        // التحقق من البيانات
        if (!this.validateStudentData(studentData)) {
            return;
        }
        
        // إضافة الطالب للبيانات
        studentsData.push(studentData);
        
        // تحديث واجهة المستخدم
        this.loadStudentsData();
        this.updateStats();
        
        // إغلاق النموذج
        this.closeAddStudentModal();
        
        // إظهار رسالة النجاح
        showNotification('تم إضافة الطالب بنجاح!', 'success');
    }
    
    handleAddVideo(e) {
        e.preventDefault();
        
        const videoData = {
            id: videosData.length + 1,
            title: document.getElementById('videoTitle').value,
            description: document.getElementById('videoDescription').value,
            courseId: parseInt(document.getElementById('videoCourse').value),
            duration: document.getElementById('videoDuration').value + ':00',
            thumbnail: 'assets/videos/thumbnails/video' + (videosData.length + 1) + '.jpg',
            url: document.getElementById('videoUrl').value,
            stage: document.getElementById('videoStage').value,
            order: parseInt(document.getElementById('videoOrder').value)
        };
        
        // التحقق من البيانات
        if (!this.validateVideoData(videoData)) {
            return;
        }
        
        // إضافة الفيديو للبيانات
        videosData.push(videoData);
        
        // تحديث واجهة المستخدم
        this.loadVideosData();
        this.updateStats();
        
        // إغلاق النموذج
        this.closeAddVideoModal();
        
        // إظهار رسالة النجاح
        showNotification('تم رفع الفيديو بنجاح!', 'success');
    }
    
    handleAddPdf(e) {
        e.preventDefault();
        
        const pdfData = {
            id: pdfsData.length + 1,
            title: document.getElementById('pdfTitle').value,
            description: document.getElementById('pdfDescription').value,
            courseId: parseInt(document.getElementById('pdfCourse').value),
            size: '2.5 MB', // سيتم حساب الحجم الفعلي في التطبيق الحقيقي
            url: 'assets/pdfs/file' + (pdfsData.length + 1) + '.pdf',
            stage: document.getElementById('pdfStage').value,
            type: document.getElementById('pdfType').value
        };
        
        // التحقق من البيانات
        if (!this.validatePdfData(pdfData)) {
            return;
        }
        
        // إضافة الملف للبيانات
        pdfsData.push(pdfData);
        
        // تحديث واجهة المستخدم
        this.loadPdfsData();
        
        // إغلاق النموذج
        this.closeAddPdfModal();
        
        // إظهار رسالة النجاح
        showNotification('تم رفع الملف بنجاح!', 'success');
    }
    
    handleAddCourse(e) {
        e.preventDefault();
        
        const courseData = {
            id: Object.values(coursesData).flat().length + 1,
            title: document.getElementById('courseTitle').value,
            description: document.getElementById('courseDescription').value,
            type: document.getElementById('courseType').value,
            videos: 0, // سيتم تحديثها لاحقاً
            tests: 0,
            pdfs: 0,
            thumbnail: 'assets/images/course' + (Object.values(coursesData).flat().length + 1) + '.jpg',
            teacher: 'أسامة المحمدي',
            stage: document.getElementById('courseStage').value,
            price: parseInt(document.getElementById('coursePrice').value) || 0,
            order: parseInt(document.getElementById('courseOrder').value)
        };
        
        // التحقق من البيانات
        if (!this.validateCourseData(courseData)) {
            return;
        }
        
        // إضافة الكورس للبيانات المناسبة
        if (courseData.stage === 'اعدادي' || courseData.stage === 'كلاهما') {
            coursesData['اعدادي'].push(courseData);
        }
        if (courseData.stage === 'ثانوي' || courseData.stage === 'كلاهما') {
            coursesData['ثانوي'].push(courseData);
        }
        
        // تحديث واجهة المستخدم
        this.loadCoursesData();
        this.updateStats();
        this.updateCourseFilters();
        
        // إغلاق النموذج
        this.closeAddCourseModal();
        
        // إظهار رسالة النجاح
        showNotification('تم إضافة الكورس بنجاح!', 'success');
    }
    
    handleGeneralSettings(e) {
        e.preventDefault();
        
        const settings = {
            general: {
                platformName: document.getElementById('platformName').value,
                teacherName: document.getElementById('teacherName').value,
                teacherPhone: document.getElementById('teacherPhone').value,
                teacherEmail: document.getElementById('teacherEmail').value,
                subscriptionPrice: parseInt(document.getElementById('subscriptionPrice').value)
            }
        };
        
        // حفظ الإعدادات
        this.saveSettings(settings);
        
        showNotification('تم حفظ الإعدادات العامة بنجاح!', 'success');
    }
    
    handleSeoSettings(e) {
        e.preventDefault();
        
        const settings = {
            seo: {
                metaTitle: document.getElementById('metaTitle').value,
                metaDescription: document.getElementById('metaDescription').value,
                metaKeywords: document.getElementById('metaKeywords').value,
                googleAnalytics: document.getElementById('googleAnalytics').value
            }
        };
        
        // حفظ الإعدادات
        this.saveSettings(settings);
        
        showNotification('تم حفظ إعدادات SEO بنجاح!', 'success');
    }
    
    handlePaymentSettings(e) {
        e.preventDefault();
        
        const settings = {
            payment: {
                bankName: document.getElementById('bankName').value,
                accountNumber: document.getElementById('accountNumber').value,
                accountName: document.getElementById('accountName').value,
                instructions: document.getElementById('paymentInstructions').value
            }
        };
        
        // حفظ الإعدادات
        this.saveSettings(settings);
        
        showNotification('تم حفظ إعدادات الدفع بنجاح!', 'success');
    }
    
    saveSettings(newSettings) {
        // تحميل الإعدادات الحالية
        const currentSettings = JSON.parse(localStorage.getItem('platform_settings') || '{}');
        
        // دمج الإعدادات الجديدة مع القديمة
        const updatedSettings = { ...currentSettings, ...newSettings };
        
        // حفظ الإعدادات المحدثة
        localStorage.setItem('platform_settings', JSON.stringify(updatedSettings));
    }
    
    // التحقق من صحة البيانات
    validateStudentData(data) {
        if (!data.name || data.name.length < 5) {
            showNotification('الرجاء إدخال اسم صحيح (5 أحرف على الأقل)', 'error');
            return false;
        }
        
        if (!data.phone || data.phone.length !== 11) {
            showNotification('الرجاء إدخال رقم هاتف صحيح (11 رقم)', 'error');
            return false;
        }
        
        if (!data.password || data.password.length < 6) {
            showNotification('الرجاء إدخال كلمة مرور قوية (6 أحرف على الأقل)', 'error');
            return false;
        }
        
        return true;
    }
    
    validateVideoData(data) {
        if (!data.title || data.title.length < 3) {
            showNotification('الرجاء إدخال عنوان الفيديو', 'error');
            return false;
        }
        
        if (!data.url || !data.url.startsWith('http')) {
            showNotification('الرجاء إدخال رابط فيديو صحيح', 'error');
            return false;
        }
        
        return true;
    }
    
    validatePdfData(data) {
        if (!data.title || data.title.length < 3) {
            showNotification('الرجاء إدخال عنوان الملف', 'error');
            return false;
        }
        
        return true;
    }
    
    validateCourseData(data) {
        if (!data.title || data.title.length < 3) {
            showNotification('الرجاء إدخال عنوان الكورس', 'error');
            return false;
        }
        
        return true;
    }
    
    // فتح وإغلاق النماذج
    showAddStudentModal() {
        document.getElementById('addStudentModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    closeAddStudentModal() {
        document.getElementById('addStudentModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('addStudentForm').reset();
    }
    
    showAddVideoModal() {
        this.updateCourseSelect('videoCourse');
        document.getElementById('addVideoModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    closeAddVideoModal() {
        document.getElementById('addVideoModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('addVideoForm').reset();
        document.getElementById('thumbnailPreview').innerHTML = '';
    }
    
    showAddPdfModal() {
        this.updateCourseSelect('pdfCourse');
        document.getElementById('addPdfModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    closeAddPdfModal() {
        document.getElementById('addPdfModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('addPdfForm').reset();
        document.getElementById('pdfFileInfo').innerHTML = '';
    }
    
    showAddCourseModal() {
        document.getElementById('addCourseModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    closeAddCourseModal() {
        document.getElementById('addCourseModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('addCourseForm').reset();
        document.getElementById('courseThumbnailPreview').innerHTML = '';
    }
    
    updateCourseSelect(selectId) {
        const select = document.getElementById(selectId);
        if (!select) return;
        
        // حفظ القيمة الحالية
        const currentValue = select.value;
        
        // مسح الخيارات الحالية
        select.innerHTML = '<option value="">اختر الكورس</option>';
        
        // إضافة جميع الكورسات
        const allCourses = [...coursesData['اعدادي'], ...coursesData['ثانوي']];
        allCourses.forEach(course => {
            const option = document.createElement('option');
            option.value = course.id;
            option.textContent = course.title;
            select.appendChild(option);
        });
        
        // استعادة القيمة إذا كانت موجودة
        if (currentValue) {
            select.value = currentValue;
        }
    }
    
    updateCourseFilters() {
        // تحديث مرشح الكورسات في قسم الفيديوهات
        this.updateCourseSelect('videoCourseFilter');
    }
    
    // الدوال المساعدة
    getCourseById(id) {
        const allCourses = [...coursesData['اعدادي'], ...coursesData['ثانوي']];
        return allCourses.find(course => course.id === id);
    }
    
    getVideoStage(videoElement) {
        // هذه دالة مبسطة، في التطبيق الحقيقي ستأتي البيانات من قاعدة البيانات
        return 'اعدادي';
    }
    
    // إجراءات على البيانات
    editStudent(id) {
        const student = studentsData.find(s => s.id === id);
        if (student) {
            // في التطبيق الحقيقي، سيتم فتح نموذج التعديل
            showNotification(`تعديل بيانات الطالب: ${student.name}`, 'info');
        }
    }
    
    deleteStudent(id) {
        if (confirm('هل أنت متأكد من حذف هذا الطالب؟')) {
            const index = studentsData.findIndex(s => s.id === id);
            if (index !== -1) {
                studentsData.splice(index, 1);
                this.loadStudentsData();
                this.updateStats();
                showNotification('تم حذف الطالب بنجاح', 'success');
            }
        }
    }
    
    viewStudent(id) {
        const student = studentsData.find(s => s.id === id);
        if (student) {
            showNotification(`عرض بيانات الطالب: ${student.name}`, 'info');
        }
    }
    
    editVideo(id) {
        const video = videosData.find(v => v.id === id);
        if (video) {
            // في التطبيق الحقيقي، سيتم فتح نموذج التعديل
            showNotification(`تعديل الفيديو: ${video.title}`, 'info');
        }
    }
    
    deleteVideo(id) {
        if (confirm('هل أنت متأكد من حذف هذا الفيديو؟')) {
            const index = videosData.findIndex(v => v.id === id);
            if (index !== -1) {
                videosData.splice(index, 1);
                this.loadVideosData();
                this.updateStats();
                showNotification('تم حذف الفيديو بنجاح', 'success');
            }
        }
    }
    
    editCourse(id) {
        const course = this.getCourseById(id);
        if (course) {
            // في التطبيق الحقيقي، سيتم فتح نموذج التعديل
            showNotification(`تعديل الكورس: ${course.title}`, 'info');
        }
    }
    
    deleteCourse(id) {
        if (confirm('هل أنت متأكد من حذف هذا الكورس؟')) {
            // البحث عن الكورس في جميع المراحل
            let deleted = false;
            
            ['اعدادي', 'ثانوي'].forEach(stage => {
                const index = coursesData[stage].findIndex(c => c.id === id);
                if (index !== -1) {
                    coursesData[stage].splice(index, 1);
                    deleted = true;
                }
            });
            
            if (deleted) {
                this.loadCoursesData();
                this.updateStats();
                this.updateCourseFilters();
                showNotification('تم حذف الكورس بنجاح', 'success');
            }
        }
    }
    
    viewCourse(id) {
        const course = this.getCourseById(id);
        if (course) {
            showNotification(`عرض الكورس: ${course.title}`, 'info');
        }
    }
    
    editPdf(id) {
        const pdf = pdfsData.find(p => p.id === id);
        if (pdf) {
            // في التطبيق الحقيقي، سيتم فتح نموذج التعديل
            showNotification(`تعديل الملف: ${pdf.title}`, 'info');
        }
    }
    
    deletePdf(id) {
        if (confirm('هل أنت متأكد من حذف هذا الملف؟')) {
            const index = pdfsData.findIndex(p => p.id === id);
            if (index !== -1) {
                pdfsData.splice(index, 1);
                this.loadPdfsData();
                showNotification('تم حذف الملف بنجاح', 'success');
            }
        }
    }
    
    viewPdf(url) {
        window.open(url, '_blank');
    }
    
    confirmSubscription(index) {
        const subscriptions = JSON.parse(localStorage.getItem('subscriptions') || '[]');
        if (subscriptions[index]) {
            // في التطبيق الحقيقي، سيتم إضافة الطالب للبيانات
            subscriptions.splice(index, 1);
            localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
            this.loadSubscriptionsData();
            showNotification('تم تأكيد الاشتراك بنجاح', 'success');
        }
    }
    
    rejectSubscription(index) {
        if (confirm('هل أنت متأكد من رفض طلب الاشتراك هذا؟')) {
            const subscriptions = JSON.parse(localStorage.getItem('subscriptions') || '[]');
            if (subscriptions[index]) {
                subscriptions.splice(index, 1);
                localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
                this.loadSubscriptionsData();
                showNotification('تم رفض طلب الاشتراك', 'success');
            }
        }
    }
    
    replyToMessage(id) {
        // في التطبيق الحقيقي، سيتم فتح نموذج الرد
        showNotification('فتح نموذج الرد على الرسالة', 'info');
    }
    
    markMessageAsRead(id) {
        // في التطبيق الحقيقي، سيتم تحديث حالة الرسالة
        showNotification('تم تحديد الرسالة كمقروءة', 'success');
    }
    
    refreshData() {
        this.loadAllData();
        showNotification('تم تحديث البيانات', 'success');
    }
    
    generateTestToken() {
        const testToken = TokenManager.generateTestToken();
        document.getElementById('adminToken').value = testToken.token;
        showNotification('تم إنشاء توكن تجريبي', 'success');
    }
}

// تهيئة لوحة التحكم عند تحميل الصفحة
let adminDashboard;

document.addEventListener('DOMContentLoaded', function() {
    adminDashboard = new AdminDashboard();
    
    // جعل adminDashboard متاحاً عالمياً
    window.adminDashboard = adminDashboard;
    
    // إغلاق النماذج بالنقر خارجها
    window.addEventListener('click', function(e) {
        const modals = ['addStudentModal', 'addVideoModal', 'addPdfModal', 'addCourseModal'];
        
        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (e.target === modal) {
                switch(modalId) {
                    case 'addStudentModal':
                        adminDashboard.closeAddStudentModal();
                        break;
                    case 'addVideoModal':
                        adminDashboard.closeAddVideoModal();
                        break;
                    case 'addPdfModal':
                        adminDashboard.closeAddPdfModal();
                        break;
                    case 'addCourseModal':
                        adminDashboard.closeAddCourseModal();
                        break;
                }
            }
        });
    });
});