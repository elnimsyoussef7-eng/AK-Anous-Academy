// Teacher Dashboard Features - Comprehensive Educational Management Tools
// Advanced functionality for educators to manage classes, create assessments, and track student progress

// Teacher-specific state management
const TeacherState = {
    classes: [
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
    ],
    students: [
        { id: 1, name: 'Alice Johnson', class: 'math-10', grade: 92, attendance: 95, lastActive: '2 hours ago' },
        { id: 2, name: 'Bob Smith', class: 'math-10', grade: 87, attendance: 88, lastActive: '1 day ago' },
        { id: 3, name: 'Carol Davis', class: 'english-11', grade: 94, attendance: 97, lastActive: '30 minutes ago' },
        { id: 4, name: 'David Wilson', class: 'biology-12', grade: 89, attendance: 92, lastActive: '3 hours ago' },
        { id: 5, name: 'Eva Brown', class: 'math-10', grade: 91, attendance: 90, lastActive: '1 hour ago' },
        { id: 6, name: 'Frank Miller', class: 'english-11', grade: 85, attendance: 85, lastActive: '5 hours ago' }
    ],
    tests: [],
    assignments: [],
    announcements: [],
    messages: []
};

// Initialize teacher features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTeacherFeatures();
    setupSidebarToggle();
    loadTeacherData();
});

// Initialize teacher-specific functionality
function initializeTeacherFeatures() {
    console.log('Teacher Features Initialized');
    
    // Setup interactive elements
    setupDragAndDrop();
    setupRealTimeUpdates();
    
    // Initialize demo data
    populateTeacherDemoData();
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

// Class management functions
function showClasses() {
    const modal = createClassesModal();
    document.body.appendChild(modal);
}

function createClassesModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">My Classes</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${TeacherState.classes.map(classData => `
                        <div class="border rounded-lg p-6 hover:shadow-lg transition-shadow">
                            <div class="flex justify-between items-start mb-4">
                                <h4 class="text-lg font-semibold text-gray-900">${classData.name}</h4>
                                <span class="text-xs px-2 py-1 rounded bg-blue-100 text-blue-800">
                                    ${classData.students} students
                                </span>
                            </div>
                            <p class="text-gray-600 mb-4">${classData.description}</p>
                            
                            <div class="space-y-2 mb-4">
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-500">Assignments:</span>
                                    <span class="font-medium">${classData.assignments}</span>
                                </div>
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-500">Tests:</span>
                                    <span class="font-medium">${classData.tests}</span>
                                </div>
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-500">Next class:</span>
                                    <span class="font-medium">${classData.nextClass}</span>
                                </div>
                            </div>
                            
                            <div class="flex gap-2">
                                <button onclick="viewClassDetails('${classData.id}')" class="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                                    View Details
                                </button>
                                <button onclick="manageClass('${classData.id}')" class="flex-1 bg-gray-600 text-white py-2 px-3 rounded text-sm hover:bg-gray-700 transition-colors">
                                    Manage
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    return modal;
}

