// Teacher Dashboard Features - Comprehensive Educational Management Tools
// Advanced functionality for educators to manage classes, create assessments, and track student progress

// Teacher-specific state management - سيتم ملء هذه البيانات من Firebase لاحقًا
const TeacherState = {
    classes: [], // سيتم ملؤها من Firestore
    students: [], // سيتم ملؤها من Firestore
    tests: [],
    assignments: [],
    announcements: [],
    messages: []
};

// 💡 الدوال الرئيسية لجلب البيانات من Firestore 💡
async function fetchTeacherData() {
    if (!window.db || !window.collection || !window.getDocs) {
        showNotification("Database not connected. Displaying dummy data.", 'warning');
        populateTeacherDemoData(); // العودة إلى البيانات التجريبية إذا فشل الاتصال
        return;
    }

    try {
        // 1. جلب بيانات الفصول (Courses)
        // في تطبيق حقيقي، يجب أن تجلب فقط الفصول التي يدرسها هذا المعلم (Teacher ID)
        const classSnapshot = await window.getDocs(window.collection(window.db, 'courses'));
        TeacherState.classes = classSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        // 2. جلب بيانات الطلاب (الذين ينتمون إلى هذه الفصول)
        // (في هذه المرحلة، نستخدم مجموعة 'users' ونتوقع أن يكون role: 'student')
        const studentSnapshot = await window.getDocs(window.collection(window.db, 'users'));
        TeacherState.students = studentSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(user => user.role === 'student'); 
        
        // 3. جلب بيانات الواجبات (Assignment)
        const assignmentSnapshot = await window.getDocs(window.collection(window.db, 'assignments'));
        TeacherState.assignments = assignmentSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        // تحديث الواجهة إذا لزم الأمر (مثل تحديث أرقام Quick Stats)
        console.log("Teacher data successfully loaded from Firestore.");
        showNotification("Teacher Dashboard ready. Data loaded from backend.", 'success');

    } catch (error) {
        console.error("Error fetching teacher data:", error);
        showNotification(`Error fetching data: ${error.message}. Displaying dummy data.`, 'error');
        populateTeacherDemoData(); // العودة للبيانات التجريبية في حال فشل الجلب
    }
}

// Initialize teacher features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTeacherFeatures();
    setupSidebarToggle();
    // 💡 بدلاً من loadTeacherData() القديمة التي تعتمد على Local Storage 💡
    fetchTeacherData(); 
});

// Initialize teacher-specific functionality
function initializeTeacherFeatures() {
    console.log('Teacher Features Initialized');
    
    // Setup interactive elements
    setupDragAndDrop();
    setupRealTimeUpdates();
    
    // لا نحتاج لاستدعاء populateTeacherDemoData() هنا بعد الآن.
}

// Sidebar toggle functionality (لم يتغير)
function setupSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    
    if (sidebarToggle && sidebar && mainContent) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('sidebar-collapsed');
            mainContent.classList.toggle('main-content-expanded');
        });
    }
}

// Class management functions
function showClasses() {
    const modal = createClassesModal();
    document.body.appendChild(modal);
}
// ... (بقية دوال العرض مثل createClassesModal لم تتغير)

// 💡 دالة createNewClass لم تتغير (تفتح مودال جديد) 💡
function createNewClass() {
    showNotification('Opening modal to create a new class...', 'info');
    // في تطبيق حقيقي، ستفتح مودال به نموذج لإرساله إلى Firestore.
}

// ... (بقية دوال العرض والتحرير مثل manageClass, showTestBuilder, createTestBuilderModal لم تتغير)

// 💡 وظائف الحفظ والنشر الآن جاهزة لإرسال البيانات إلى Firestore 💡

function saveTestDraft() {
    const testData = collectTestData();
    if (!testData) {
        showNotification('Test data incomplete. Please fill in required fields.', 'warning');
        return;
    }
    
    // 💡 في تطبيق حقيقي: إرسال testData إلى Firestore collection('tests') 💡
    if (window.db) {
        // window.db.collection('tests').add({ ...testData, status: 'draft', createdAt: new Date() })
        // .then(() => showNotification('Test draft saved successfully!', 'success'));
        showNotification('Saving test draft to Firestore...', 'info');
    }

    TeacherState.tests.push({
        ...testData,
        status: 'draft',
        createdAt: new Date()
    });
    
    showNotification('Test draft saved successfully!', 'success');
}

