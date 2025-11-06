// Student Dashboard Features - Interactive Learning Components
// Comprehensive functionality for student learning experience

// Student-specific state management - سيتم ملء هذه البيانات من Firebase لاحقًا
const StudentState = {
    currentCourse: null,
    activeAssignments: [], // سيتم ملؤها من Firestore
    courses: [], // سيتم ملؤها من Firestore
    testScores: {
        math: [85, 92, 78, 95, 88],
        english: [90, 87, 93, 89, 91],
        biology: [76, 82, 79, 85, 83]
    },
    studyStreak: 12,
    totalStudyTime: 45.5, // hours
    chatHistory: []
};

// 💡 الدوال الرئيسية لجلب البيانات من Firestore 💡
async function fetchStudentData() {
    if (!window.db || !window.auth || !window.collection || !window.getDocs) {
        showNotification("Database not connected. Displaying dummy data.", 'warning');
        populateDemoData(); // العودة إلى البيانات التجريبية إذا فشل الاتصال
        return;
    }

    try {
        // 1. جلب بيانات الدورات (Courses)
        // في تطبيق حقيقي، ستستخدم uid الطالب لجلب الدورات المسجل بها
        const courseSnapshot = await window.getDocs(window.collection(window.db, 'courses'));
        StudentState.courses = courseSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        // 2. جلب الواجبات (Assignments)
        const assignmentSnapshot = await window.getDocs(window.collection(window.db, 'assignments'));
        
        // محاكاة التصفية للواجبات النشطة للطالب
        StudentState.activeAssignments = assignmentSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(assignment => assignment.status === 'published'); // نستخدم 'published' كنظام لتحديد النشط
        
        // إذا كانت القوائم فارغة بعد الجلب، نستخدم البيانات التجريبية لدعم واجهة المستخدم
        if (StudentState.courses.length === 0 || StudentState.activeAssignments.length === 0) {
             populateDemoData();
        }

        console.log("Student data successfully loaded from Firestore.");
        showNotification("Student Dashboard ready. Data loaded from backend.", 'success');

    } catch (error) {
        console.error("Error fetching student data:", error);
        showNotification(`Error fetching data: ${error.message}. Displaying dummy data.`, 'error');
        populateDemoData(); // العودة للبيانات التجريبية في حال فشل الجلب
    }
}


// Initialize student features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeStudentFeatures();
    setupSidebarToggle();
    setupAIChat();
    // 💡 بدلاً من loadStudentProgress() القديمة التي تعتمد على Local Storage 💡
    fetchStudentData(); 
});

// Initialize student-specific functionality
function initializeStudentFeatures() {
    console.log('Student Features Initialized');
    
    // Setup interactive elements
    setupProgressAnimations();
    setupCourseInteractions();
    
    // Initialize demo data
    populateChatHistory(); // فصلنا سجل الدردشة لكي يتم ملؤه حتى لو تم جلب بيانات الدورات/الواجبات
    
    // Setup real-time updates
    setupRealTimeUpdates();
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

// AI Chat functionality (لم تتغير)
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

async function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput || !chatMessages) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // 💡 التعديل هنا: إظهار رسالة "جارٍ التفكير..."
    const loadingMessageElement = addChatMessage('AI Tutor is thinking...', 'ai', true); 
    
    try {
        const aiResponse = await generateAIResponse(message);
        
        // 💡 التعديل هنا: تحديث رسالة "جارٍ التفكير..." بالرد النهائي
        updateChatMessage(loadingMessageElement, aiResponse); 
        
    } catch (error) {
        console.error("AI API Error:", error);
        updateChatMessage(loadingMessageElement, "Sorry, I can't connect to the AI service right now. Please try again later.", 'error'); 
    }
}

/**
 * يضيف رسالة إلى واجهة الدردشة.
 */
