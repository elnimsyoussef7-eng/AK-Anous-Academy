// Parent Portal Features - Child Progress & Communication Tools
// Functionality for parents to monitor, communicate, and manage billing.

// Parent-specific state management 
const ParentState = {
    children: [], // سيتم ملؤها من Firestore
    communications: []
};

// 💡 الدوال الرئيسية لجلب البيانات من Firestore 💡
async function fetchParentData() {
    if (!window.db || !window.auth || !window.collection || !window.getDocs) {
        showNotification("Database not connected. Displaying dummy data.", 'warning');
        populateParentDemoData(); // العودة إلى البيانات التجريبية إذا فشل الاتصال
        return;
    }

    try {
        // في هذه المرحلة، نفترض أن ولي الأمر مسجل الدخول (بشكل مجهول)
        // في تطبيق حقيقي، ستستخدم uid الولي الأمر لجلب بيانات أطفاله:
        // const currentUserId = window.auth.currentUser.uid; 
        
        // 1. جلب بيانات الأطفال (Users with role: 'student')
        // *ملاحظة*: في Firebase يجب استخدام استعلامات مُفلترة
        const childrenSnapshot = await window.getDocs(window.collection(window.db, 'users'));
        
        // محاكاة التصفية على جانب العميل مؤقتاً
        ParentState.children = childrenSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(user => user.role === 'student'); 
        
        // بما أن الـ UI الحالي يعتمد على اثنين من الأطفال التجريبيين، سنقوم بالتحقق:
        if (ParentState.children.length === 0) {
            populateParentDemoData();
        }

        console.log("Parent data successfully loaded from Firestore.");
        showNotification("Parent Portal ready. Data loaded from backend.", 'success');

    } catch (error) {
        console.error("Error fetching parent data:", error);
        showNotification(`Error fetching data: ${error.message}. Displaying dummy data.`, 'error');
        populateParentDemoData(); // العودة للبيانات التجريبية في حال فشل الجلب
    }
}


// Initialize parent features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeParentFeatures();
    setupSidebarToggle();
    // 💡 بدلاً من loadParentData() القديمة التي تعتمد على Local Storage 💡
    fetchParentData(); 
});

// Initialize parent-specific functionality
function initializeParentFeatures() {
    console.log('Parent Features Initialized');
}

// Sidebar toggle functionality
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

// Navigation/Modal functions
function showChildrenProgress() {
    showNotification('Opening detailed children progress dashboard...', 'info');
    // In production, this loads a dedicated view with charts.
}

function showAssignments() {
    showNotification('Loading children assignments list...', 'info');
    // In production, this loads a detailed assignment status view.
}

function showReports() {
    showNotification('Generating academic reports for children...', 'info');
    // In production, this loads report card viewer.
}

function showCommunication() {
    showNotification('Opening communication center (Teacher Messaging)...', 'info');
    // In production, this loads a messaging interface.
}

function showBilling() {
    showNotification('Loading billing and payment history...', 'info');
    // In production, this loads a billing interface.
}

// Quick Action Functions

function viewChildDetails(childId) {
    const child = ParentState.children.find(c => c.id === childId);
    if (child) {
        showNotification(`Viewing full academic profile for ${child.name}...`, 'info');
        // In production, this opens a detailed modal or navigates to the child's specific dashboard.
    }
}

function scheduleMeeting() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Schedule Teacher Meeting</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Child</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        ${ParentState.children.map(child => `<option value="${child.id}">${child.name}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                    <input type="date" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                    <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-20" placeholder="Reason for meeting..."></textarea>
                </div>
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="submitMeetingRequest(this)" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Submit Request
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function submitMeetingRequest(button) {
    // 💡 في تطبيق حقيقي: إرسال طلب اجتماع إلى Firestore collection('meetings') 💡
    if (window.db) {
        showNotification('Submitting meeting request via Firestore...', 'info');
    }
    showNotification('Meeting request submitted successfully! Awaiting teacher confirmation.', 'success');
    button.closest('.fixed').remove();
}

function viewReportCards() {
    showNotification('Generating secure PDF report cards...', 'info');
    // Simulate report card generation delay
    setTimeout(() => {
        showNotification('Report cards are ready to view!', 'success');
    }, 2000);
}

function makePayment() {
    showNotification('Redirecting to secure payment gateway...', 'info');
    // In production, this redirects to a payment service.
}

function setGoals() {
    showNotification('Opening interface to set academic goals with children...', 'info');
    // In production, this opens a goal setting form.
}

// Populate demo data (نحتفظ بها كدعم مؤقت في حال فشل الاتصال بالـ DB)
function populateParentDemoData() {
    if (ParentState.children.length > 0) return;
    
    ParentState.children = [
        // محاكاة بيانات أطفال
        { id: 'sarah', name: 'Sarah Johnson', role: 'student', grade: 10, math_grade: 89, english_grade: 94, isDummy: true },
        { id: 'michael', name: 'Michael Johnson', role: 'student', grade: 12, biology_grade: 85, chemistry_grade: 89, isDummy: true }
    ];
    showNotification('Loaded initial demo data into ParentState.', 'warning');
}


// Export functions for global access
window.showChildrenProgress = showChildrenProgress;
window.showAssignments = showAssignments;
window.showReports = showReports;
window.showCommunication = showCommunication;
window.showBilling = showBilling;
window.viewChildDetails = viewChildDetails;
window.scheduleMeeting = scheduleMeeting;
window.viewReportCards = viewReportCards;
window.makePayment = makePayment;
window.setGoals = setGoals;