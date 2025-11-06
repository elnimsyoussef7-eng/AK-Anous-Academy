// Parent Portal Features - Comprehensive Parent Monitoring and Communication Tools
// Advanced functionality for parents to track children's academic progress and communicate with teachers

// Parent-specific state management
const ParentState = {
    children: [
        {
            id: 'sarah',
            name: 'Sarah Johnson',
            grade: '10th Grade',
            age: 16,
            subjects: ['Mathematics', 'English'],
            overallGrade: 92,
            attendance: 95,
            recentActivity: [
                { type: 'quiz', title: 'Algebra Quiz', score: 95, date: '2 hours ago' },
                { type: 'assignment', title: 'English Essay', status: 'submitted', date: '1 day ago' },
                { type: 'session', title: 'Literature Discussion', status: 'attended', date: '2 days ago' }
            ],
            upcomingDeadlines: [
                { title: 'Math Assignment', dueDate: '2024-01-15', priority: 'high' },
                { title: 'English Essay', dueDate: '2024-01-20', priority: 'medium' }
            ],
            teachers: [
                { name: 'Ms. Smith', subject: 'Mathematics', lastContact: '1 week ago' },
                { name: 'Mr. Johnson', subject: 'English', lastContact: '2 weeks ago' }
            ],
            achievements: [
                { name: 'Math Whiz', earned: true, date: '2024-01-05' },
                { name: 'Reading Streak', earned: true, date: '2024-01-10' },
                { name: 'Perfect Attendance', earned: false, progress: 85 }
            ]
        },
        {
            id: 'michael',
            name: 'Michael Johnson',
            grade: '12th Grade',
            age: 18,
            subjects: ['Biology', 'Chemistry'],
            overallGrade: 87,
            attendance: 90,
            recentActivity: [
                { type: 'lab', title: 'Biology Lab Report', score: 88, date: '4 hours ago' },
                { type: 'test', title: 'Chemistry Test', score: 85, date: '2 days ago' },
                { type: 'assignment', title: 'Research Paper', status: 'in-progress', date: '3 days ago' }
            ],
            upcomingDeadlines: [
                { title: 'Biology Project', dueDate: '2024-01-18', priority: 'medium' },
                { title: 'Chemistry Test', dueDate: '2024-01-25', priority: 'high' }
            ],
            teachers: [
                { name: 'Dr. Brown', subject: 'Biology', lastContact: '3 days ago' },
                { name: 'Prof. Davis', subject: 'Chemistry', lastContact: '1 week ago' }
            ],
            achievements: [
                { name: 'Biology Explorer', earned: true, date: '2024-01-08' },
                { name: 'Lab Master', earned: true, date: '2024-01-12' },
                { name: 'Science Champion', earned: false, progress: 70 }
            ]
        }
    ],
    billingInfo: {
        currentPlan: 'Premium Family',
        monthlyCost: 79,
        nextPayment: '2024-02-01',
        paymentMethod: 'Credit Card ****1234',
        status: 'Active'
    },
    messages: [
        {
            id: 1,
            from: 'Ms. Smith',
            subject: 'Sarah\'s Progress Update',
            content: 'Sarah is doing excellent in mathematics. Her recent quiz scores show significant improvement.',
            timestamp: '2 hours ago',
            read: false
        },
        {
            id: 2,
            from: 'Dr. Brown',
            subject: 'Michael\'s Lab Report',
            content: 'Michael submitted an outstanding biology lab report. His analytical skills are impressive.',
            timestamp: '1 day ago',
            read: true
        }
    ],
    meetings: [
        {
            id: 1,
            teacher: 'Ms. Smith',
            child: 'Sarah',
            subject: 'Mathematics Progress',
            date: '2024-01-20',
            time: '2:00 PM',
            status: 'scheduled'
        }
    ],
    goals: [
        {
            id: 1,
            child: 'Sarah',
            title: 'Improve Math Grade to 95%',
            targetGrade: 95,
            currentGrade: 89,
            deadline: '2024-02-01',
            status: 'in-progress'
        },
        {
            id: 2,
            child: 'Michael',
            title: 'Complete All Biology Assignments',
            progress: 85,
            deadline: '2024-01-31',
            status: 'in-progress'
        }
    ]
};

// Initialize parent features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeParentFeatures();
    setupSidebarToggle();
    loadParentData();
});

