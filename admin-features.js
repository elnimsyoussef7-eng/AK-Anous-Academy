// Admin Panel Features - Comprehensive System Management Tools
// Advanced functionality for platform administrators to manage users, content, analytics, and system settings

// Admin-specific state management
const AdminState = {
    users: [
        { id: 1, name: 'Alice Johnson', email: 'alice@email.com', role: 'student', status: 'active', lastLogin: '2 hours ago', classes: 3 },
        { id: 2, name: 'Bob Smith', email: 'bob@email.com', role: 'teacher', status: 'active', lastLogin: '1 day ago', classes: 2 },
        { id: 3, name: 'Carol Davis', email: 'carol@email.com', role: 'parent', status: 'active', lastLogin: '30 minutes ago', children: 2 },
        { id: 4, name: 'David Wilson', email: 'david@email.com', role: 'student', status: 'inactive', lastLogin: '1 week ago', classes: 1 },
        { id: 5, name: 'Eva Brown', email: 'eva@email.com', role: 'admin', status: 'active', lastLogin: '5 minutes ago', permissions: 'full' },
        { id: 6, name: 'Frank Miller', email: 'frank@email.com', role: 'teacher', status: 'active', lastLogin: '3 hours ago', classes: 1 }
    ],
    courses: [
        { id: 1, name: 'Mathematics Grade 10', subject: 'Math', teacher: 'Bob Smith', students: 45, status: 'active', created: '2024-01-01' },
        { id: 2, name: 'English Literature 11', subject: 'English', teacher: 'Frank Miller', students: 38, status: 'active', created: '2024-01-05' },
        { id: 3, name: 'Biology Grade 12', subject: 'Science', teacher: 'Sarah Johnson', students: 32, status: 'active', created: '2024-01-10' },
        { id: 4, name: 'Chemistry Advanced', subject: 'Science', teacher: 'Not Assigned', students: 0, status: 'draft', created: '2024-01-15' },
        { id: 5, name: 'World History', subject: 'Social Studies', teacher: 'Not Assigned', students: 0, status: 'draft', created: '2024-01-20' }
    ],
    supportTickets: [
        { id: 1, title: 'Login Issue', user: 'Alice Johnson', priority: 'high', status: 'open', created: '2024-01-15', category: 'Technical' },
        { id: 2, title: 'Payment Problem', user: 'Carol Davis', priority: 'medium', status: 'in-progress', created: '2024-01-14', category: 'Billing' },
        { id: 3, title: 'Course Access', user: 'David Wilson', priority: 'low', status: 'resolved', created: '2024-01-13', category: 'Academic' },
        { id: 4, title: 'Video Playback Error', user: 'Eva Brown', priority: 'high', status: 'open', created: '2024-01-12', category: 'Technical' },
        { id: 5, title: 'Grade Discrepancy', user: 'Frank Miller', priority: 'medium', status: 'in-progress', created: '2024-01-11', category: 'Academic' }
    ],
    systemLogs: [
        { timestamp: '2024-01-15 14:30:22', level: 'INFO', message: 'User Alice Johnson logged in successfully', source: 'Auth Service' },
        { timestamp: '2024-01-15 14:25:15', level: 'WARN', message: 'High memory usage detected on server node-2', source: 'Monitoring' },
        { timestamp: '2024-01-15 14:20:10', level: 'ERROR', message: 'Database connection timeout', source: 'Database' },
        { timestamp: '2024-01-15 14:15:05', level: 'INFO', message: 'Backup process completed successfully', source: 'Backup Service' },
        { timestamp: '2024-01-15 14:10:30', level: 'DEBUG', message: 'API request processed in 145ms', source: 'API Gateway' }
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

// Initialize admin features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminFeatures();
    setupSidebarToggle();
    loadAdminData();
});

