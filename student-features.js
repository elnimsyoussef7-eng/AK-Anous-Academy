// Student Dashboard Features - Interactive Learning Components
// Comprehensive functionality for student learning experience

// Student-specific state management
const StudentState = {
    currentCourse: null,
    activeAssignments: [
        { id: 1, title: 'Calculus Assignment', subject: 'math', dueDate: '2024-01-15', status: 'pending', priority: 'high' },
        { id: 2, title: 'Biology Lab Report', subject: 'biology', dueDate: '2024-01-18', status: 'in-progress', priority: 'medium' },
        { id: 3, title: 'English Reading', subject: 'english', dueDate: '2024-01-20', status: 'pending', priority: 'low' }
    ],
    testScores: {
        math: [85, 92, 78, 95, 88],
        english: [90, 87, 93, 89, 91],
        biology: [76, 82, 79, 85, 83]
    },
    studyStreak: 12,
    totalStudyTime: 45.5, // hours
    chatHistory: []
};

// Initialize student features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeStudentFeatures();
    setupSidebarToggle();
    setupAIChat();
    loadStudentProgress();
});

// Initialize student-specific functionality
function initializeStudentFeatures() {
    console.log('Student Features Initialized');
    
    // Setup interactive elements
    setupProgressAnimations();
    setupCourseInteractions();
    
    // Initialize demo data
    populateDemoData();
    
    // Setup real-time updates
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

// AI Chat functionality
function setupAIChat() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function toggleAIChat() {
    const chatWidget = document.getElementById('aiChatWidget');
    const chatButton = document.getElementById('aiChatButton');
    
    if (chatWidget && chatButton) {
        if (chatWidget.classList.contains('hidden')) {
            chatWidget.classList.remove('hidden');
            chatButton.classList.add('hidden');
        } else {
            chatWidget.classList.add('hidden');
            chatButton.classList.remove('hidden');
        }
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput || !chatMessages) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const aiResponse = generateAIResponse(message);
        addChatMessage(aiResponse, 'ai');
    }, 1000);
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `mb-3 ${sender === 'user' ? 'text-right' : 'text-left'}`;
    
    const messageClass = sender === 'user' ? 
        'bg-blue-100 text-blue-800 inline-block max-w-xs ml-8' : 
        'bg-gray-100 text-gray-800 inline-block max-w-xs mr-8';
    
    messageDiv.innerHTML = `
        <div class="${messageClass} rounded-lg p-3 text-sm">
            ${message}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Store in chat history
    StudentState.chatHistory.push({
        message: message,
        sender: sender,
        timestamp: new Date()
    });
}

function generateAIResponse(message) {
    const responses = {
        math: [
            "I'd be happy to help you with math! Could you tell me which specific topic you're working on?",
            "For algebra problems, remember to isolate the variable on one side of the equation.",
            "When working with quadratic equations, you can use the formula: x = (-b ± √(b²-4ac))/2a",
            "For geometry, drawing a diagram often helps visualize the problem better."
        ],
        english: [
            "For essay writing, start with a clear thesis statement that outlines your main argument.",
            "When analyzing literature, look for themes, symbols, and character development.",
            "Grammar tip: Subject-verb agreement is crucial for clear communication.",
            "For reading comprehension, try to identify the main idea and supporting details."
        ],
        biology: [
            "Cell biology is fascinating! Remember that prokaryotic cells lack a nucleus while eukaryotic cells have one.",
            "In genetics, dominant traits are expressed when at least one dominant allele is present.",
            "For ecology, think about how organisms interact with their environment and other species.",
            "Photosynthesis occurs in two stages: light-dependent reactions and the Calvin cycle."
        ],
        general: [
            "That's a great question! Let me help you break it down step by step.",
            "I can provide examples and practice problems to help you understand this better.",
            "Remember to review your notes regularly to reinforce your learning.",
            "Don't hesitate to ask for clarification if you need more explanation!"
        ]
    };
    
    const lowerMessage = message.toLowerCase();
    let category = 'general';
    
    if (lowerMessage.includes('math') || lowerMessage.includes('algebra') || lowerMessage.includes('calculus') || lowerMessage.includes('geometry')) {
        category = 'math';
    } else if (lowerMessage.includes('english') || lowerMessage.includes('essay') || lowerMessage.includes('grammar') || lowerMessage.includes('literature')) {
        category = 'english';
    } else if (lowerMessage.includes('biology') || lowerMessage.includes('cell') || lowerMessage.includes('genetics') || lowerMessage.includes('ecology')) {
        category = 'biology';
    }
    
    const categoryResponses = responses[category];
    return categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
}

// Course interaction functions
function showCourses() {
    const modal = createCoursesModal();
    document.body.appendChild(modal);
}

function createCoursesModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">My Courses</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer" onclick="openCourse('math')">
                    <div class="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                        <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                        </svg>
                    </div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-2">Mathematics</h4>
                    <p class="text-gray-600 mb-4">Algebra, Geometry, Calculus</p>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-blue-600 h-2 rounded-full" style="width: 65%"></div>
                    </div>
                    <p class="text-sm text-gray-500 mt-2">65% Complete</p>
                </div>
                
                <div class="border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer" onclick="openCourse('english')">
                    <div class="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                        <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                        </svg>
                    </div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-2">English</h4>
                    <p class="text-gray-600 mb-4">Literature, Grammar, Writing</p>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-purple-600 h-2 rounded-full" style="width: 78%"></div>
                    </div>
                    <p class="text-sm text-gray-500 mt-2">78% Complete</p>
                </div>
                
                <div class="border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer" onclick="openCourse('biology')">
                    <div class="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                        <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"/>
                        </svg>
                    </div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-2">Biology</h4>
                    <p class="text-gray-600 mb-4">Anatomy, Genetics, Ecology</p>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-green-600 h-2 rounded-full" style="width: 45%"></div>
                    </div>
                    <p class="text-sm text-gray-500 mt-2">45% Complete</p>
                </div>
            </div>
            
            <button onclick="this.closest('.fixed').remove()" class="mt-6 w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    return modal;
}

function openCourse(subject) {
    showNotification(`Opening ${subject} course...`, 'info');
    
    // Simulate course loading
    setTimeout(() => {
        const courseModal = createCourseInterface(subject);
        document.body.appendChild(courseModal);
    }, 1000);
}

function createCourseInterface(subject) {
    const courseData = {
        math: {
            title: 'Mathematics',
            color: 'blue',
            modules: [
                { name: 'Algebra Fundamentals', progress: 100, status: 'completed' },
                { name: 'Linear Equations', progress: 85, status: 'in-progress' },
                { name: 'Quadratic Functions', progress: 65, status: 'in-progress' },
                { name: 'Geometry Basics', progress: 0, status: 'locked' },
                { name: 'Trigonometry', progress: 0, status: 'locked' },
                { name: 'Calculus Introduction', progress: 0, status: 'locked' }
            ]
        },
        english: {
            title: 'English',
            color: 'purple',
            modules: [
                { name: 'Grammar Review', progress: 100, status: 'completed' },
                { name: 'Reading Comprehension', progress: 100, status: 'completed' },
                { name: 'Essay Writing', progress: 78, status: 'in-progress' },
                { name: 'Literature Analysis', progress: 0, status: 'locked' },
                { name: 'Creative Writing', progress: 0, status: 'locked' },
                { name: 'Research Papers', progress: 0, status: 'locked' }
            ]
        },
        biology: {
            title: 'Biology',
            color: 'green',
            modules: [
                { name: 'Cell Structure', progress: 100, status: 'completed' },
                { name: 'Cell Division', progress: 90, status: 'in-progress' },
                { name: 'Genetics', progress: 45, status: 'in-progress' },
                { name: 'Evolution', progress: 0, status: 'locked' },
                { name: 'Ecology', progress: 0, status: 'locked' },
                { name: 'Human Anatomy', progress: 0, status: 'locked' }
            ]
        }
    };
    
    const course = courseData[subject];
    if (!course) return;
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex">
            <!-- Course Sidebar -->
            <div class="w-80 bg-gray-50 rounded-l-lg p-6 overflow-y-auto">
                <h3 class="text-2xl font-bold text-gray-900 mb-6">${course.title} Course</h3>
                
                <div class="space-y-3">
                    ${course.modules.map((module, index) => `
                        <div class="p-4 rounded-lg border ${module.status === 'completed' ? 'bg-green-50 border-green-200' : module.status === 'in-progress' ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}">
                            <div class="flex items-center justify-between mb-2">
                                <h4 class="font-semibold text-gray-900 text-sm">${module.name}</h4>
                                <span class="text-xs px-2 py-1 rounded ${module.status === 'completed' ? 'bg-green-200 text-green-800' : module.status === 'in-progress' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-600'}">
                                    ${module.status === 'completed' ? 'Completed' : module.status === 'in-progress' ? 'In Progress' : 'Locked'}
                                </span>
                            </div>
                            ${module.status !== 'locked' ? `
                                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                    <div class="bg-${course.color}-600 h-2 rounded-full" style="width: ${module.progress}%"></div>
                                </div>
                                <p class="text-xs text-gray-500">${module.progress}% Complete</p>
                            ` : ''}
                            ${module.status === 'in-progress' ? `
                                <button onclick="startModule('${subject}', ${index})" class="mt-2 bg-${course.color}-600 text-white px-3 py-1 rounded text-xs hover:bg-${course.color}-700 transition-colors">
                                    Continue
                                </button>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Course Content -->
            <div class="flex-1 p-6">
                <div class="flex justify-between items-center mb-6">
                    <h4 class="text-xl font-bold text-gray-900">Current Lesson</h4>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
                
                <div class="bg-gray-50 rounded-lg p-6 h-full">
                    <div class="text-center py-12">
                        <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15M9 10V9a2 2 0 012-2h2a2 2 0 012 2v1M9 10v5a2 2 0 002 2h2a2 2 0 002-2v-5"/>
                        </svg>
                        <h5 class="text-lg font-semibold text-gray-900 mb-2">Select a module to begin learning</h5>
                        <p class="text-gray-600">Choose from the modules on the left to start your lesson</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return modal;
}

function startModule(subject, moduleIndex) {
    showNotification(`Starting ${subject} module ${moduleIndex + 1}...`, 'info');
    
    // Simulate lesson loading
    setTimeout(() => {
        showNotification('Lesson content would load here with interactive elements', 'success');
    }, 1500);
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
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">My Assignments</h3>
            
            <div class="space-y-4">
                ${StudentState.activeAssignments.map(assignment => `
                    <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div class="flex justify-between items-start mb-2">
                            <h4 class="text-lg font-semibold text-gray-900">${assignment.title}</h4>
                            <span class="text-xs px-2 py-1 rounded ${assignment.priority === 'high' ? 'bg-red-200 text-red-800' : assignment.priority === 'medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}">
                                ${assignment.priority} priority
                            </span>
                        </div>
                        <p class="text-gray-600 mb-2">Subject: ${assignment.subject}</p>
                        <p class="text-sm text-gray-500 mb-3">Due: ${new Date(assignment.dueDate).toLocaleDateString()}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-sm px-3 py-1 rounded ${assignment.status === 'completed' ? 'bg-green-200 text-green-800' : assignment.status === 'in-progress' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-600'}">
                                ${assignment.status}
                            </span>
                            <button onclick="startAssignment('${assignment.subject}', ${assignment.id})" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                                ${assignment.status === 'in-progress' ? 'Continue' : 'Start'}
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <button onclick="this.closest('.fixed').remove()" class="mt-6 w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    return modal;
}

function startAssignment(subject, assignmentId) {
    showNotification(`Starting ${subject} assignment...`, 'info');
    
    // Simulate assignment loading
    setTimeout(() => {
        const assignmentInterface = createAssignmentInterface(subject, assignmentId);
        document.body.appendChild(assignmentInterface);
    }, 1000);
}

function createAssignmentInterface(subject, assignmentId) {
    const assignmentData = {
        math: {
            title: 'Calculus Assignment',
            questions: [
                { question: 'Find the derivative of f(x) = x³ + 2x² - 5x + 3', type: 'text' },
                { question: 'Solve the integral ∫(2x + 1)dx', type: 'text' },
                { question: 'Find the limit as x approaches 2 of (x² - 4)/(x - 2)', type: 'multiple-choice' }
            ]
        },
        biology: {
            title: 'Biology Lab Report',
            questions: [
                { question: 'Describe the process of photosynthesis', type: 'text' },
                { question: 'What are the main differences between mitosis and meiosis?', type: 'text' },
                { question: 'Label the parts of a cell', type: 'diagram' }
            ]
        },
        english: {
            title: 'Literature Analysis Essay',
            questions: [
                { question: 'Analyze the theme of identity in the novel', type: 'essay' },
                { question: 'Describe the main character development', type: 'text' },
                { question: 'What literary devices are used in Chapter 5?', type: 'text' }
            ]
        }
    };
    
    const assignment = assignmentData[subject];
    if (!assignment) return;
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-4xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">${assignment.title}</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="space-y-6">
                    ${assignment.questions.map((question, index) => `
                        <div class="border rounded-lg p-4">
                            <h4 class="font-semibold text-gray-900 mb-3">Question ${index + 1}</h4>
                            <p class="text-gray-700 mb-4">${question.question}</p>
                            
                            ${question.type === 'essay' ? `
                                <textarea class="w-full h-32 border rounded-lg p-3 focus:outline-none focus:border-blue-500" placeholder="Write your answer here..."></textarea>
                            ` : question.type === 'multiple-choice' ? `
                                <div class="space-y-2">
                                    <label class="flex items-center">
                                        <input type="radio" name="q${index}" class="mr-2">
                                        <span>Option A</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="radio" name="q${index}" class="mr-2">
                                        <span>Option B</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="radio" name="q${index}" class="mr-2">
                                        <span>Option C</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="radio" name="q${index}" class="mr-2">
                                        <span>Option D</span>
                                    </label>
                                </div>
                            ` : `
                                <textarea class="w-full h-24 border rounded-lg p-3 focus:outline-none focus:border-blue-500" placeholder="Write your answer here..."></textarea>
                            `}
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="p-6 border-t">
                <div class="flex gap-4">
                    <button onclick="saveAssignment('${subject}', ${assignmentId})" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Save Progress
                    </button>
                    <button onclick="submitAssignment('${subject}', ${assignmentId})" class="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors">
                        Submit Assignment
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return modal;
}

function saveAssignment(subject, assignmentId) {
    showNotification('Assignment progress saved!', 'success');
    
    // Update assignment status
    const assignment = StudentState.activeAssignments.find(a => a.id === assignmentId);
    if (assignment) {
        assignment.status = 'in-progress';
    }
}

function submitAssignment(subject, assignmentId) {
    showNotification('Assignment submitted successfully!', 'success');
    
    // Update assignment status
    const assignment = StudentState.activeAssignments.find(a => a.id === assignmentId);
    if (assignment) {
        assignment.status = 'completed';
    }
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// Test functions
function showTests() {
    const modal = createTestsModal();
    document.body.appendChild(modal);
}

function createTestsModal() {
    const tests = [
        { name: 'Algebra Midterm', subject: 'math', questions: 25, timeLimit: 60, status: 'available' },
        { name: 'Grammar Quiz', subject: 'english', questions: 15, timeLimit: 30, status: 'completed' },
        { name: 'Cell Biology Test', subject: 'biology', questions: 20, timeLimit: 45, status: 'available' },
        { name: 'Literature Final', subject: 'english', questions: 30, timeLimit: 90, status: 'upcoming' }
    ];
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Tests & Quizzes</h3>
            
            <div class="space-y-4">
                ${tests.map(test => `
                    <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div class="flex justify-between items-start mb-2">
                            <h4 class="text-lg font-semibold text-gray-900">${test.name}</h4>
                            <span class="text-xs px-2 py-1 rounded ${test.status === 'completed' ? 'bg-green-200 text-green-800' : test.status === 'available' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-600'}">
                                ${test.status}
                            </span>
                        </div>
                        <div class="grid grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                            <div>Subject: ${test.subject}</div>
                            <div>Questions: ${test.questions}</div>
                            <div>Time: ${test.timeLimit} min</div>
                        </div>
                        ${test.status === 'available' ? `
                            <button onclick="startTest('${test.name}', '${test.subject}')" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                                Start Test
                            </button>
                        ` : test.status === 'completed' ? `
                            <button onclick="viewResults('${test.name}')" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                                View Results
                            </button>
                        ` : `
                            <span class="text-gray-500 text-sm">Available soon</span>
                        `}
                    </div>
                `).join('')}
            </div>
            
            <button onclick="this.closest('.fixed').remove()" class="mt-6 w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    return modal;
}

function startTest(testName, subject) {
    showNotification(`Starting ${testName}...`, 'info');
    
    // Simulate test loading
    setTimeout(() => {
        const testInterface = createTestInterface(testName, subject);
        document.body.appendChild(testInterface);
    }, 1000);
}

function createTestInterface(testName, subject) {
    const testData = {
        math: {
            questions: [
                { question: 'What is the derivative of x²?', options: ['2x', 'x²', '2', 'x'], correct: 0 },
                { question: 'Solve: 2x + 5 = 13', options: ['x = 4', 'x = 3', 'x = 5', 'x = 6'], correct: 0 },
                { question: 'What is the area of a circle with radius 3?', options: ['9π', '6π', '12π', '3π'], correct: 0 }
            ]
        },
        english: {
            questions: [
                { question: 'Which is a complete sentence?', options: ['Running quickly', 'The cat sat.', 'Because it was raining', 'Happy and bright'], correct: 1 },
                { question: 'What is a metaphor?', options: ['A comparison using like/as', 'A direct comparison', 'An exaggeration', 'A sound device'], correct: 1 },
                { question: 'Identify the verb: "She runs quickly"', options: ['She', 'runs', 'quickly', 'None'], correct: 1 }
            ]
        },
        biology: {
            questions: [
                { question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Chloroplast'], correct: 2 },
                { question: 'DNA stands for:', options: ['Deoxyribonucleic acid', 'Ribonucleic acid', 'Protein acid', 'Cell acid'], correct: 0 },
                { question: 'Photosynthesis occurs in:', options: ['Mitochondria', 'Chloroplasts', 'Nucleus', 'Ribosomes'], correct: 1 }
            ]
        }
    };
    
    const questions = testData[subject]?.questions || [];
    let currentQuestion = 0;
    let score = 0;
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    
    function renderQuestion() {
        const question = questions[currentQuestion];
        if (!question) return;
        
        return `
            <div class="bg-white rounded-lg w-full max-w-2xl mx-4">
                <div class="p-6 border-b">
                    <div class="flex justify-between items-center">
                        <h3 class="text-xl font-bold text-gray-900">${testName}</h3>
                        <div class="text-sm text-gray-500">
                            Question ${currentQuestion + 1} of ${questions.length}
                        </div>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2 mt-4">
                        <div class="bg-blue-600 h-2 rounded-full" style="width: ${((currentQuestion + 1) / questions.length) * 100}%"></div>
                    </div>
                </div>
                
                <div class="p-6">
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">${question.question}</h4>
                    
                    <div class="space-y-3">
                        ${question.options.map((option, index) => `
                            <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                                <input type="radio" name="answer" value="${index}" class="mr-3">
                                <span>${option}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
                
                <div class="p-6 border-t">
                    <div class="flex justify-between">
                        <button onclick="previousQuestion()" class="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors" ${currentQuestion === 0 ? 'disabled' : ''}>
                            Previous
                        </button>
                        <button onclick="nextQuestion()" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                            ${currentQuestion === questions.length - 1 ? 'Finish Test' : 'Next'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    modal.innerHTML = renderQuestion();
    
    window.nextQuestion = function() {
        const selectedAnswer = document.querySelector('input[name="answer"]:checked');
        if (!selectedAnswer) {
            showNotification('Please select an answer', 'warning');
            return;
        }
        
        const answerIndex = parseInt(selectedAnswer.value);
        if (answerIndex === questions[currentQuestion].correct) {
            score++;
        }
        
        currentQuestion++;
        
        if (currentQuestion >= questions.length) {
            finishTest();
        } else {
            modal.innerHTML = renderQuestion();
        }
    };
    
    window.previousQuestion = function() {
        if (currentQuestion > 0) {
            currentQuestion--;
            modal.innerHTML = renderQuestion();
        }
    };
    
    function finishTest() {
        const percentage = Math.round((score / questions.length) * 100);
        
        modal.innerHTML = `
            <div class="bg-white rounded-lg w-full max-w-md mx-4 p-8 text-center">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                </div>
                <h3 class="text-2xl font-bold text-gray-900 mb-2">Test Completed!</h3>
                <p class="text-gray-600 mb-4">You scored ${score} out of ${questions.length}</p>
                <p class="text-3xl font-bold text-green-600 mb-6">${percentage}%</p>
                <button onclick="this.closest('.fixed').remove()" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Continue Learning
                </button>
            </div>
        `;
        
        // Update test scores
        if (StudentState.testScores[subject]) {
            StudentState.testScores[subject].push(percentage);
        }
    }
    
    return modal;
}

function viewResults(testName) {
    showNotification(`Showing results for ${testName}`, 'info');
}

// Calendar functions
function showCalendar() {
    const modal = createCalendarModal();
    document.body.appendChild(modal);
}

function createCalendarModal() {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    const events = [
        { date: 15, title: 'Calculus Assignment Due', type: 'assignment' },
        { date: 18, title: 'Biology Lab Report Due', type: 'assignment' },
        { date: 20, title: 'English Reading Due', type: 'assignment' },
        { date: 25, title: 'Math Test', type: 'test' },
        { date: 28, title: 'Parent-Teacher Meeting', type: 'meeting' }
    ];
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Calendar - January 2024</h3>
            
            <div class="grid grid-cols-7 gap-2 mb-4">
                <div class="text-center font-semibold text-gray-700 p-2">Sun</div>
                <div class="text-center font-semibold text-gray-700 p-2">Mon</div>
                <div class="text-center font-semibold text-gray-700 p-2">Tue</div>
                <div class="text-center font-semibold text-gray-700 p-2">Wed</div>
                <div class="text-center font-semibold text-gray-700 p-2">Thu</div>
                <div class="text-center font-semibold text-gray-700 p-2">Fri</div>
                <div class="text-center font-semibold text-gray-700 p-2">Sat</div>
            </div>
            
            <div class="grid grid-cols-7 gap-2">
                ${Array.from({length: 31}, (_, i) => {
                    const day = i + 1;
                    const isToday = day === today.getDate();
                    const hasEvent = events.find(e => e.date === day);
                    
                    return `
                        <div class="border rounded-lg p-3 min-h-20 ${isToday ? 'bg-blue-50 border-blue-300' : 'hover:bg-gray-50'} cursor-pointer">
                            <div class="font-semibold text-gray-900 mb-1">${day}</div>
                            ${hasEvent ? `
                                <div class="text-xs p-1 rounded ${hasEvent.type === 'assignment' ? 'bg-red-100 text-red-800' : hasEvent.type === 'test' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}">
                                    ${hasEvent.title}
                                </div>
                            ` : ''}
                        </div>
                    `;
                }).join('')}
            </div>
            
            <div class="mt-6 flex flex-wrap gap-4">
                <div class="flex items-center">
                    <div class="w-4 h-4 bg-red-200 rounded mr-2"></div>
                    <span class="text-sm text-gray-600">Assignment</span>
                </div>
                <div class="flex items-center">
                    <div class="w-4 h-4 bg-yellow-200 rounded mr-2"></div>
                    <span class="text-sm text-gray-600">Test</span>
                </div>
                <div class="flex items-center">
                    <div class="w-4 h-4 bg-green-200 rounded mr-2"></div>
                    <span class="text-sm text-gray-600">Meeting</span>
                </div>
            </div>
            
            <button onclick="this.closest('.fixed').remove()" class="mt-6 w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    return modal;
}

// Achievement functions
function showAchievements() {
    const modal = createAchievementsModal();
    document.body.appendChild(modal);
}

function createAchievementsModal() {
    const achievements = [
        { name: 'First Steps', description: 'Complete your first lesson', icon: '🎯', earned: true, date: '2024-01-01' },
        { name: 'Math Whiz', description: 'Score 90% on math test', icon: '🧮', earned: true, date: '2024-01-05' },
        { name: 'Bookworm', description: 'Read 10 literature pieces', icon: '📚', earned: false, progress: 70 },
        { name: 'Science Explorer', description: 'Complete biology lab', icon: '🔬', earned: true, date: '2024-01-10' },
        { name: 'Streak Master', description: '7-day learning streak', icon: '🔥', earned: false, progress: 85 },
        { name: 'Essay Champion', description: 'Write 5 essays', icon: '✍️', earned: false, progress: 40 },
        { name: 'Quiz Master', description: 'Complete 20 quizzes', icon: '❓', earned: true, date: '2024-01-12' },
        { name: 'Perfect Score', description: 'Get 100% on any test', icon: '⭐', earned: false, progress: 0 }
    ];
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">My Achievements</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                ${achievements.map(achievement => `
                    <div class="border rounded-lg p-4 ${achievement.earned ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}">
                        <div class="flex items-center mb-3">
                            <div class="text-3xl mr-3">${achievement.icon}</div>
                            <div>
                                <h4 class="font-semibold text-gray-900">${achievement.name}</h4>
                                <p class="text-sm text-gray-600">${achievement.description}</p>
                            </div>
                        </div>
                        
                        ${achievement.earned ? `
                            <div class="flex items-center text-green-600">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                </svg>
                                <span class="text-sm font-medium">Earned on ${new Date(achievement.date).toLocaleDateString()}</span>
                            </div>
                        ` : `
                            <div class="mb-2">
                                <div class="flex justify-between text-sm text-gray-600 mb-1">
                                    <span>Progress</span>
                                    <span>${achievement.progress}%</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-2">
                                    <div class="bg-blue-600 h-2 rounded-full" style="width: ${achievement.progress}%"></div>
                                </div>
                            </div>
                        `}
                    </div>
                `).join('')}
            </div>
            
            <div class="mt-6 text-center">
                <p class="text-lg font-semibold text-gray-900">
                    ${achievements.filter(a => a.earned).length} of ${achievements.length} achievements earned
                </p>
            </div>
            
            <button onclick="this.closest('.fixed').remove()" class="mt-6 w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    return modal;
}

// Progress animations
function setupProgressAnimations() {
    const progressBars = document.querySelectorAll('.bg-blue-600, .bg-purple-600, .bg-green-600');
    
    progressBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        anime({
            targets: bar,
            width: width,
            duration: 1500,
            delay: index * 200,
            easing: 'easeOutQuart'
        });
    });
}

// Course interactions
function setupCourseInteractions() {
    const courseCards = document.querySelectorAll('.card-hover');
    
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
    });
}

// Load student progress
function loadStudentProgress() {
    const savedProgress = localStorage.getItem('akAnousStudentProgress');
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        Object.assign(StudentState, progress);
    }
}

// Save student progress
function saveStudentProgress() {
    localStorage.setItem('akAnousStudentProgress', JSON.stringify(StudentState));
}

// Real-time updates
function setupRealTimeUpdates() {
    // Update study streak every minute
    setInterval(() => {
        // Simulate study activity
        if (Math.random() > 0.95) {
            StudentState.totalStudyTime += 0.1;
            saveStudentProgress();
        }
    }, 60000);
}

// Populate demo data
function populateDemoData() {
    // Add some demo chat history
    StudentState.chatHistory = [
        { message: "Hello! I'm your AI tutor. How can I help you today?", sender: 'ai', timestamp: new Date(Date.now() - 3600000) },
        { message: "Can you help me with quadratic equations?", sender: 'user', timestamp: new Date(Date.now() - 3500000) },
        { message: "Of course! Quadratic equations are in the form ax² + bx + c = 0. Would you like to work on a specific problem?", sender: 'ai', timestamp: new Date(Date.now() - 3400000) }
    ];
}

// Export functions for global access
window.showCourses = showCourses;
window.showAssignments = showAssignments;
window.showTests = showTests;
window.showCalendar = showCalendar;
window.showAchievements = showAchievements;
window.toggleAIChat = toggleAIChat;
window.sendMessage = sendMessage;
window.openCourse = openCourse;
window.startAssignment = startAssignment;
window.StudentState = StudentState;