// Initialize parent-specific functionality
function initializeParentFeatures() {
    console.log('Parent Features Initialized');
    
    // Setup interactive elements
    setupProgressAnimations();
    setupRealTimeUpdates();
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

// Children's progress functions
function showChildrenProgress() {
    const modal = createChildrenProgressModal();
    document.body.appendChild(modal);
}

function createChildrenProgressModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Children's Progress</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                ${ParentState.children.map(child => `
                    <div class="mb-8 border rounded-lg p-6">
                        <div class="flex items-center mb-6">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face" alt="${child.name}" class="w-16 h-16 rounded-full mr-4">
                            <div>
                                <h4 class="text-xl font-bold text-gray-900">${child.name}</h4>
                                <p class="text-gray-600">${child.grade} • Age ${child.age}</p>
                                <p class="text-sm text-gray-500">Subjects: ${child.subjects.join(', ')}</p>
                            </div>
                            <div class="ml-auto text-right">
                                <div class="text-2xl font-bold text-blue-600">${child.overallGrade}%</div>
                                <div class="text-sm text-gray-500">Overall Grade</div>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <!-- Progress Overview -->
                            <div>
                                <h5 class="text-lg font-semibold text-gray-900 mb-4">Academic Progress</h5>
                                <div class="space-y-4">
                                    <div class="flex items-center justify-between">
                                        <span class="text-gray-600">Overall Grade</span>
                                        <div class="flex items-center">
                                            <div class="w-24 h-2 bg-gray-200 rounded-full mr-2">
                                                <div class="bg-blue-600 h-2 rounded-full" style="width: ${child.overallGrade}%"></div>
                                            </div>
                                            <span class="text-sm font-medium">${child.overallGrade}%</span>
                                        </div>
                                    </div>
                                    
                                    <div class="flex items-center justify-between">
                                        <span class="text-gray-600">Attendance</span>
                                        <div class="flex items-center">
                                            <div class="w-24 h-2 bg-gray-200 rounded-full mr-2">
                                                <div class="bg-green-600 h-2 rounded-full" style="width: ${child.attendance}%"></div>
                                            </div>
                                            <span class="text-sm font-medium">${child.attendance}%</span>
                                        </div>
                                    </div>
                                    
                                    <div class="flex items-center justify-between">
                                        <span class="text-gray-600">Assignment Completion</span>
                                        <div class="flex items-center">
                                            <div class="w-24 h-2 bg-gray-200 rounded-full mr-2">
                                                <div class="bg-purple-600 h-2 rounded-full" style="width: 88%"></div>
                                            </div>
                                            <span class="text-sm font-medium">88%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Recent Activity -->
                            <div>
                                <h5 class="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h5>
                                <div class="space-y-3">
                                    ${child.recentActivity.slice(0, 3).map(activity => `
                                        <div class="flex items-start space-x-3">
                                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${getActivityIcon(activity.type)}"/>
                                                </svg>
                                            </div>
                                            <div class="flex-1">
                                                <p class="text-sm font-medium text-gray-900">${activity.title}</p>
                                                <p class="text-xs text-gray-500">${activity.date}</p>
                                                ${activity.score ? `<p class="text-xs text-green-600">Score: ${activity.score}%</p>` : ''}
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-6 flex gap-4">
                            <button onclick="viewDetailedProgress('${child.id}')" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                Detailed Progress
                            </button>
                            <button onclick="scheduleTeacherMeeting('${child.id}')" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                                Schedule Meeting
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function getActivityIcon(type) {
    const icons = {
        quiz: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        assignment: 'M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
        session: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
        lab: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
    };
    return icons[type] || icons.assignment;
}

function viewDetailedProgress(childId) {
    const child = ParentState.children.find(c => c.id === childId);
    if (!child) return;
    
    const modal = createDetailedProgressModal(child);
    document.body.appendChild(modal);
}

function createDetailedProgressModal(child) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-4xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">${child.name} - Detailed Progress</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Performance Chart -->
                    <div class="bg-gray-50 rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Grade Trends</h4>
                        <div id="gradeChart" class="h-64"></div>
                    </div>
                    
                    <!-- Achievements -->
                    <div class="bg-white border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Achievements</h4>
                        <div class="space-y-3">
                            ${child.achievements.map(achievement => `
                                <div class="flex items-center p-3 ${achievement.earned ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'} rounded-lg">
                                    <div class="flex-1">
                                        <h5 class="font-semibold text-gray-900">${achievement.name}</h5>
                                        ${achievement.earned ? 
                                            `<p class="text-xs text-green-600">Earned on ${new Date(achievement.date).toLocaleDateString()}</p>` :
                                            `<div class="mt-2">
                                                <div class="w-full bg-gray-200 rounded-full h-2">
                                                    <div class="bg-blue-600 h-2 rounded-full" style="width: ${achievement.progress}%"></div>
                                                </div>
                                                <p class="text-xs text-gray-600 mt-1">${achievement.progress}% complete</p>
                                            </div>`
                                        }
                                    </div>
                                    ${achievement.earned ? 
                                        '<svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' :
                                        '<svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
                                    }
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Teacher Communications -->
                    <div class="bg-white border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Teachers</h4>
                        <div class="space-y-3">
                            ${child.teachers.map(teacher => `
                                <div class="flex items-center justify-between p-3 border rounded-lg">
                                    <div>
                                        <h5 class="font-semibold text-gray-900">${teacher.name}</h5>
                                        <p class="text-sm text-gray-600">${teacher.subject}</p>
                                        <p class="text-xs text-gray-500">Last contact: ${teacher.lastContact}</p>
                                    </div>
                                    <button onclick="contactTeacher('${teacher.name}', '${child.id}')" class="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors">
                                        Contact
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Upcoming Deadlines -->
                    <div class="bg-white border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h4>
                        <div class="space-y-3">
                            ${child.upcomingDeadlines.map(deadline => `
                                <div class="flex items-center justify-between p-3 bg-${getPriorityColor(deadline.priority)}-50 border border-${getPriorityColor(deadline.priority)}-200 rounded-lg">
                                    <div>
                                        <h5 class="font-semibold text-gray-900">${deadline.title}</h5>
                                        <p class="text-xs text-gray-500">Due: ${new Date(deadline.dueDate).toLocaleDateString()}</p>
                                    </div>
                                    <span class="text-xs px-2 py-1 rounded bg-${getPriorityColor(deadline.priority)}-200 text-${getPriorityColor(deadline.priority)}-800">
                                        ${deadline.priority}
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Initialize chart
    setTimeout(() => {
        initializeGradeChart();
    }, 100);
}

function getPriorityColor(priority) {
    switch(priority) {
        case 'high': return 'red';
        case 'medium': return 'yellow';
        case 'low': return 'green';
        default: return 'gray';
    }
}

function initializeGradeChart() {
    const chartDom = document.getElementById('gradeChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: {
            trigger: 'axis'
        },
        xAxis: {
            type: 'category',
            data: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan']
        },
        yAxis: {
            type: 'value',
            min: 70,
            max: 100
        },
        series: [{
            name: 'Grade',
            type: 'line',
            data: [85, 87, 89, 91, 92],
            smooth: true,
            lineStyle: {
                color: '#3b82f6'
            },
            itemStyle: {
                color: '#3b82f6'
            },
            areaStyle: {
                color: 'rgba(59, 130, 246, 0.1)'
            }
        }]
    };
    
    myChart.setOption(option);
}

function scheduleTeacherMeeting(childId) {
    const child = ParentState.children.find(c => c.id === childId);
    if (!child) return;
    
    const modal = createMeetingSchedulerModal(child);
    document.body.appendChild(modal);
}

function createMeetingSchedulerModal(child) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Schedule Meeting - ${child.name}</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Select Teacher</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="">Choose Teacher</option>
                        ${child.teachers.map(teacher => `
                            <option value="${teacher.name}">${teacher.name} - ${teacher.subject}</option>
                        `).join('')}
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Meeting Purpose</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="">Select Purpose</option>
                        <option value="progress">Academic Progress Review</option>
                        <option value="concerns">Address Concerns</option>
                        <option value="planning">Future Planning</option>
                        <option value="behavior">Behavior Discussion</option>
                    </select>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                        <input type="date" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                        <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            <option value="">Select Time</option>
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                            <option value="16:00">4:00 PM</option>
                        </select>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                    <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-20" placeholder="Any specific topics you'd like to discuss..."></textarea>
                </div>
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="confirmMeeting('${child.id}')" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Schedule Meeting
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function confirmMeeting(childId) {
    showNotification('Meeting scheduled successfully! You will receive a confirmation email.', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

function contactTeacher(teacherName, childId) {
    const child = ParentState.children.find(c => c.id === childId);
    if (!child) return;
    
    showNotification(`Opening message thread with ${teacherName}`, 'info');
    
    setTimeout(() => {
        showMessages();
    }, 1000);
}

// Assignment functions
function showAssignments() {
    const modal = createAssignmentsModal();
    document.body.appendChild(modal);
}

function createAssignmentsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Assignments Overview</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                ${ParentState.children.map(child => `
                    <div class="mb-8 border rounded-lg p-6">
                        <div class="flex items-center mb-6">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w-64&h-64&fit-crop&crop-face" alt="${child.name}" class="w-16 h-16 rounded-full mr-4">
                            <div>
                                <h4 class="text-xl font-bold text-gray-900">${child.name}</h4>
                                <p class="text-gray-600">${child.grade}</p>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h5 class="text-lg font-semibold text-gray-900 mb-4">Current Assignments</h5>
                                <div class="space-y-3">
                                    ${child.upcomingDeadlines.map(deadline => `
                                        <div class="flex items-center justify-between p-3 bg-${getPriorityColor(deadline.priority)}-50 border border-${getPriorityColor(deadline.priority)}-200 rounded-lg">
                                            <div>
                                                <h6 class="font-semibold text-gray-900">${deadline.title}</h6>
                                                <p class="text-xs text-gray-500">Due: ${new Date(deadline.dueDate).toLocaleDateString()}</p>
                                            </div>
                                            <span class="text-xs px-2 py-1 rounded bg-${getPriorityColor(deadline.priority)}-200 text-${getPriorityColor(deadline.priority)}-800">
                                                ${deadline.priority}
                                            </span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <div>
                                <h5 class="text-lg font-semibold text-gray-900 mb-4">Recent Submissions</h5>
                                <div class="space-y-3">
                                    ${child.recentActivity.filter(activity => activity.type === 'assignment' || activity.type === 'quiz').slice(0, 3).map(activity => `
                                        <div class="flex items-start space-x-3 p-3 border rounded-lg">
                                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${getActivityIcon(activity.type)}"/>
                                                </svg>
                                            </div>
                                            <div class="flex-1">
                                                <h6 class="font-semibold text-gray-900">${activity.title}</h6>
                                                <p class="text-xs text-gray-500">${activity.date}</p>
                                                ${activity.score ? `<p class="text-xs text-green-600">Score: ${activity.score}%</p>` : `<p class="text-xs text-blue-600">Status: ${activity.status}</p>`}
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Reports functions
function showReports() {
    const modal = createReportsModal();
    document.body.appendChild(modal);
}

function createReportsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-4xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Academic Reports</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div class="border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Generate New Report</h4>
                        
                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Select Child</label>
                                <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                    <option value="">Choose Child</option>
                                    ${ParentState.children.map(child => `
                                        <option value="${child.id}">${child.name}</option>
                                    `).join('')}
                                </select>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
                                <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                    <option value="">Select Report Type</option>
                                    <option value="progress">Progress Report</option>
                                    <option value="attendance">Attendance Report</option>
                                    <option value="grades">Grade Summary</option>
                                    <option value="behavior">Behavior Report</option>
                                </select>
                            </div>
                            
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                                    <input type="date" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                                    <input type="date" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                </div>
                            </div>
                            
                            <button onclick="generateReport()" class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                                Generate Report
                            </button>
                        </div>
                    </div>
                    
                    <div class="border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h4>
                        
                        <div class="space-y-3">
                            <div class="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <h5 class="font-semibold text-gray-900">Sarah - Progress Report</h5>
                                    <p class="text-sm text-gray-600">January 2024</p>
                                    <p class="text-xs text-gray-500">Generated 3 days ago</p>
                                </div>
                                <div class="flex gap-2">
                                    <button onclick="viewReport()" class="text-blue-600 hover:text-blue-700 text-sm">View</button>
                                    <button onclick="downloadReport()" class="text-green-600 hover:text-green-700 text-sm">Download</button>
                                </div>
                            </div>
                            
                            <div class="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <h5 class="font-semibold text-gray-900">Michael - Grade Summary</h5>
                                    <p class="text-sm text-gray-600">December 2023</p>
                                    <p class="text-xs text-gray-500">Generated 1 week ago</p>
                                </div>
                                <div class="flex gap-2">
                                    <button onclick="viewReport()" class="text-blue-600 hover:text-blue-700 text-sm">View</button>
                                    <button onclick="downloadReport()" class="text-green-600 hover:text-green-700 text-sm">Download</button>
                                </div>
                            </div>
                            
                            <div class="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <h5 class="font-semibold text-gray-900">Sarah - Attendance Report</h5>
                                    <p class="text-sm text-gray-600">December 2023</p>
                                    <p class="text-xs text-gray-500">Generated 2 weeks ago</p>
                                </div>
                                <div class="flex gap-2">
                                    <button onclick="viewReport()" class="text-blue-600 hover:text-blue-700 text-sm">View</button>
                                    <button onclick="downloadReport()" class="text-green-600 hover:text-green-700 text-sm">Download</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function generateReport() {
    showNotification('Generating report... This may take a few moments.', 'info');
    
    setTimeout(() => {
        showNotification('Report generated successfully! You can now view or download it.', 'success');
    }, 2000);
}

function viewReport() {
    showNotification('Opening report viewer...', 'info');
}

function downloadReport() {
    showNotification('Download started. Check your downloads folder.', 'success');
}

// Communication functions
function showCommunication() {
    const modal = createCommunicationModal();
    document.body.appendChild(modal);
}

function createCommunicationModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-4xl h-5/6 mx-4 flex">
            <!-- Message List -->
            <div class="w-1/3 border-r">
                <div class="p-4 border-b">
                    <h3 class="text-lg font-bold text-gray-900">Messages</h3>
                </div>
                <div class="overflow-y-auto">
                    ${ParentState.messages.map(message => `
                        <div class="p-4 hover:bg-gray-50 cursor-pointer border-b ${message.read ? '' : 'bg-blue-50'}" onclick="viewMessage(${message.id})">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                                    <span class="text-sm font-semibold text-gray-600">${message.from.charAt(0)}</span>
                                </div>
                                <div class="flex-1">
                                    <h4 class="font-semibold text-gray-900 text-sm">${message.from}</h4>
                                    <p class="text-xs text-gray-500">${message.subject}</p>
                                    <p class="text-xs text-gray-400">${message.timestamp}</p>
                                </div>
                                ${!message.read ? '<div class="w-2 h-2 bg-blue-600 rounded-full"></div>' : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Message Content -->
            <div class="flex-1 flex flex-col">
                <div class="p-4 border-b">
                    <h4 class="font-semibold text-gray-900">Select a message to view</h4>
                </div>
                
                <div class="flex-1 p-4 flex items-center justify-center">
                    <div class="text-center text-gray-500">
                        <svg class="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                        </svg>
                        <p>Click on a message to view its content</p>
                    </div>
                </div>
                
                <div class="p-4 border-t">
                    <button onclick="composeNewMessage()" class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Compose New Message
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function viewMessage(messageId) {
    const message = ParentState.messages.find(m => m.id === messageId);
    if (!message) return;
    
    // Mark as read
    message.read = true;
    
    const modal = document.querySelector('.fixed.inset-0');
    const contentArea = modal.querySelector('.flex-1.flex.flex-col .flex-1');
    
    contentArea.innerHTML = `
        <div class="p-4">
            <div class="border-b pb-4 mb-4">
                <h4 class="font-semibold text-gray-900">${message.subject}</h4>
                <p class="text-sm text-gray-500">From: ${message.from}</p>
                <p class="text-xs text-gray-400">${message.timestamp}</p>
            </div>
            
            <div class="bg-gray-50 rounded-lg p-4 mb-4">
                <p class="text-gray-900">${message.content}</p>
            </div>
            
            <div class="flex gap-2">
                <button onclick="replyToMessage(${message.id})" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Reply
                </button>
                <button onclick="forwardMessage(${message.id})" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm">
                    Forward
                </button>
            </div>
        </div>
    `;
}

function composeNewMessage() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Compose Message</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">To</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="">Select Teacher</option>
                        <option value="smith">Ms. Smith - Mathematics</option>
                        <option value="johnson">Mr. Johnson - English</option>
                        <option value="brown">Dr. Brown - Biology</option>
                        <option value="davis">Prof. Davis - Chemistry</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input type="text" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter subject">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-32" placeholder="Type your message..."></textarea>
                </div>
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="sendMessage()" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Send Message
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function sendMessage() {
    showNotification('Message sent successfully!', 'success');
    
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// Billing functions
function showBilling() {
    const modal = createBillingModal();
    document.body.appendChild(modal);
}

function createBillingModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-4xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Billing & Payments</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Current Plan -->
                    <div class="border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Current Subscription</h4>
                        
                        <div class="space-y-4">
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Plan:</span>
                                <span class="font-semibold text-gray-900">${ParentState.billingInfo.currentPlan}</span>
                            </div>
                            
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Monthly Cost:</span>
                                <span class="font-semibold text-gray-900">$${ParentState.billingInfo.monthlyCost}</span>
                            </div>
                            
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Next Payment:</span>
                                <span class="font-semibold text-gray-900">${new Date(ParentState.billingInfo.nextPayment).toLocaleDateString()}</span>
                            </div>
                            
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Payment Method:</span>
                                <span class="font-semibold text-gray-900">${ParentState.billingInfo.paymentMethod}</span>
                            </div>
                            
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Status:</span>
                                <span class="font-semibold text-green-600">${ParentState.billingInfo.status}</span>
                            </div>
                        </div>
                        
                        <div class="mt-6 space-y-2">
                            <button onclick="updatePaymentMethod()" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                Update Payment Method
                            </button>
                            <button onclick="changePlan()" class="w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors">
                                Change Plan
                            </button>
                        </div>
                    </div>
                    
                    <!-- Payment History -->
                    <div class="border rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Payment History</h4>
                        
                        <div class="space-y-3">
                            <div class="flex justify-between items-center p-3 border rounded-lg">
                                <div>
                                    <p class="font-semibold text-gray-900">January 2024</p>
                                    <p class="text-sm text-gray-500">Premium Family Plan</p>
                                </div>
                                <div class="text-right">
                                    <p class="font-semibold text-gray-900">$79.00</p>
                                    <p class="text-xs text-green-600">Paid</p>
                                </div>
                            </div>
                            
                            <div class="flex justify-between items-center p-3 border rounded-lg">
                                <div>
                                    <p class="font-semibold text-gray-900">December 2023</p>
                                    <p class="text-sm text-gray-500">Premium Family Plan</p>
                                </div>
                                <div class="text-right">
                                    <p class="font-semibold text-gray-900">$79.00</p>
                                    <p class="text-xs text-green-600">Paid</p>
                                </div>
                            </div>
                            
                            <div class="flex justify-between items-center p-3 border rounded-lg">
                                <div>
                                    <p class="font-semibold text-gray-900">November 2023</p>
                                    <p class="text-sm text-gray-500">Premium Family Plan</p>
                                </div>
                                <div class="text-right">
                                    <p class="font-semibold text-gray-900">$79.00</p>
                                    <p class="text-xs text-green-600">Paid</p>
                                </div>
                            </div>
                            
                            <div class="flex justify-between items-center p-3 border rounded-lg">
                                <div>
                                    <p class="font-semibold text-gray-900">October 2023</p>
                                    <p class="text-sm text-gray-500">Premium Family Plan</p>
                                </div>
                                <div class="text-right">
                                    <p class="font-semibold text-gray-900">$79.00</p>
                                    <p class="text-xs text-green-600">Paid</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="mt-6 bg-blue-50 rounded-lg p-6">
                    <h4 class="text-lg font-semibold text-gray-900 mb-2">Need Help?</h4>
                    <p class="text-gray-600 mb-4">If you have any questions about your billing or need assistance with payments, our support team is here to help.</p>
                    <button onclick="contactSupport()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        Contact Support
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function updatePaymentMethod() {
    showNotification('Redirecting to payment method update page...', 'info');
}

function changePlan() {
    showNotification('Showing available plans...', 'info');
}

function makePayment() {
    showBilling();
}

function contactSupport() {
    showNotification('Opening support chat...', 'info');
}

// Quick action functions
function scheduleMeeting() {
    showNotification('Opening meeting scheduler...', 'info');
    
    setTimeout(() => {
        const modal = createQuickMeetingModal();
        document.body.appendChild(modal);
    }, 1000);
}

function createQuickMeetingModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Quick Meeting Scheduler</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Select Child</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="">Choose Child</option>
                        ${ParentState.children.map(child => `
                            <option value="${child.id}">${child.name}</option>
                        `).join('')}
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Meeting Type</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="">Select Type</option>
                        <option value="progress">Progress Review</option>
                        <option value="concerns">Address Concerns</option>
                        <option value="planning">Academic Planning</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                    <input type="date" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                </div>
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="scheduleQuickMeeting()" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Schedule Meeting
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function scheduleQuickMeeting() {
    showNotification('Meeting request sent! You will receive a confirmation email shortly.', 'success');
    
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

function viewReportCards() {
    showReports();
}

function setGoals() {
    const modal = createGoalsModal();
    document.body.appendChild(modal);
}

function createGoalsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Set Academic Goals</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Select Child</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="">Choose Child</option>
                        ${ParentState.children.map(child => `
                            <option value="${child.id}">${child.name}</option>
                        `).join('')}
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Goal Type</label>
                    <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <option value="">Select Goal Type</option>
                        <option value="grade">Grade Improvement</option>
                        <option value="attendance">Attendance Target</option>
                        <option value="completion">Assignment Completion</option>
                        <option value="behavior">Behavior Goals</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Target Value</label>
                    <input type="number" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter target value (e.g., 95)">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Target Date</label>
                    <input type="date" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                    <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-20" placeholder="Additional notes or details..."></textarea>
                </div>
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="saveGoal()" class="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors">
                    Set Goal
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function saveGoal() {
    showNotification('Goal set successfully! You can track progress in the dashboard.', 'success');
    
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// Progress animations
function setupProgressAnimations() {
    const progressBars = document.querySelectorAll('.bg-blue-600, .bg-purple-600, .bg-green-600, .bg-yellow-600');
    
    progressBars.forEach((bar, index) => {
        const width = bar.style.width;
        if (width && width !== '0%') {
            bar.style.width = '0%';
            
            anime({
                targets: bar,
                width: width,
                duration: 1500,
                delay: index * 200,
                easing: 'easeOutQuart'
            });
        }
    });
}

// Real-time updates
function setupRealTimeUpdates() {
    // Simulate real-time activity updates
    setInterval(() => {
        if (Math.random() > 0.98) {
            // Randomly update child activity
            const randomChild = ParentState.children[Math.floor(Math.random() * ParentState.children.length)];
            
            const activities = [
                { type: 'quiz', title: 'Quick Quiz', score: Math.floor(Math.random() * 20) + 80, date: 'Just now' },
                { type: 'assignment', title: 'Practice Exercise', status: 'completed', date: 'Just now' }
            ];
            
            randomChild.recentActivity.unshift(activities[Math.floor(Math.random() * activities.length)]);
            
            // Keep only last 5 activities
            if (randomChild.recentActivity.length > 5) {
                randomChild.recentActivity = randomChild.recentActivity.slice(0, 5);
            }
            
            saveParentData();
        }
    }, 60000);
}

// Data management functions
function loadParentData() {
    const savedData = localStorage.getItem('akAnousParentData');
    if (savedData) {
        const data = JSON.parse(savedData);
        Object.assign(ParentState, data);
    }
}

function saveParentData() {
    localStorage.setItem('akAnousParentData', JSON.stringify(ParentState));
}

// Child detail functions
function viewChildDetails(childId) {
    const child = ParentState.children.find(c => c.id === childId);
    if (!child) return;
    
    viewDetailedProgress(childId);
}

// Export functions for global access
window.showChildrenProgress = showChildrenProgress;
window.showAssignments = showAssignments;
window.showReports = showReports;
window.showCommunication = showCommunication;
window.showBilling = showBilling;
window.viewChildDetails = viewChildDetails;
window.viewDetailedProgress = viewDetailedProgress;
window.scheduleTeacherMeeting = scheduleTeacherMeeting;
window.contactTeacher = contactTeacher;
window.scheduleMeeting = scheduleMeeting;
window.viewReportCards = viewReportCards;
window.makePayment = makePayment;
window.setGoals = setGoals;
window.ParentState = ParentState;