// Initialize admin-specific functionality
function initializeAdminFeatures() {
    console.log('Admin Features Initialized');
    
    // Setup interactive elements
    setupRealTimeUpdates();
    initializeAnalyticsChart();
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

// User management functions
function showUserManagement() {
    const modal = createUserManagementModal();
    document.body.appendChild(modal);
}

function createUserManagementModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">User Management</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="mb-6">
                    <div class="flex gap-4 mb-4">
                        <input type="text" placeholder="Search users..." class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <select class="px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">All Roles</option>
                            <option value="student">Students</option>
                            <option value="teacher">Teachers</option>
                            <option value="parent">Parents</option>
                            <option value="admin">Admins</option>
                        </select>
                        <select class="px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="suspended">Suspended</option>
                        </select>
                        <button onclick="addNewUser()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                            + Add User
                        </button>
                    </div>
                </div>
                
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Login</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
                            ${AdminState.users.map(user => `
                                <tr>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w-32&h-32&fit-crop&crop-face" alt="${user.name}" class="w-8 h-8 rounded-full mr-3">
                                            <div>
                                                <div class="text-sm font-medium text-gray-900">${user.name}</div>
                                                <div class="text-sm text-gray-500">${user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="text-xs px-2 py-1 rounded ${getRoleColor(user.role)}">
                                            ${user.role}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="text-xs px-2 py-1 rounded ${getStatusColor(user.status)}">
                                            ${user.status}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${user.lastLogin}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button onclick="editUser(${user.id})" class="text-blue-600 hover:text-blue-700 mr-3">
                                            Edit
                                        </button>
                                        <button onclick="deleteUser(${user.id})" class="text-red-600 hover:text-red-700">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function getRoleColor(role) {
    const colors = {
        student: 'bg-blue-100 text-blue-800',
        teacher: 'bg-green-100 text-green-800',
        parent: 'bg-purple-100 text-purple-800',
        admin: 'bg-red-100 text-red-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
}

function getStatusColor(status) {
    const colors = {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-gray-100 text-gray-800',
        suspended: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
}

function addNewUser() {
    const modal = createUserFormModal();
    document.body.appendChild(modal);
}

function createUserFormModal(user = null) {
    const isEdit = user !== null;
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">${isEdit ? 'Edit User' : 'Add New User'}</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter full name" value="${isEdit ? user.name : ''}">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter email" value="${isEdit ? user.email : ''}">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="student" ${isEdit && user.role === 'student' ? 'selected' : ''}>Student</option>
                        <option value="teacher" ${isEdit && user.role === 'teacher' ? 'selected' : ''}>Teacher</option>
                        <option value="parent" ${isEdit && user.role === 'parent' ? 'selected' : ''}>Parent</option>
                        <option value="admin" ${isEdit && user.role === 'admin' ? 'selected' : ''}>Admin</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="active" ${isEdit && user.status === 'active' ? 'selected' : ''}>Active</option>
                        <option value="inactive" ${isEdit && user.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                        <option value="suspended" ${isEdit && user.status === 'suspended' ? 'selected' : ''}>Suspended</option>
                    </select>
                </div>
                
                ${!isEdit ? `
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Temporary Password</label>
                        <div class="flex gap-2">
                            <input type="text" class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Auto-generated" readonly>
                            <button onclick="generatePassword()" class="bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm">
                                Generate
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="${isEdit ? `saveUserEdit(${user.id})` : 'saveNewUser()'}" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    ${isEdit ? 'Save Changes' : 'Create User'}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function editUser(userId) {
    const user = AdminState.users.find(u => u.id === userId);
    if (user) {
        const modal = createUserFormModal(user);
        document.body.appendChild(modal);
    }
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        AdminState.users = AdminState.users.filter(u => u.id !== userId);
        showNotification('User deleted successfully', 'success');
        saveAdminData();
        
        // Refresh the user management modal
        const modal = document.querySelector('.fixed.inset-0');
        if (modal && modal.textContent.includes('User Management')) {
            modal.remove();
            showUserManagement();
        }
    }
}

function saveNewUser() {
    showNotification('New user created successfully!', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

function saveUserEdit(userId) {
    showNotification('User updated successfully!', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// Content management functions
function showContentManagement() {
    const modal = createContentManagementModal();
    document.body.appendChild(modal);
}

function createContentManagementModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Content Management</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="mb-6">
                    <div class="flex gap-4 mb-4">
                        <input type="text" placeholder="Search courses..." class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <select class="px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">All Subjects</option>
                            <option value="Math">Mathematics</option>
                            <option value="English">English</option>
                            <option value="Science">Science</option>
                            <option value="History">History</option>
                        </select>
                        <select class="px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">All Status</option>
                            <option value="active">Active</option>
                            <option value="draft">Draft</option>
                            <option value="archived">Archived</option>
                        </select>
                        <button onclick="addNewContent()" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                            + Add Course
                        </button>
                    </div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${AdminState.courses.map(course => `
                        <div class="border rounded-lg p-6 hover:shadow-lg transition-shadow">
                            <div class="flex justify-between items-start mb-4">
                                <h4 class="text-lg font-semibold text-gray-900">${course.name}</h4>
                                <span class="text-xs px-2 py-1 rounded ${course.status === 'active' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-800'}">
                                    ${course.status}
                                </span>
                            </div>
                            
                            <div class="space-y-2 mb-4">
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-600">Subject:</span>
                                    <span class="font-medium">${course.subject}</span>
                                </div>
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-600">Teacher:</span>
                                    <span class="font-medium">${course.teacher}</span>
                                </div>
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-600">Students:</span>
                                    <span class="font-medium">${course.students}</span>
                                </div>
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-600">Created:</span>
                                    <span class="font-medium">${new Date(course.created).toLocaleDateString()}</span>
                                </div>
                            </div>
                            
                            <div class="flex gap-2">
                                <button onclick="editCourse(${course.id})" class="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                                    Edit
                                </button>
                                <button onclick="deleteCourse(${course.id})" class="flex-1 bg-red-600 text-white py-2 px-3 rounded text-sm hover:bg-red-700 transition-colors">
                                    Delete
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function addNewContent() {
    const modal = createCourseFormModal();
    document.body.appendChild(modal);
}

function createCourseFormModal(course = null) {
    const isEdit = course !== null;
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">${isEdit ? 'Edit Course' : 'Add New Course'}</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
                    <input type="text" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter course name" value="${isEdit ? course.name : ''}">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="Math" ${isEdit && course.subject === 'Math' ? 'selected' : ''}>Mathematics</option>
                        <option value="English" ${isEdit && course.subject === 'English' ? 'selected' : ''}>English</option>
                        <option value="Science" ${isEdit && course.subject === 'Science' ? 'selected' : ''}>Science</option>
                        <option value="History" ${isEdit && course.subject === 'History' ? 'selected' : ''}>History</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Teacher</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="">Select Teacher</option>
                        ${AdminState.users.filter(u => u.role === 'teacher').map(teacher => `
                            <option value="${teacher.name}" ${isEdit && course.teacher === teacher.name ? 'selected' : ''}>${teacher.name}</option>
                        `).join('')}
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="draft" ${isEdit && course.status === 'draft' ? 'selected' : ''}>Draft</option>
                        <option value="active" ${isEdit && course.status === 'active' ? 'selected' : ''}>Active</option>
                        <option value="archived" ${isEdit && course.status === 'archived' ? 'selected' : ''}>Archived</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-20" placeholder="Enter course description...">${isEdit ? 'Course description would appear here' : ''}</textarea>
                </div>
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="${isEdit ? `saveCourseEdit(${course.id})` : 'saveNewCourse()'}" class="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors">
                    ${isEdit ? 'Save Changes' : 'Create Course'}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function editCourse(courseId) {
    const course = AdminState.courses.find(c => c.id === courseId);
    if (course) {
        const modal = createCourseFormModal(course);
        document.body.appendChild(modal);
    }
}

function deleteCourse(courseId) {
    if (confirm('Are you sure you want to delete this course?')) {
        AdminState.courses = AdminState.courses.filter(c => c.id !== courseId);
        showNotification('Course deleted successfully', 'success');
        saveAdminData();
        
        // Refresh the content management modal
        const modal = document.querySelector('.fixed.inset-0');
        if (modal && modal.textContent.includes('Content Management')) {
            modal.remove();
            showContentManagement();
        }
    }
}

function saveNewCourse() {
    showNotification('New course created successfully!', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

function saveCourseEdit(courseId) {
    showNotification('Course updated successfully!', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// Analytics functions
function showAnalytics() {
    const modal = createAnalyticsModal();
    document.body.appendChild(modal);
}

function createAnalyticsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Platform Analytics</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <!-- User Analytics -->
                    <div class="bg-gray-50 rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">User Activity</h4>
                        <div id="userActivityChart" class="h-64"></div>
                    </div>
                    
                    <!-- Revenue Analytics -->
                    <div class="bg-gray-50 rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Revenue Trends</h4>
                        <div id="revenueChart" class="h-64"></div>
                    </div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div class="border rounded-lg p-6">
                        <h5 class="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h5>
                        <div class="space-y-3">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Daily Active Users:</span>
                                <span class="font-semibold text-blue-600">${AdminState.analytics.dailyActiveUsers}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Weekly Active Users:</span>
                                <span class="font-semibold text-green-600">${AdminState.analytics.weeklyActiveUsers}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Monthly Active Users:</span>
                                <span class="font-semibold text-purple-600">${AdminState.analytics.monthlyActiveUsers}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">New Registrations:</span>
                                <span class="font-semibold text-yellow-600">${AdminState.analytics.newRegistrations}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="border rounded-lg p-6">
                        <h5 class="text-lg font-semibold text-gray-900 mb-4">Engagement</h5>
                        <div class="space-y-3">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Avg Session Time:</span>
                                <span class="font-semibold text-gray-900">${AdminState.analytics.averageSessionTime} min</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Bounce Rate:</span>
                                <span class="font-semibold text-gray-900">${AdminState.analytics.bounceRate}%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Course Completions:</span>
                                <span class="font-semibold text-green-600">${AdminState.analytics.courseCompletions}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Monthly Revenue:</span>
                                <span class="font-semibold text-blue-600">$${AdminState.analytics.totalRevenue.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="border rounded-lg p-6">
                        <h5 class="text-lg font-semibold text-gray-900 mb-4">System Performance</h5>
                        <div class="space-y-3">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Server Uptime:</span>
                                <span class="font-semibold text-green-600">99.8%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Avg Response Time:</span>
                                <span class="font-semibold text-gray-900">145ms</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Error Rate:</span>
                                <span class="font-semibold text-red-600">0.2%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Active Sessions:</span>
                                <span class="font-semibold text-blue-600">847</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="border rounded-lg p-6">
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Detailed Reports</h4>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button onclick="generateReport('user-activity')" class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
                            <svg class="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                            </svg>
                            <p class="text-sm font-medium text-gray-700">User Activity Report</p>
                        </button>
                        
                        <button onclick="generateReport('revenue')" class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-center">
                            <svg class="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                            </svg>
                            <p class="text-sm font-medium text-gray-700">Revenue Report</p>
                        </button>
                        
                        <button onclick="generateReport('performance')" class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-center">
                            <svg class="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                            </svg>
                            <p class="text-sm font-medium text-gray-700">Performance Report</p>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Initialize charts
    setTimeout(() => {
        initializeAnalyticsCharts();
    }, 100);
}

function initializeAnalyticsCharts() {
    // User Activity Chart
    const userChartDom = document.getElementById('userActivityChart');
    if (userChartDom) {
        const userChart = echarts.init(userChartDom);
        const userOption = {
            tooltip: { trigger: 'axis' },
            xAxis: {
                type: 'category',
                data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
            },
            yAxis: { type: 'value' },
            series: [{
                name: 'Active Users',
                type: 'line',
                data: [820, 932, 901, 934, 1290, 1330, 1320],
                smooth: true,
                lineStyle: { color: '#3b82f6' },
                itemStyle: { color: '#3b82f6' },
                areaStyle: { color: 'rgba(59, 130, 246, 0.1)' }
            }]
        };
        userChart.setOption(userOption);
    }
    
    // Revenue Chart
    const revenueChartDom = document.getElementById('revenueChart');
    if (revenueChartDom) {
        const revenueChart = echarts.init(revenueChartDom);
        const revenueOption = {
            tooltip: { trigger: 'axis' },
            xAxis: {
                type: 'category',
                data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
            },
            yAxis: { type: 'value' },
            series: [{
                name: 'Revenue',
                type: 'bar',
                data: [9500, 10200, 11800, 12100, 12500, 13200],
                itemStyle: { color: '#10b981' }
            }]
        };
        revenueChart.setOption(revenueOption);
    }
}

function generateReport(type) {
    const reportTypes = {
        'user-activity': 'User Activity Report',
        'revenue': 'Revenue Report',
        'performance': 'Performance Report'
    };
    
    showNotification(`Generating ${reportTypes[type]}...`, 'info');
    
    setTimeout(() => {
        showNotification(`${reportTypes[type]} generated successfully!`, 'success');
    }, 2000);
}

// System settings functions
function showSystemSettings() {
    const modal = createSystemSettingsModal();
    document.body.appendChild(modal);
}

function createSystemSettingsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-4xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">System Settings</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- General Settings -->
                    <div class="border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">General Settings</h4>
                        
                        <div class="space-y-4">
                            <div class="flex items-center justify-between">
                                <span class="text-gray-700">Maintenance Mode</span>
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" class="sr-only peer" ${AdminState.systemSettings.maintenanceMode ? 'checked' : ''}>
                                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                </label>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Max File Size</label>
                                <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                    <option value="50MB" ${AdminState.systemSettings.maxFileSize === '50MB' ? 'selected' : ''}>50MB</option>
                                    <option value="100MB" ${AdminState.systemSettings.maxFileSize === '100MB' ? 'selected' : ''}>100MB</option>
                                    <option value="200MB" ${AdminState.systemSettings.maxFileSize === '200MB' ? 'selected' : ''}>200MB</option>
                                    <option value="500MB" ${AdminState.systemSettings.maxFileSize === '500MB' ? 'selected' : ''}>500MB</option>
                                </select>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Session Timeout (minutes)</label>
                                <input type="number" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" value="${AdminState.systemSettings.sessionTimeout}" min="15" max="480">
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Backup Frequency</label>
                                <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                    <option value="hourly" ${AdminState.systemSettings.backupFrequency === 'hourly' ? 'selected' : ''}>Hourly</option>
                                    <option value="daily" ${AdminState.systemSettings.backupFrequency === 'daily' ? 'selected' : ''}>Daily</option>
                                    <option value="weekly" ${AdminState.systemSettings.backupFrequency === 'weekly' ? 'selected' : ''}>Weekly</option>
                                    <option value="monthly" ${AdminState.systemSettings.backupFrequency === 'monthly' ? 'selected' : ''}>Monthly</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Notification Settings -->
                    <div class="border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Notifications</h4>
                        
                        <div class="space-y-4">
                            <div class="flex items-center justify-between">
                                <span class="text-gray-700">Email Notifications</span>
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" class="sr-only peer" ${AdminState.systemSettings.emailNotifications ? 'checked' : ''}>
                                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                </label>
                            </div>
                            
                            <div class="flex items-center justify-between">
                                <span class="text-gray-700">SMS Notifications</span>
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" class="sr-only peer" ${AdminState.systemSettings.smsNotifications ? 'checked' : ''}>
                                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                </label>
                            </div>
                            
                            <div class="flex items-center justify-between">
                                <span class="text-gray-700">Two-Factor Authentication</span>
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" class="sr-only peer" ${AdminState.systemSettings.twoFactorAuth ? 'checked' : ''}>
                                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="mt-6 flex justify-end">
                    <button onclick="saveSystemSettings()" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Save Settings
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function saveSystemSettings() {
    showNotification('System settings saved successfully!', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// Support tickets functions
function showSupportTickets() {
    const modal = createSupportTicketsModal();
    document.body.appendChild(modal);
}

function createSupportTicketsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Support Tickets</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="mb-6">
                    <div class="flex gap-4 mb-4">
                        <input type="text" placeholder="Search tickets..." class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <select class="px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">All Priorities</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                        <select class="px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">All Status</option>
                            <option value="open">Open</option>
                            <option value="in-progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                        </select>
                        <select class="px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">All Categories</option>
                            <option value="Technical">Technical</option>
                            <option value="Billing">Billing</option>
                            <option value="Academic">Academic</option>
                            <option value="General">General</option>
                        </select>
                        <button onclick="createSupportTicket()" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                            + New Ticket
                        </button>
                    </div>
                </div>
                
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ticket</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
                            ${AdminState.supportTickets.map(ticket => `
                                <tr>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm font-medium text-gray-900">#${ticket.id}</div>
                                        <div class="text-sm text-gray-500">${ticket.title}</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        ${ticket.user}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="text-xs px-2 py-1 rounded ${getPriorityColor(ticket.priority)}">
                                            ${ticket.priority}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="text-xs px-2 py-1 rounded ${getStatusColor(ticket.status)}">
                                            ${ticket.status}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${ticket.category}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${new Date(ticket.created).toLocaleDateString()}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button onclick="viewTicket(${ticket.id})" class="text-blue-600 hover:text-blue-700 mr-3">
                                            View
                                        </button>
                                        <button onclick="updateTicketStatus(${ticket.id})" class="text-green-600 hover:text-green-700">
                                            Update
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function createSupportTicket() {
    showNotification('Opening ticket creation form...', 'info');
}

function viewTicket(ticketId) {
    showNotification(`Viewing ticket #${ticketId}`, 'info');
}

function updateTicketStatus(ticketId) {
    showNotification(`Updating status for ticket #${ticketId}`, 'info');
}

// Quick action functions
function backupSystem() {
    showNotification('Starting system backup... This may take a few minutes.', 'info');
    
    setTimeout(() => {
        showNotification('System backup completed successfully!', 'success');
    }, 3000);
}

function sendAnnouncement() {
    const modal = createAnnouncementModal();
    document.body.appendChild(modal);
}

function createAnnouncementModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Send System Announcement</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="all">All Users</option>
                        <option value="students">Students Only</option>
                        <option value="teachers">Teachers Only</option>
                        <option value="parents">Parents Only</option>
                        <option value="admins">Admins Only</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Announcement Title</label>
                    <input type="text" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter announcement title">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-32" placeholder="Enter your announcement message..."></textarea>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="normal">Normal</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Send Via</label>
                    <div class="space-y-2">
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-2" checked>
                            <span>Email</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-2">
                            <span>In-App Notification</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-2">
                            <span>SMS (if available)</span>
                        </label>
                    </div>
                </div>
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="sendSystemAnnouncement()" class="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors">
                    Send Announcement
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function sendSystemAnnouncement() {
    showNotification('Announcement sent to all selected users!', 'success');
    
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

function viewLogs() {
    const modal = createLogsModal();
    document.body.appendChild(modal);
}

function createLogsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">System Logs</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="mb-6">
                    <div class="flex gap-4 mb-4">
                        <input type="text" placeholder="Search logs..." class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <select class="px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">All Levels</option>
                            <option value="ERROR">Error</option>
                            <option value="WARN">Warning</option>
                            <option value="INFO">Info</option>
                            <option value="DEBUG">Debug</option>
                        </select>
                        <button onclick="exportLogs()" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                            Export Logs
                        </button>
                    </div>
                </div>
                
                <div class="bg-gray-900 rounded-lg p-4 font-mono text-sm">
                    ${AdminState.systemLogs.map(log => `
                        <div class="mb-2 ${getLogLevelColor(log.level)}">
                            <span class="text-gray-400">[${log.timestamp}]</span>
                            <span class="font-bold">[${log.level}]</span>
                            <span>${log.message}</span>
                            <span class="text-gray-400">- ${log.source}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function getLogLevelColor(level) {
    const colors = {
        ERROR: 'text-red-400',
        WARN: 'text-yellow-400',
        INFO: 'text-green-400',
        DEBUG: 'text-blue-400'
    };
    return colors[level] || 'text-gray-400';
}

function exportLogs() {
    showNotification('Exporting system logs...', 'info');
    
    setTimeout(() => {
        showNotification('Logs exported successfully! Check your downloads folder.', 'success');
    }, 2000);
}

function maintenanceMode() {
    const currentStatus = AdminState.systemSettings.maintenanceMode;
    const action = currentStatus ? 'disable' : 'enable';
    
    if (confirm(`Are you sure you want to ${action} maintenance mode?`)) {
        AdminState.systemSettings.maintenanceMode = !currentStatus;
        showNotification(`Maintenance mode ${action}d successfully!`, 'success');
        saveAdminData();
    }
}

// Real-time updates
function setupRealTimeUpdates() {
    // Simulate real-time system monitoring
    setInterval(() => {
        if (Math.random() > 0.95) {
            // Add new log entry
            const levels = ['INFO', 'WARN', 'ERROR', 'DEBUG'];
            const sources = ['Auth Service', 'API Gateway', 'Database', 'Monitoring', 'Backup Service'];
            const messages = [
                'User logged in successfully',
                'API request processed',
                'Database query executed',
                'System health check passed',
                'Backup process started'
            ];
            
            const newLog = {
                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                level: levels[Math.floor(Math.random() * levels.length)],
                message: messages[Math.floor(Math.random() * messages.length)],
                source: sources[Math.floor(Math.random() * sources.length)]
            };
            
            AdminState.systemLogs.unshift(newLog);
            
            // Keep only last 100 logs
            if (AdminState.systemLogs.length > 100) {
                AdminState.systemLogs = AdminState.systemLogs.slice(0, 100);
            }
            
            saveAdminData();
        }
    }, 30000);
}

// Data management functions
function loadAdminData() {
    const savedData = localStorage.getItem('akAnousAdminData');
    if (savedData) {
        const data = JSON.parse(savedData);
        Object.assign(AdminState, data);
    }
}

function saveAdminData() {
    localStorage.setItem('akAnousAdminData', JSON.stringify(AdminState));
}

// Export functions for global access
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