function viewClassDetails(classId) {
    const classData = TeacherState.classes.find(c => c.id === classId);
    if (!classData) return;
    
    const classStudents = TeacherState.students.filter(s => s.class === classId);
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">${classData.name}</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Class Info -->
                    <div class="lg:col-span-1">
                        <div class="bg-gray-50 rounded-lg p-6">
                            <h4 class="text-lg font-semibold text-gray-900 mb-4">Class Information</h4>
                            <div class="space-y-3">
                                <div>
                                    <span class="text-sm text-gray-500">Subject:</span>
                                    <span class="font-medium ml-2">${classData.subject}</span>
                                </div>
                                <div>
                                    <span class="text-sm text-gray-500">Students:</span>
                                    <span class="font-medium ml-2">${classData.students}</span>
                                </div>
                                <div>
                                    <span class="text-sm text-gray-500">Next Class:</span>
                                    <span class="font-medium ml-2">${classData.nextClass}</span>
                                </div>
                                <div>
                                    <span class="text-sm text-gray-500">Assignments:</span>
                                    <span class="font-medium ml-2">${classData.assignments}</span>
                                </div>
                                <div>
                                    <span class="text-sm text-gray-500">Tests:</span>
                                    <span class="font-medium ml-2">${classData.tests}</span>
                                </div>
                            </div>
                            
                            <div class="mt-6 space-y-2">
                                <button onclick="createAssignmentForClass('${classId}')" class="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors">
                                    + New Assignment
                                </button>
                                <button onclick="createTestForClass('${classId}')" class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors">
                                    + New Test
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Student List -->
                    <div class="lg:col-span-2">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Students (${classStudents.length})</h4>
                        <div class="bg-white border rounded-lg overflow-hidden">
                            <table class="w-full">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attendance</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Active</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-200">
                                    ${classStudents.map(student => `
                                        <tr>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="flex items-center">
                                                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" alt="${student.name}" class="w-8 h-8 rounded-full mr-3">
                                                    <span class="text-sm font-medium text-gray-900">${student.name}</span>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="text-sm text-gray-900">${student.grade}%</span>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="text-sm text-gray-900">${student.attendance}%</span>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="text-sm text-gray-500">${student.lastActive}</span>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <button onclick="contactStudent(${student.id})" class="text-blue-600 hover:text-blue-700 text-sm">
                                                    Contact
                                                </button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function manageClass(classId) {
    showNotification(`Opening class management for ${classId}...`, 'info');
    // In a real application, this would navigate to a detailed class management page
}

// Test Builder Functions
function showTestBuilder() {
    const modal = createTestBuilderModal();
    document.body.appendChild(modal);
}

function createTestBuilderModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Test Builder</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <!-- Test Settings -->
                    <div class="lg:col-span-1">
                        <div class="bg-gray-50 rounded-lg p-4">
                            <h4 class="text-lg font-semibold text-gray-900 mb-4">Test Settings</h4>
                            
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Test Name</label>
                                    <input type="text" id="testName" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter test name">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                                    <select id="testSubject" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                        <option value="">Select Subject</option>
                                        <option value="math">Mathematics</option>
                                        <option value="english">English</option>
                                        <option value="biology">Biology</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Class</label>
                                    <select id="testClass" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                        <option value="">Select Class</option>
                                        ${TeacherState.classes.map(cls => `
                                            <option value="${cls.id}">${cls.name}</option>
                                        `).join('')}
                                    </select>
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Time Limit (minutes)</label>
                                    <input type="number" id="testTimeLimit" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="60" min="1">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Instructions</label>
                                    <textarea id="testInstructions" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-20" placeholder="Test instructions for students..."></textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Question Builder -->
                    <div class="lg:col-span-3">
                        <div class="mb-4">
                            <h4 class="text-lg font-semibold text-gray-900 mb-4">Questions</h4>
                            <div class="flex gap-2 mb-4">
                                <button onclick="addQuestion('multiple-choice')" class="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                                    + Multiple Choice
                                </button>
                                <button onclick="addQuestion('true-false')" class="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors">
                                    + True/False
                                </button>
                                <button onclick="addQuestion('short-answer')" class="bg-purple-600 text-white px-4 py-2 rounded text-sm hover:bg-purple-700 transition-colors">
                                    + Short Answer
                                </button>
                                <button onclick="addQuestion('essay')" class="bg-yellow-600 text-white px-4 py-2 rounded text-sm hover:bg-yellow-700 transition-colors">
                                    + Essay
                                </button>
                            </div>
                        </div>
                        
                        <div id="questionsContainer" class="question-builder border-2 border-dashed border-gray-300 rounded-lg p-6">
                            <div class="text-center text-gray-500">
                                <svg class="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                                </svg>
                                <p>Click the buttons above to add questions to your test</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="p-6 border-t">
                <div class="flex justify-between">
                    <button onclick="saveTestDraft()" class="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors">
                        Save Draft
                    </button>
                    <button onclick="publishTest()" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Publish Test
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setupDragAndDrop();
}

let questionCounter = 0;

function addQuestion(type) {
    questionCounter++;
    const container = document.getElementById('questionsContainer');
    
    let questionHTML = '';
    
    switch(type) {
        case 'multiple-choice':
            questionHTML = createMultipleChoiceQuestion(questionCounter);
            break;
        case 'true-false':
            questionHTML = createTrueFalseQuestion(questionCounter);
            break;
        case 'short-answer':
            questionHTML = createShortAnswerQuestion(questionCounter);
            break;
        case 'essay':
            questionHTML = createEssayQuestion(questionCounter);
            break;
    }
    
    if (container.children.length === 1 && container.children[0].classList.contains('text-center')) {
        container.innerHTML = '';
    }
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item bg-white border rounded-lg p-4 mb-4';
    questionDiv.innerHTML = questionHTML;
    
    container.appendChild(questionDiv);
    
    // Animate the new question
    anime({
        targets: questionDiv,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 500,
        easing: 'easeOutQuart'
    });
}

function createMultipleChoiceQuestion(id) {
    return `
        <div class="flex justify-between items-start mb-4">
            <h5 class="font-semibold text-gray-900">Question ${id} - Multiple Choice</h5>
            <button onclick="removeQuestion(this)" class="text-red-600 hover:text-red-700">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        </div>
        
        <div class="mb-4">
            <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter your question here..." rows="3"></textarea>
        </div>
        
        <div class="space-y-2 mb-4">
            <div class="flex items-center">
                <input type="radio" name="correct-${id}" value="0" class="mr-2">
                <input type="text" class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Option A">
            </div>
            <div class="flex items-center">
                <input type="radio" name="correct-${id}" value="1" class="mr-2">
                <input type="text" class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Option B">
            </div>
            <div class="flex items-center">
                <input type="radio" name="correct-${id}" value="2" class="mr-2">
                <input type="text" class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Option C">
            </div>
            <div class="flex items-center">
                <input type="radio" name="correct-${id}" value="3" class="mr-2">
                <input type="text" class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Option D">
            </div>
        </div>
        
        <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Points</label>
            <input type="number" class="w-20 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" value="1" min="1">
        </div>
    `;
}

function createTrueFalseQuestion(id) {
    return `
        <div class="flex justify-between items-start mb-4">
            <h5 class="font-semibold text-gray-900">Question ${id} - True/False</h5>
            <button onclick="removeQuestion(this)" class="text-red-600 hover:text-red-700">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        </div>
        
        <div class="mb-4">
            <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter your true/false statement here..." rows="2"></textarea>
        </div>
        
        <div class="space-y-2 mb-4">
            <label class="flex items-center">
                <input type="radio" name="correct-tf-${id}" value="true" class="mr-2">
                <span>True</span>
            </label>
            <label class="flex items-center">
                <input type="radio" name="correct-tf-${id}" value="false" class="mr-2">
                <span>False</span>
            </label>
        </div>
        
        <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Points</label>
            <input type="number" class="w-20 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" value="1" min="1">
        </div>
    `;
}

function createShortAnswerQuestion(id) {
    return `
        <div class="flex justify-between items-start mb-4">
            <h5 class="font-semibold text-gray-900">Question ${id} - Short Answer</h5>
            <button onclick="removeQuestion(this)" class="text-red-600 hover:text-red-700">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        </div>
        
        <div class="mb-4">
            <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter your question here..." rows="3"></textarea>
        </div>
        
        <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Expected Answer (for grading)</label>
            <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter the expected answer..." rows="2"></textarea>
        </div>
        
        <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Points</label>
            <input type="number" class="w-20 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" value="2" min="1">
        </div>
    `;
}

function createEssayQuestion(id) {
    return `
        <div class="flex justify-between items-start mb-4">
            <h5 class="font-semibold text-gray-900">Question ${id} - Essay</h5>
            <button onclick="removeQuestion(this)" class="text-red-600 hover:text-red-700">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        </div>
        
        <div class="mb-4">
            <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter your essay question here..." rows="4"></textarea>
        </div>
        
        <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Grading Rubric</label>
            <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter grading criteria..." rows="3"></textarea>
        </div>
        
        <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Points</label>
            <input type="number" class="w-20 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" value="10" min="1">
        </div>
    `;
}

function removeQuestion(button) {
    const questionDiv = button.closest('.question-item');
    
    anime({
        targets: questionDiv,
        opacity: 0,
        translateX: -50,
        duration: 300,
        easing: 'easeOutQuart',
        complete: () => {
            questionDiv.remove();
            
            // If no questions left, show placeholder
            const container = document.getElementById('questionsContainer');
            if (container.children.length === 0) {
                container.innerHTML = `
                    <div class="text-center text-gray-500">
                        <svg class="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                        </svg>
                        <p>Click the buttons above to add questions to your test</p>
                    </div>
                `;
            }
        }
    });
}

function saveTestDraft() {
    const testData = collectTestData();
    if (!testData) return;
    
    TeacherState.tests.push({
        ...testData,
        status: 'draft',
        createdAt: new Date()
    });
    
    showNotification('Test draft saved successfully!', 'success');
    saveTeacherData();
}

function publishTest() {
    const testData = collectTestData();
    if (!testData) return;
    
    TeacherState.tests.push({
        ...testData,
        status: 'published',
        publishedAt: new Date()
    });
    
    showNotification('Test published successfully!', 'success');
    saveTeacherData();
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

function collectTestData() {
    const testName = document.getElementById('testName')?.value;
    const testSubject = document.getElementById('testSubject')?.value;
    const testClass = document.getElementById('testClass')?.value;
    const testTimeLimit = document.getElementById('testTimeLimit')?.value;
    const testInstructions = document.getElementById('testInstructions')?.value;
    
    if (!testName || !testSubject || !testClass) {
        showNotification('Please fill in all required fields', 'error');
        return null;
    }
    
    const questions = [];
    const questionItems = document.querySelectorAll('.question-item');
    
    questionItems.forEach((item, index) => {
        const questionType = item.querySelector('h5').textContent.includes('Multiple Choice') ? 'multiple-choice' :
                           item.querySelector('h5').textContent.includes('True/False') ? 'true-false' :
                           item.querySelector('h5').textContent.includes('Short Answer') ? 'short-answer' : 'essay';
        
        const questionText = item.querySelector('textarea').value;
        const points = item.querySelector('input[type="number"]').value;
        
        let questionData = {
            type: questionType,
            question: questionText,
            points: parseInt(points)
        };
        
        if (questionType === 'multiple-choice') {
            const options = [];
            const optionInputs = item.querySelectorAll('input[type="text"]');
            optionInputs.forEach(input => options.push(input.value));
            
            const correctAnswer = item.querySelector('input[type="radio"]:checked')?.value;
            
            questionData.options = options;
            questionData.correctAnswer = parseInt(correctAnswer);
        } else if (questionType === 'true-false') {
            questionData.correctAnswer = item.querySelector('input[type="radio"]:checked')?.value;
        }
        
        questions.push(questionData);
    });
    
    return {
        name: testName,
        subject: testSubject,
        class: testClass,
        timeLimit: parseInt(testTimeLimit) || 60,
        instructions: testInstructions,
        questions: questions
    };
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
                ${TeacherState.assignments.length === 0 ? `
                    <div class="text-center py-12">
                        <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                        </svg>
                        <p class="text-gray-500">No assignments created yet</p>
                        <button onclick="createAssignment()" class="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                            Create First Assignment
                        </button>
                    </div>
                ` : TeacherState.assignments.map(assignment => `
                    <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div class="flex justify-between items-start mb-2">
                            <h4 class="text-lg font-semibold text-gray-900">${assignment.name}</h4>
                            <span class="text-xs px-2 py-1 rounded ${assignment.status === 'published' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}">
                                ${assignment.status}
                            </span>
                        </div>
                        <p class="text-gray-600 mb-2">${assignment.subject} • ${assignment.class}</p>
                        <p class="text-sm text-gray-500 mb-3">Due: ${new Date(assignment.dueDate).toLocaleDateString()}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-sm text-gray-500">${assignment.submissions || 0} submissions</span>
                            <div class="flex gap-2">
                                <button onclick="viewAssignment('${assignment.id}')" class="text-blue-600 hover:text-blue-700 text-sm">
                                    View
                                </button>
                                <button onclick="editAssignment('${assignment.id}')" class="text-green-600 hover:text-green-700 text-sm">
                                    Edit
                                </button>
                            </div>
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

function createAssignment() {
    const modal = createAssignmentBuilderModal();
    document.body.appendChild(modal);
}

function createAssignmentBuilderModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-4xl mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Create Assignment</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Assignment Name</label>
                            <input type="text" id="assignmentName" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter assignment name">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                            <select id="assignmentSubject" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                <option value="">Select Subject</option>
                                <option value="math">Mathematics</option>
                                <option value="english">English</option>
                                <option value="biology">Biology</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Class</label>
                            <select id="assignmentClass" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                <option value="">Select Class</option>
                                ${TeacherState.classes.map(cls => `
                                    <option value="${cls.id}">${cls.name}</option>
                                `).join('')}
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                            <input type="date" id="assignmentDueDate" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        </div>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Assignment Description</label>
                        <textarea id="assignmentDescription" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-24" placeholder="Describe the assignment requirements..."></textarea>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Instructions</label>
                        <textarea id="assignmentInstructions" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-20" placeholder="Provide detailed instructions for students..."></textarea>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Upload Resources (Optional)</label>
                        <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                            <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                            </svg>
                            <p class="text-gray-500">Drag and drop files here, or click to browse</p>
                            <input type="file" multiple class="hidden">
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="p-6 border-t">
                <div class="flex justify-between">
                    <button onclick="saveAssignmentDraft()" class="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors">
                        Save Draft
                    </button>
                    <button onclick="publishAssignment()" class="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
                        Publish Assignment
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function saveAssignmentDraft() {
    const assignmentData = collectAssignmentData();
    if (!assignmentData) return;
    
    TeacherState.assignments.push({
        ...assignmentData,
        id: Date.now().toString(),
        status: 'draft',
        createdAt: new Date()
    });
    
    showNotification('Assignment draft saved successfully!', 'success');
    saveTeacherData();
}

function publishAssignment() {
    const assignmentData = collectAssignmentData();
    if (!assignmentData) return;
    
    TeacherState.assignments.push({
        ...assignmentData,
        id: Date.now().toString(),
        status: 'published',
        publishedAt: new Date()
    });
    
    showNotification('Assignment published successfully!', 'success');
    saveTeacherData();
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

function collectAssignmentData() {
    const name = document.getElementById('assignmentName')?.value;
    const subject = document.getElementById('assignmentSubject')?.value;
    const classId = document.getElementById('assignmentClass')?.value;
    const dueDate = document.getElementById('assignmentDueDate')?.value;
    const description = document.getElementById('assignmentDescription')?.value;
    const instructions = document.getElementById('assignmentInstructions')?.value;
    
    if (!name || !subject || !classId || !dueDate) {
        showNotification('Please fill in all required fields', 'error');
        return null;
    }
    
    const classData = TeacherState.classes.find(c => c.id === classId);
    
    return {
        name,
        subject,
        class: classData.name,
        dueDate,
        description,
        instructions,
        submissions: 0
    };
}

// Drag and drop functionality
function setupDragAndDrop() {
    const dropZones = document.querySelectorAll('.border-dashed');
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });
        
        zone.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
        });
        
        zone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            showNotification('File upload feature would be implemented here', 'info');
        });
    });
}

