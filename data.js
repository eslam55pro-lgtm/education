// بيانات الطلاب المسجلين
const studentsData = [
    {
        id: 1,
        name: "أحمد محمد علي",
        phone: "01012345678",
        password: "123456",
        stage: "اعدادي",
        grade: "1",
        parentPhone: "01123456789",
        governorate: "القاهرة",
        registrationDate: "2023-09-01",
        subscriptionActive: true
    },
    {
        id: 2,
        name: "سارة خالد محمود",
        phone: "01098765432",
        password: "123456",
        stage: "ثانوي",
        grade: "2",
        parentPhone: "01234567890",
        governorate: "الإسكندرية",
        registrationDate: "2023-08-15",
        subscriptionActive: true
    },
    {
        id: 3,
        name: "عمر أسامة حسين",
        phone: "01111223344",
        password: "123456",
        stage: "اعدادي",
        grade: "3",
        parentPhone: "01055667788",
        governorate: "الجيزة",
        registrationDate: "2023-10-10",
        subscriptionActive: true
    },
    {
        id: 4,
        name: "فاطمة وائل سعيد",
        phone: "01299887766",
        password: "123456",
        stage: "ثانوي",
        grade: "1",
        parentPhone: "01033445566",
        governorate: "المنصورة",
        registrationDate: "2023-07-20",
        subscriptionActive: true
    }
];

// بيانات الكورسات
const coursesData = {
    'اعدادي': [
        {
            id: 1,
            title: "النحو للمبتدئين",
            description: "شرح مبسط لقواعد النحو العربي للمرحلة الإعدادية",
            type: "نصوص",
            videos: 24,
            tests: 10,
            pdfs: 5,
            thumbnail: "assets/images/course1.jpg",
            teacher: "أسامة المحمدي"
        },
        {
            id: 2,
            title: "الإملاء والكتابة",
            description: "تحسين مهارات الكتابة والإملاء للطلاب",
            type: "قراءة",
            videos: 18,
            tests: 8,
            pdfs: 4,
            thumbnail: "assets/images/course2.jpg",
            teacher: "أسامة المحمدي"
        },
        {
            id: 3,
            title: "القواعد الأساسية",
            description: "أسس وقواعد اللغة العربية للمرحلة الإعدادية",
            type: "نحو",
            videos: 20,
            tests: 12,
            pdfs: 6,
            thumbnail: "assets/images/course3.jpg",
            teacher: "أسامة المحمدي"
        }
    ],
    'ثانوي': [
        {
            id: 4,
            title: "البلاغة المتقدمة",
            description: "دراسة متقدمة لعلم البلاغة والأساليب الأدبية",
            type: "نصوص",
            videos: 32,
            tests: 15,
            pdfs: 8,
            thumbnail: "assets/images/course4.jpg",
            teacher: "أسامة المحمدي"
        },
        {
            id: 5,
            title: "النحو التطبيقي",
            description: "تطبيقات عملية لقواعد النحو في النصوص الأدبية",
            type: "نحو",
            videos: 28,
            tests: 14,
            pdfs: 7,
            thumbnail: "assets/images/course5.jpg",
            teacher: "أسامة المحمدي"
        },
        {
            id: 6,
            title: "الأدب والنقد",
            description: "دراسة المدارس الأدبية ومناهج النقد العربي",
            type: "قراءة",
            videos: 30,
            tests: 16,
            pdfs: 9,
            thumbnail: "assets/images/course6.jpg",
            teacher: "أسامة المحمدي"
        }
    ]
};

// بيانات الفيديوهات
const videosData = [
    {
        id: 1,
        title: "المبتدأ والخبر",
        description: "شرح مفصل للمبتدأ والخبر مع أمثلة تطبيقية",
        courseId: 1,
        duration: "15:30",
        thumbnail: "assets/videos/thumbnails/video1.jpg",
        url: "https://example.com/video1",
        stage: "اعدادي"
    },
    {
        id: 2,
        title: "كان وأخواتها",
        description: "شرح أفعال ناسخة كان وأخواتها",
        courseId: 1,
        duration: "18:45",
        thumbnail: "assets/videos/thumbnails/video2.jpg",
        url: "https://example.com/video2",
        stage: "اعدادي"
    },
    {
        id: 3,
        title: "إن وأخواتها",
        description: "شرح الحروف الناسخة إن وأخواتها",
        courseId: 1,
        duration: "20:15",
        thumbnail: "assets/videos/thumbnails/video3.jpg",
        url: "https://example.com/video3",
        stage: "اعدادي"
    },
    {
        id: 4,
        title: "علم المعاني",
        description: "مقدمة في علم المعاني البلاغي",
        courseId: 4,
        duration: "25:20",
        thumbnail: "assets/videos/thumbnails/video4.jpg",
        url: "https://example.com/video4",
        stage: "ثانوي"
    },
    {
        id: 5,
        title: "علم البيان",
        description: "دراسة التشبيه والاستعارة والكناية",
        courseId: 4,
        duration: "22:10",
        thumbnail: "assets/videos/thumbnails/video5.jpg",
        url: "https://example.com/video5",
        stage: "ثانوي"
    }
];

// بيانات ملفات PDF
const pdfsData = [
    {
        id: 1,
        title: "امتحان النحو الشهري",
        description: "امتحان شامل على قواعد النحو للصف الأول الإعدادي",
        courseId: 1,
        size: "2.5 MB",
        url: "assets/pdfs/exam1.pdf",
        stage: "اعدادي"
    },
    {
        id: 2,
        title: "ملخص قواعد النحو",
        description: "ملخص شامل لقواعد النحو العربي للمرحلة الإعدادية",
        courseId: 1,
        size: "3.1 MB",
        url: "assets/pdfs/summary1.pdf",
        stage: "اعدادي"
    },
    {
        id: 3,
        title: "كتاب البلاغة",
        description: "كتاب شامل لدراسة علم البلاغة للمرحلة الثانوية",
        courseId: 4,
        size: "5.2 MB",
        url: "assets/pdfs/book1.pdf",
        stage: "ثانوي"
    },
    {
        id: 4,
        title: "نماذج امتحانات الثانوية",
        description: "مجموعة نماذج امتحانات سابقة للثانوية العامة",
        courseId: 4,
        size: "4.8 MB",
        url: "assets/pdfs/exams2.pdf",
        stage: "ثانوي"
    }
];

// تصدير البيانات للاستخدام في الملفات الأخرى
window.studentsData = studentsData;
window.coursesData = coursesData;
window.videosData = videosData;
window.pdfsData = pdfsData;

// دالة للتحقق من بيانات الدخول
function authenticateStudent(phone, password, stage) {
    return studentsData.find(student => 
        student.phone === phone && 
        student.password === password && 
        student.stage === stage
    );
}

// دالة للحصول على كورسات مرحلة معينة
function getCoursesByStage(stage) {
    return coursesData[stage] || [];
}

// دالة للحصول على فيديوهات كورس معين
function getVideosByCourse(courseId) {
    return videosData.filter(video => video.courseId === courseId);
}

// دالة للحصول على ملفات PDF لكورس معين
function getPdfsByCourse(courseId) {
    return pdfsData.filter(pdf => pdf.courseId === courseId);
}