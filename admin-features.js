// Admin Panel Features - Comprehensive System Management Tools
// Advanced functionality for platform administrators to manage users, content, analytics, and system settings

// Admin-specific state management - سيتم ملء هذه البيانات من Firebase لاحقًا
const AdminState = {
    users: [], // سيتم ملؤها من Firestore
    courses: [], // سيتم ملؤها من Firestore
    supportTickets: [], // سيتم ملؤها من Firestore
    systemLogs: [
        { timestamp: '2025-01-01 12:00:00', level: 'INFO', message: 'System startup initialized', source: 'System' }
    ],
    analytics: {
        dailyActiveUsers: 847,
        weeklyActiveUsers: 2341,
        monthlyActiveUsers: 5689,
        totalRevenue: 12500,
        newRegistrations: 23,
        courseCompletions: 156,
        averageSessionTime: 45.5,
        bounceRate: 23.4
    },
    systemSettings: {
        maintenanceMode: false,
        maxFileSize: '100MB',
        sessionTimeout: 30,
        backupFrequency: 'daily',
        emailNotifications: true,
        smsNotifications: false,
        twoFactorAuth: true
    }
};

// ====================================================================
// 💡 وظائف جلب البيانات من Firestore 💡
// ====================================================================

/**
 * يجلب قائمة المستخدمين من Firestore ويحدث AdminState.users.
 */
async function fetchUsers() {
    if (!window.db || !window.collection || !window.getDocs) return;

    try {
        const snapshot = await window.getDocs(window.collection(window.db, 'users'));
        AdminState.users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching users:", error);
        throw new Error("Failed to connect to Users database.");
    }
}

/**
 * يجلب قائمة المقررات من Firestore ويحدث AdminState.courses.
 */
async function fetchCourses() {
    if (!window.db || !window.collection || !window.getDocs) return;
    
    try {
        const snapshot = await window.getDocs(window.collection(window.db, 'courses'));
        AdminState.courses = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching courses:", error);
        throw new Error("Failed to connect to Courses database.");
    }
}

/**
 * يجلب قائمة التذاكر (Tickets) من Firestore ويحدث AdminState.supportTickets.
 */
async function fetchTickets() {
    if (!window.db || !window.collection || !window.getDocs) return;
    
    try {
        const snapshot = await window.getDocs(window.collection(window.db, 'supportTickets'));
        AdminState.supportTickets = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching support tickets:", error);
        throw new Error("Failed to connect to Tickets database.");
    }
}

/**
 * جلب جميع البيانات الأساسية عند التحميل
 */
async function loadAdminData() {
    try {
        await Promise.all([
            fetchUsers(),
            fetchCourses(),
            fetchTickets()
        ]);
        console.log("All essential admin data loaded.");
        // يمكننا استدعاء تحديث الواجهة هنا إذا كانت مرئية
    } catch (error) {
        showNotification(`Initial data load error: ${error.message}. Using dummy data.`, 'error');
        // في حال فشل الاتصال، نستخدم بيانات تجريبية لملء الواجهة
        populateAdminDemoData(); 
    }
}

// 💡 وظائف حفظ/حذف البيانات (تستخدم setDoc/deleteDoc المضافة في main.js) 💡

/**
 * يحفظ إعدادات النظام في Firestore.
 */
async function saveAdminSettingsToDB(settings) {
     if (!window.db || !window.doc || !window.setDoc) {
        console.log("DB not initialized for saving settings.");
        return;
    }
    // حفظ الإعدادات في مجموعة 'system' بوثيقة 'settings'
    try {
        await window.setDoc(window.doc(window.db, 'system', 'settings'), settings);
        console.log("Settings saved to Firestore.");
    } catch (error) {
        console.error("Error saving settings to DB:", error);
        throw new Error("Failed to save settings.");
    }
}

/**
 * يحذف مستخدم من Firestore.
 */
async function deleteUserFromDB(userId) {
    if (!window.db || !window.doc || !window.deleteDoc) {
        console.log("DB not initialized for deleting user.");
        return;
    }
    // حذف المستخدم من مجموعة 'users'
    try {
        await window.deleteDoc(window.doc(window.db, 'users', userId));
        console.log(`User ${userId} deleted from Firestore.`);
    } catch (error) {
        console.error("Error deleting user:", error);
        throw new Error("Failed to delete user.");
    }
}

/**
 * يحذف مقرر من Firestore.
 */
async function deleteCourseFromDB(courseId) {
    if (!window.db || !window.doc || !window.deleteDoc) {
        console.log("DB not initialized for deleting course.");
        return;
    }
    // حذف المقرر من مجموعة 'courses'
    try {
        await window.deleteDoc(window.doc(window.db, 'courses', courseId));
        console.log(`Course ${courseId} deleted from Firestore.`);
    } catch (error) {
        console.error("Error deleting course:", error);
        throw new Error("Failed to delete course.");
    }
}


// ====================================================================
// 🚀 وظائف التشغيل والواجهة (UI) 🚀
// ====================================================================

function initializeAdminFeatures() {
    console.log('Admin Features Initialized');
    setupSidebarToggle();
    setupRealTimeUpdates();
    initializeAnalyticsChart();
}

document.addEventListener('DOMContentLoaded', function() {
    initializeAdminFeatures();
});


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