// Student progress functions
function showStudentProgress() {
    const modal = createStudentProgressModal();
    document.body.appendChild(modal);
}

function createStudentProgressModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-6xl h-5/6 mx-4 flex flex-col">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Student Progress</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Progress Overview -->
                    <div class="lg:col-span-1">
                        <div class="bg-gray-50 rounded-lg p-6">
                            <h4 class="text-lg font-semibold text-gray-900 mb-4">Class Performance</h4>
                            <div class="space-y-4">
                                <div class="text-center">
                                    <div class="text-3xl font-bold text-blue-600 mb-1">89.2%</div>
                                    <div class="text-sm text-gray-500">Average Grade</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-3xl font-bold text-green-600 mb-1">92%</div>
                                    <div class="text-sm text-gray-500">Attendance Rate</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-3xl font-bold text-purple-600 mb-1">127</div>
                                    <div class="text-sm text-gray-500">Active Students</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white border rounded-lg p-6 mt-6">
                            <h4 class="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h4>
                            <div class="space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600">Assignments Submitted:</span>
                                    <span class="font-medium">342</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600">Tests Completed:</span>
                                    <span class="font-medium">156</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600">Average Completion:</span>
                                    <span class="font-medium">87%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Student List with Progress -->
                    <div class="lg:col-span-2">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Individual Progress</h4>
                        <div class="bg-white border rounded-lg overflow-hidden">
                            <table class="w-full">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attendance</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Progress</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-200">
                                    ${TeacherState.students.map(student => `
                                        <tr>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="flex items-center">
                                                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" alt="${student.name}" class="w-8 h-8 rounded-full mr-3">
                                                    <span class="text-sm font-medium text-gray-900">${student.name}</span>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="text-sm text-gray-900">${student.grade}%</span>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="text-sm text-gray-900">${student.attendance}%</span>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="w-full bg-gray-200 rounded-full h-2">
                                                    <div class="bg-blue-600 h-2 rounded-full" style="width: ${student.grade}%"></div>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="text-xs px-2 py-1 rounded ${student.grade >= 90 ? 'bg-green-100 text-green-800' : student.grade >= 80 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}">
                                                    ${student.grade >= 90 ? 'Excellent' : student.grade >= 80 ? 'Good' : 'Needs Improvement'}
                                                </span>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Live session functions
function showLiveSessions() {
    const modal = createLiveSessionsModal();
    document.body.appendChild(modal);
}

function createLiveSessionsModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Live Sessions</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div class="border rounded-lg p-6">
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Schedule New Session</h4>
                    
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Session Title</label>
                            <input type="text" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter session title">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Class</label>
                            <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                <option value="">Select Class</option>
                                ${TeacherState.classes.map(cls => `
                                    <option value="${cls.id}">${cls.name}</option>
                                `).join('')}
                            </select>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                <input type="date" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Time</label>
                                <input type="time" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500 h-20" placeholder="Describe what will be covered in this session..."></textarea>
                        </div>
                        
                        <button onclick="scheduleSession()" class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                            Schedule Session
                        </button>
                    </div>
                </div>
                
                <div class="border rounded-lg p-6">
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Start Instant Session</h4>
                    
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Session Title</label>
                            <input type="text" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" placeholder="Enter session title">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Class</label>
                            <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                <option value="">Select Class</option>
                                ${TeacherState.classes.map(cls => `
                                    <option value="${cls.id}">${cls.name}</option>
                                `).join('')}
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Session Type</label>
                            <select class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                                <option value="lecture">Lecture</option>
                                <option value="discussion">Discussion</option>
                                <option value="qa">Q&A Session</option>
                                <option value="review">Review Session</option>
                            </select>
                        </div>
                        
                        <button onclick="startInstantSession()" class="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors">
                            Start Session Now
                        </button>
                    </div>
                </div>
            </div>
            
            <div>
                <h4 class="text-lg font-semibold text-gray-900 mb-4">Upcoming Sessions</h4>
                <div class="space-y-3">
                    <div class="border rounded-lg p-4">
                        <div class="flex justify-between items-start">
                            <div>
                                <h5 class="font-semibold text-gray-900">Mathematics Review Session</h5>
                                <p class="text-sm text-gray-600">Grade 10 • Tomorrow 2:00 PM</p>
                                <p class="text-xs text-gray-500">Preparing for upcoming algebra test</p>
                            </div>
                            <div class="flex gap-2">
                                <button onclick="editSession()" class="text-blue-600 hover:text-blue-700 text-sm">Edit</button>
                                <button onclick="cancelSession()" class="text-red-600 hover:text-red-700 text-sm">Cancel</button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="border rounded-lg p-4">
                        <div class="flex justify-between items-start">
                            <div>
                                <h5 class="font-semibold text-gray-900">English Literature Discussion</h5>
                                <p class="text-sm text-gray-600">Grade 11 • Friday 3:00 PM</p>
                                <p class="text-xs text-gray-500">Discussing themes in modern literature</p>
                            </div>
                            <div class="flex gap-2">
                                <button onclick="editSession()" class="text-blue-600 hover:text-blue-700 text-sm">Edit</button>
                                <button onclick="cancelSession()" class="text-red-600 hover:text-red-700 text-sm">Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <button onclick="this.closest('.fixed').remove()" class="mt-6 w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function scheduleSession() {
    showNotification('Live session scheduled successfully!', 'success');
}

function startInstantSession() {
    showNotification('Starting live session...', 'info');
    
    setTimeout(() => {
        showNotification('Live session would open here with video conferencing tools', 'success');
    }, 1000);
}

// Message functions
function showMessages() {
    const modal = createMessagesModal();
    document.body.appendChild(modal);
}

function createMessagesModal() {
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
                    <div class="p-4 hover:bg-gray-50 cursor-pointer border-b">
                        <div class="flex items-center">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="Parent" class="w-10 h-10 rounded-full mr-3">
                            <div class="flex-1">
                                <h4 class="font-semibold text-gray-900 text-sm">Sarah's Mom</h4>
                                <p class="text-xs text-gray-500">Regarding progress report</p>
                                <p class="text-xs text-gray-400">2 hours ago</p>
                            </div>
                            <div class="w-2 h-2 bg-blue-600 rounded-full"></div>
                        </div>
                    </div>
                    
                    <div class="p-4 hover:bg-gray-50 cursor-pointer border-b">
                        <div class="flex items-center">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="Student" class="w-10 h-10 rounded-full mr-3">
                            <div class="flex-1">
                                <h4 class="font-semibold text-gray-900 text-sm">Alice Johnson</h4>
                                <p class="text-xs text-gray-500">Question about assignment</p>
                                <p class="text-xs text-gray-400">1 day ago</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Message Content -->
            <div class="flex-1 flex flex-col">
                <div class="p-4 border-b">
                    <h4 class="font-semibold text-gray-900">Sarah's Mom</h4>
                </div>
                
                <div class="flex-1 p-4 overflow-y-auto">
                    <div class="space-y-4">
                        <div class="flex">
                            <div class="bg-gray-100 rounded-lg p-3 max-w-xs">
                                <p class="text-sm text-gray-900">Hello, I wanted to ask about Sarah's recent performance in math class.</p>
                            </div>
                        </div>
                        
                        <div class="flex justify-end">
                            <div class="bg-blue-600 text-white rounded-lg p-3 max-w-xs">
                                <p class="text-sm">Hello! Sarah is doing well overall. Her recent test score was 87%. Would you like to schedule a meeting to discuss her progress in detail?</p>
                            </div>
                        </div>
                        
                        <div class="flex">
                            <div class="bg-gray-100 rounded-lg p-3 max-w-xs">
                                <p class="text-sm text-gray-900">That would be great. When would be a good time for you?</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="p-4 border-t">
                    <div class="flex gap-2">
                        <input type="text" placeholder="Type your message..." class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                        <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Send</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function contactStudent(studentId) {
    const student = TeacherState.students.find(s => s.id === studentId);
    if (student) {
        showMessages();
        showNotification(`Opening message thread with ${student.name}`, 'info');
    }
}

// Quick action functions
function createTest() {
    showTestBuilder();
}

function createAssignmentForClass(classId) {
    createAssignment();
    showNotification(`Creating assignment for ${classId}`, 'info');
}

function createTestForClass(classId) {
    showTestBuilder();
    showNotification(`Creating test for ${classId}`, 'info');
}

function scheduleSession() {
    showLiveSessions();
}

function sendAnnouncement() {
    const modal = createAnnouncementModal();
    document.body.appendChild(modal);
}

function createAnnouncementModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-2xl w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Send Announcement</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Target Classes</label>
                    <div class="space-y-2">
                        ${TeacherState.classes.map(cls => `
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2">
                                <span>${cls.name}</span>
                            </label>
                        `).join('')}
                    </div>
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
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Cancel
                </button>
                <button onclick="sendAnnouncementToStudents()" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Send Announcement
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function sendAnnouncementsToStudents() {
    showNotification('Announcement sent to selected classes!', 'success');
    
    // Close modal
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// Data management functions
function loadTeacherData() {
    const savedData = localStorage.getItem('akAnousTeacherData');
    if (savedData) {
        const data = JSON.parse(savedData);
        Object.assign(TeacherState, data);
    }
}

function saveTeacherData() {
    localStorage.setItem('akAnousTeacherData', JSON.stringify(TeacherState));
}

// Real-time updates
function setupRealTimeUpdates() {
    // Simulate real-time activity updates
    setInterval(() => {
        if (Math.random() > 0.95) {
            // Randomly update student activity
            const randomStudent = TeacherState.students[Math.floor(Math.random() * TeacherState.students.length)];
            randomStudent.lastActive = 'Just now';
            
            // Update UI if on student progress page
            const progressModal = document.querySelector('.fixed.inset-0');
            if (progressModal && progressModal.textContent.includes('Student Progress')) {
                // Refresh the modal content
                showStudentProgress();
            }
        }
    }, 30000);
}

// Populate demo data
function populateTeacherDemoData() {
    if (TeacherState.tests.length === 0) {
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
            },
            {
                id: '2',
                name: 'Grammar Assessment',
                subject: 'english',
                class: 'English Literature - Grade 11',
                questions: 15,
                timeLimit: 45,
                status: 'draft',
                createdAt: new Date(Date.now() - 172800000)
            }
        ];
    }
    
    if (TeacherState.assignments.length === 0) {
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
            },
            {
                id: '2',
                name: 'Literature Analysis Essay',
                subject: 'english',
                class: 'English Literature - Grade 11',
                dueDate: new Date(Date.now() + 172800000),
                status: 'published',
                submissions: 18,
                publishedAt: new Date(Date.now() - 43200000)
            }
        ];
    }
}

// Export functions for global access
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