function addChatMessage(message, sender, isLoading = false) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return null;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `mb-3 ${sender === 'user' ? 'text-right' : 'text-left'}`;
    
    const messageClass = sender === 'user' ? 
        'bg-blue-100 text-blue-800 inline-block max-w-xs ml-8' : 
        'bg-gray-100 text-gray-800 inline-block max-w-xs mr-8';

    const loadingIndicator = isLoading ? 
        `<span class="ml-1 animate-pulse">...</span>` : 
        '';
    
    messageDiv.innerHTML = `
        <div class="${messageClass} rounded-lg p-3 text-sm">
            ${message} ${loadingIndicator}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    if (sender !== 'user' && !isLoading) {
        // Store in chat history only if it's a final AI response
        StudentState.chatHistory.push({
            message: message,
            sender: sender,
            timestamp: new Date()
        });
    }
    
    return messageDiv.querySelector('div'); // Return the inner div for easy updating
}

/**
 * يقوم بتحديث رسالة موجودة (مثل رسالة التحميل).
 */
function updateChatMessage(element, newMessage, type = 'info') {
    if (!element) return;
    
    element.innerHTML = newMessage;
    
    if (type === 'error') {
        element.classList.remove('bg-gray-100', 'text-gray-800');
        element.classList.add('bg-red-100', 'text-red-800');
    }

    // Store the final response in chat history
    StudentState.chatHistory.push({
        message: newMessage,
        sender: 'ai',
        timestamp: new Date()
    });
}


/**
 * 💡 دالة AI Tutoring (تحتاج للربط بـ Gemini API) 💡
 */
async function generateAIResponse(message) {
    // 1. تحقق من مفتاح API (اختياري لكن موصى به للإنتاج)
    if (!window.GEMINI_API_KEY) {
        // إذا لم يكن هناك مفتاح API، نستخدم الردود الثابتة كحل مؤقت
        return new Promise(resolve => setTimeout(() => resolve(getFallbackResponse(message)), 1500));
    }

    // 2. استخدام API (مثلاً، Gemini API أو أي API مجاني آخر)
    try {
        // نستخدم هنا محاكاة لـ API لأنه لا يمكننا إجراء اتصال شبكي فعلياً
        const simulatedResponse = await fetch('https://api.example.com/ai/response', { 
            method: 'POST', 
            // headers: { 'Authorization': `Bearer ${window.GEMINI_API_KEY}` },
            body: JSON.stringify({ prompt: `As an educational tutor for AK-Anous Academy, respond to this student query: "${message}"` })
        });
        
        // حل مؤقت: محاكاة ردود ثابتة مع تأخير زمني
        return new Promise(resolve => setTimeout(() => resolve(getFallbackResponse(message)), 2000));
        
    } catch (error) {
        console.error("Error communicating with the AI server:", error);
        throw new Error("API Connection Failed");
    }
}

// دالة الردود الثابتة كحل مؤقت (مماثلة للدالة القديمة)
function getFallbackResponse(message) {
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


// Course interaction functions (لم تتغير)
function showCourses() {
    const modal = createCoursesModal();
    document.body.appendChild(modal);
}

function createCoursesModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    // نستخدم بيانات courses التي تم جلبها
    const coursesHtml = StudentState.courses.map(course => `
        <div class="border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer" onclick="openCourse('${course.id}')">
            <h4 class="text-lg font-semibold text-gray-900 mb-2">${course.name}</h4>
            <p class="text-gray-600 mb-4">${course.subject}</p>
            <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width: ${course.progress || 65}%"></div>
            </div>
            <p class="text-sm text-gray-500 mt-2">${course.progress || 65}% Complete</p>
        </div>
    `).join('');
    
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">My Courses</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${coursesHtml}
            </div>
            <button onclick="this.closest('.fixed').remove()" class="mt-6 w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    return modal;
}


// Assignment functions (لم تتغير)
function showAssignments() {
    const modal = createAssignmentsModal();
    document.body.appendChild(modal);
}

function createAssignmentsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    // نستخدم بيانات activeAssignments التي تم جلبها
    const assignmentsHtml = StudentState.activeAssignments.map(assignment => `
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
    `).join('');

    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">My Assignments</h3>
            <div class="space-y-4">
                ${assignmentsHtml || '<p class="text-gray-500 text-center py-6">No active assignments found.</p>'}
            </div>
            <button onclick="this.closest('.fixed').remove()" class="mt-6 w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    return modal;
}

// ... (بقية الدوال لم تتغير)

// Load student progress (تم إلغاؤها واستبدالها بـ fetchStudentData)
/*
function loadStudentProgress() {
    const savedProgress = localStorage.getItem('akAnousStudentProgress');
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        Object.assign(StudentState, progress);
    }
}
*/

// Save student progress (تم إلغاؤها لأننا سنعتمد على Firebase)
/*
function saveStudentProgress() {
    localStorage.setItem('akAnousStudentProgress', JSON.stringify(StudentState));
}
*/

// Populate demo data (نحتفظ بها كدعم مؤقت في حال فشل الاتصال بالـ DB)
function populateDemoData() {
    // نملأ البيانات الثابتة في حالة فشل الاتصال بـ Firebase
    StudentState.activeAssignments = [
        { id: 1, title: 'Calculus Assignment (Demo)', subject: 'math', dueDate: '2024-01-15', status: 'pending', priority: 'high' },
        { id: 2, title: 'Biology Lab Report (Demo)', subject: 'biology', dueDate: '2024-01-18', status: 'in-progress', priority: 'medium' },
        { id: 3, title: 'English Reading (Demo)', subject: 'english', dueDate: '2024-01-20', status: 'pending', priority: 'low' }
    ];
    StudentState.courses = [
        { id: 'math', name: 'Mathematics', subject: 'Algebra, Geometry, Calculus', progress: 65 },
        { id: 'english', name: 'English', subject: 'Literature, Grammar, Writing', progress: 78 },
        { id: 'biology', name: 'Biology', subject: 'Anatomy, Genetics, Ecology', progress: 45 }
    ];
    populateChatHistory();
    showNotification('Loaded initial demo data into StudentState.', 'warning');
}

// Populate chat history only
function populateChatHistory() {
    // Add some demo chat history
    StudentState.chatHistory = [
        { message: "Hello! I'm your AI tutor. How can I help you today?", sender: 'ai', timestamp: new Date(Date.now() - 3600000) },
        { message: "Can you help me with quadratic equations?", sender: 'user', timestamp: new Date(Date.now() - 3500000) },
        { message: "Of course! Quadratic equations are in the form ax² + bx + c = 0. Would you like to work on a specific problem?", sender: 'ai', timestamp: new Date(Date.now() - 3400000) }
    ];
}

// Export functions for global access (لم يتغير)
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