// User management functions
async function showUserManagement() {
    showNotification('Loading User Management interface...', 'info');
    try {
        await fetchUsers(); // تحديث البيانات قبل عرضها
        const modal = createUserManagementModal();
        document.body.appendChild(modal);
    } catch (error) {
        showNotification(`Failed to load users: ${error.message}`, 'error');
    }
}

// ... (بقية الدوال show*, create* UI لم تتغير)

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        deleteUserFromDB(userId).then(() => {
            AdminState.users = AdminState.users.filter(u => u.id !== userId);
            showNotification('User deleted successfully', 'success');
            
            const modal = document.querySelector('.fixed.inset-0');
            if (modal && modal.textContent.includes('User Management')) {
                modal.remove();
                showUserManagement();
            }
        }).catch(error => {
            showNotification(`Failed to delete user: ${error.message}`, 'error');
        });
    }
}

async function showContentManagement() {
    showNotification('Loading Content Management interface...', 'info');
    try {
        await fetchCourses(); // تحديث البيانات قبل عرضها
        const modal = createContentManagementModal();
        document.body.appendChild(modal);
    } catch (error) {
        showNotification(`Failed to load courses: ${error.message}`, 'error');
    }
}

function deleteCourse(courseId) {
    if (confirm('Are you sure you want to delete this course?')) {
        deleteCourseFromDB(courseId).then(() => {
            AdminState.courses = AdminState.courses.filter(c => c.id !== courseId);
            showNotification('Course deleted successfully', 'success');
            
            const modal = document.querySelector('.fixed.inset-0');
            if (modal && modal.textContent.includes('Content Management')) {
                modal.remove();
                showContentManagement();
            }
        }).catch(error => {
             showNotification(`Failed to delete course: ${error.message}`, 'error');
        });
    }
}

function saveSystemSettings() {
    saveAdminSettingsToDB(AdminState.systemSettings).then(() => {
        showNotification('System settings saved successfully!', 'success');
        
        setTimeout(() => {
            const modal = document.querySelector('.fixed.inset-0');
            if (modal) modal.remove();
        }, 2000);
    }).catch(error => {
        showNotification(`Error saving settings: ${error.message}`, 'error');
    });
}

// Support tickets functions
async function showSupportTickets() {
    showNotification('Loading Support Tickets queue...', 'info');
    try {
        await fetchTickets(); // تحديث البيانات قبل عرضها
        const modal = createSupportTicketsModal();
        document.body.appendChild(modal);
    } catch (error) {
        showNotification(`Failed to load tickets: ${error.message}`, 'error');
    }
}

// Quick action functions
function maintenanceMode() {
    const currentStatus = AdminState.systemSettings.maintenanceMode;
    const action = currentStatus ? 'disable' : 'enable';
    
    if (confirm(`Are you sure you want to ${action} maintenance mode?`)) {
        AdminState.systemSettings.maintenanceMode = !currentStatus;
        saveAdminSettingsToDB(AdminState.systemSettings).then(() => {
            showNotification(`Maintenance mode ${action}d successfully!`, 'success');
        }).catch(error => {
            showNotification(`Error changing mode: ${error.message}`, 'error');
            // التراجع في حالة الفشل
            AdminState.systemSettings.maintenanceMode = currentStatus;
        });
    }
}

// Populate demo data (لتوفير بيانات احتياطية في حالة فشل الاتصال)
function populateAdminDemoData() {
    AdminState.users = [
        { id: 1, name: 'Alice Johnson', email: 'alice@email.com', role: 'student', status: 'active', lastLogin: '2 hours ago', classes: 3 },
        { id: 2, name: 'Bob Smith', email: 'bob@email.com', role: 'teacher', status: 'active', lastLogin: '1 day ago', classes: 2 },
        { id: 5, name: 'Eva Brown', email: 'eva@email.com', role: 'admin', status: 'active', lastLogin: '5 minutes ago', permissions: 'full' },
    ];
    AdminState.courses = [
        { id: 1, name: 'Mathematics Grade 10 (Demo)', subject: 'Math', teacher: 'Bob Smith', students: 45, status: 'active', created: '2024-01-01' },
        { id: 2, name: 'English Literature 11 (Demo)', subject: 'English', teacher: 'Frank Miller', students: 38, status: 'active', created: '2024-01-05' },
    ];
    AdminState.supportTickets = [
        { id: 1, title: 'Login Issue (Demo)', user: 'Alice Johnson', priority: 'high', status: 'open', created: '2024-01-15', category: 'Technical' },
        { id: 2, title: 'Payment Problem (Demo)', user: 'Carol Davis', priority: 'medium', status: 'in-progress', created: '2024-01-14', category: 'Billing' },
    ];
    showNotification('Loaded initial demo data into AdminState.', 'warning');
}

// ... (بقية الدوال مثل initializeAnalyticsCharts, createLogsModal لم تتغير)

// Export functions for global access (لم يتغير)
window.showUserManagement = showUserManagement;
window.showContentManagement = showContentManagement;
window.showAnalytics = showAnalytics;
window.showSystemSettings = showSystemSettings;
window.showSupportTickets = showSupportTickets;
window.addNewUser = addNewUser;
window.addNewContent = addNewContent;
window.backupSystem = backupSystem;
window.sendAnnouncement = sendAnnouncement;
window.viewLogs = viewLogs;
window.maintenanceMode = maintenanceMode;
window.AdminState = AdminState;