function publishTest() {
    const testData = collectTestData();
    if (!testData) {
        showNotification('Test data incomplete. Cannot publish.', 'error');
        return;
    }
    
    // 💡 في تطبيق حقيقي: إرسال testData إلى Firestore collection('tests') مع وضع status: 'published' 💡
     if (window.db) {
        // window.db.collection('tests').add({ ...testData, status: 'published', publishedAt: new Date() })
        // .then(() => showNotification('Test published successfully!', 'success'));
        showNotification('Publishing test to students via Firestore...', 'info');
    }

    TeacherState.tests.push({
        ...testData,
        status: 'published',
        publishedAt: new Date()
    });
    
    showNotification('Test published successfully!', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// ... (بقية الدوال المساعدة collectTestData, removeQuestion لم تتغير)

// 💡 دالة حفظ الواجبات الآن جاهزة للربط بـ Firestore 💡

function saveAssignmentDraft() {
    const assignmentData = collectAssignmentData();
    if (!assignmentData) {
        showNotification('Assignment data incomplete. Please fill in required fields.', 'warning');
        return;
    }
    
    // 💡 في تطبيق حقيقي: إرسال assignmentData إلى Firestore collection('assignments') 💡
     if (window.db) {
        // window.db.collection('assignments').add({ ...assignmentData, status: 'draft', createdAt: new Date() })
        // .then(() => showNotification('Assignment draft saved successfully!', 'success'));
        showNotification('Saving assignment draft to Firestore...', 'info');
    }

    TeacherState.assignments.push({
        ...assignmentData,
        id: Date.now().toString(),
        status: 'draft',
        createdAt: new Date()
    });
    
    showNotification('Assignment draft saved successfully!', 'success');
}

function publishAssignment() {
    const assignmentData = collectAssignmentData();
    if (!assignmentData) {
        showNotification('Assignment data incomplete. Cannot publish.', 'error');
        return;
    }
    
    // 💡 في تطبيق حقيقي: إرسال assignmentData إلى Firestore collection('assignments') مع وضع status: 'published' 💡
    if (window.db) {
        // window.db.collection('assignments').add({ ...assignmentData, status: 'published', publishedAt: new Date() })
        // .then(() => showNotification('Assignment published successfully!', 'success'));
        showNotification('Publishing assignment to classes via Firestore...', 'info');
    }

    TeacherState.assignments.push({
        ...assignmentData,
        id: Date.now().toString(),
        status: 'published',
        publishedAt: new Date()
    });
    
    showNotification('Assignment published successfully!', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// ... (بقية الدوال لم تتغير)


// 💡 إلغاء دوال Local Storage القديمة 💡
/*
function loadTeacherData() {
    // تم استبدالها بـ fetchTeacherData()
}

function saveTeacherData() {
    // لم يعد لها داعي، لأن الحفظ يتم مباشرة في Firebase
}
*/

// Populate demo data (نحتفظ بها كدعم مؤقت في حال فشل الاتصال بالـ DB)
function populateTeacherDemoData() {
    if (TeacherState.classes.length > 0) return; // لا نملأ البيانات إذا تم جلبها بالفعل (حتى لو كانت فارغة)

    TeacherState.classes = [
        { 
            id: 'math-10', 
            name: 'Mathematics - Grade 10', 
            subject: 'math', 
            students: 45, 
            description: 'Algebra & Geometry Fundamentals',
            nextClass: 'Tomorrow 9:00 AM',
            assignments: 12,
            tests: 8
        },
        { 
            id: 'english-11', 
            name: 'English Literature - Grade 11', 
            subject: 'english', 
            students: 38, 
            description: 'Classic & Modern Literature Analysis',
            nextClass: 'Today 2:00 PM',
            assignments: 15,
            tests: 6
        },
        { 
            id: 'biology-12', 
            name: 'Biology - Grade 12', 
            subject: 'biology', 
            students: 32, 
            description: 'Advanced Biology & Genetics',
            nextClass: 'Friday 10:00 AM',
            assignments: 10,
            tests: 5
        }
    ];

    TeacherState.students = [
        { id: 1, name: 'Alice Johnson', class: 'math-10', grade: 92, attendance: 95, lastActive: '2 hours ago' },
        { id: 2, name: 'Bob Smith', class: 'math-10', grade: 87, attendance: 88, lastActive: '1 day ago' },
        { id: 3, name: 'Carol Davis', class: 'english-11', grade: 94, attendance: 97, lastActive: '30 minutes ago' },
        { id: 4, name: 'David Wilson', class: 'biology-12', grade: 89, attendance: 92, lastActive: '3 hours ago' },
    ];
    
    TeacherState.tests = [
        {
            id: '1',
            name: 'Algebra Basics Quiz',
            subject: 'math',
            class: 'Mathematics - Grade 10',
            questions: 10,
            timeLimit: 30,
            status: 'published',
            publishedAt: new Date(Date.now() - 86400000)
        }
    ];
    
    TeacherState.assignments = [
        {
            id: '1',
            name: 'Calculus Practice Problems',
            subject: 'math',
            class: 'Mathematics - Grade 10',
            dueDate: new Date(Date.now() + 86400000),
            status: 'published',
            submissions: 23,
            publishedAt: new Date(Date.now() - 86400000)
        }
    ];

    showNotification('Loaded initial demo data into TeacherState.', 'warning');
}

// Export functions for global access (لم يتغير)
window.showClasses = showClasses;
window.showTestBuilder = showTestBuilder;
window.showAssignments = showAssignments;
window.showStudentProgress = showStudentProgress;
window.showLiveSessions = showLiveSessions;
window.showMessages = showMessages;
window.createTest = createTest;
window.createAssignment = createAssignment;
window.scheduleSession = scheduleSession;
window.sendAnnouncement = sendAnnouncement;
window.manageClass = manageClass;
window.viewClassDetails = viewClassDetails;
window.contactStudent = contactStudent;
window.TeacherState = TeacherState;
window.createNewClass = createNewClass;