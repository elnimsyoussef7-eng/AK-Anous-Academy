// AK-Anous Academy - Main JavaScript File
// Comprehensive platform functionality with interactive features

// Global state management
const AppState = {
    currentUser: null,
    isLoggedIn: false,
    currentPage: 'landing',
    courses: {
        math: { progress: 0, name: 'Mathematics' },
        english: { progress: 0, name: 'English' },
        biology: { progress: 0, name: 'Biology' }
    },
    achievements: []
};

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupScrollAnimations();
    setupTypedText();
    setupFormHandlers();
    loadUserProgress();
});

// Application initialization
function initializeApp() {
    console.log('AK-Anous Academy Platform Initialized');
    
    // Check for existing user session
    const savedUser = localStorage.getItem('akAnousUser');
    if (savedUser) {
        AppState.currentUser = JSON.parse(savedUser);
        AppState.isLoggedIn = true;
        updateNavigation();
    }
    
    // Initialize progress animations
    animateProgressRings();
    
    // Setup demo interactions
    setupDemoFeatures();
}

// Typed text animation for hero section
function setupTypedText() {
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'AI-Powered Learning',
                'Interactive Education',
                'Personalized Tutoring',
                'Academic Excellence'
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Scroll-triggered animations
function setupScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Form handlers for authentication
function setupFormHandlers() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }
}

// Login handler
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email') || event.target.querySelector('input[type="email"]').value;
    const password = formData.get('password') || event.target.querySelector('input[type="password"]').value;
    
    // Simulate authentication
    const mockUser = {
        id: 1,
        email: email,
        name: 'Demo Student',
        type: 'student',
        joinDate: new Date().toISOString()
    };
    
    AppState.currentUser = mockUser;
    AppState.isLoggedIn = true;
    localStorage.setItem('akAnousUser', JSON.stringify(mockUser));
    
    hideLoginModal();
    updateNavigation();
    showNotification('Welcome to AK-Anous Academy!', 'success');
    
    // Redirect to dashboard after short delay
    setTimeout(() => {
        window.location.href = 'student-dashboard.html';
    }, 1500);
}

// Registration handler
function handleRegistration(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const userData = {
        name: formData.get('name') || event.target.querySelector('input[type="text"]').value,
        email: formData.get('email') || event.target.querySelector('input[type="email"]').value,
        type: formData.get('type') || event.target.querySelector('select').value,
        password: formData.get('password') || event.target.querySelector('input[type="password"]').value
    };
    
    // Simulate registration
    const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        type: userData.type,
        joinDate: new Date().toISOString()
    };
    
    AppState.currentUser = newUser;
    AppState.isLoggedIn = true;
    localStorage.setItem('akAnousUser', JSON.stringify(newUser));
    
    hideRegisterModal();
    updateNavigation();
    showNotification('Registration successful! Welcome to AK-Anous Academy!', 'success');
    
    // Redirect to appropriate dashboard
    setTimeout(() => {
        switch(userData.type) {
            case 'student':
                window.location.href = 'student-dashboard.html';
                break;
            case 'parent':
                window.location.href = 'parent-portal.html';
                break;
            case 'teacher':
                window.location.href = 'teacher-dashboard.html';
                break;
            default:
                window.location.href = 'student-dashboard.html';
        }
    }, 1500);
}

// Navigation updates
function updateNavigation() {
    const navContainer = document.querySelector('nav .flex.items-center.space-x-8');
    if (!navContainer) return;
    
    if (AppState.isLoggedIn) {
        const userType = AppState.currentUser?.type || 'student';
        let dashboardUrl = 'student-dashboard.html';
        
        switch(userType) {
            case 'parent':
                dashboardUrl = 'parent-portal.html';
                break;
            case 'teacher':
                dashboardUrl = 'teacher-dashboard.html';
                break;
            case 'admin':
                dashboardUrl = 'admin-panel.html';
                break;
        }
        
        navContainer.innerHTML = `
            <a href="#courses" class="text-gray-700 hover:text-blue-600 font-medium">Courses</a>
            <a href="#features" class="text-gray-700 hover:text-blue-600 font-medium">Features</a>
            <a href="#pricing" class="text-gray-700 hover:text-blue-600 font-medium">Pricing</a>
            <a href="${dashboardUrl}" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Dashboard</a>
            <button onclick="handleLogout()" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">Logout</button>
        `;
    }
}

// Logout handler
function handleLogout() {
    AppState.currentUser = null;
    AppState.isLoggedIn = false;
    localStorage.removeItem('akAnousUser');
    updateNavigation();
    showNotification('Logged out successfully', 'info');
}

// Progress ring animations
function animateProgressRings() {
    const progressRings = document.querySelectorAll('.progress-ring circle:last-child');
    
    progressRings.forEach((ring, index) => {
        const progress = [75, 78, 45][index] || 0;
        const circumference = 2 * Math.PI * 15.915;
        const offset = circumference - (progress / 100) * circumference;
        
        anime({
            targets: ring,
            strokeDashoffset: [circumference, offset],
            duration: 2000,
            delay: index * 200,
            easing: 'easeOutQuart'
        });
    });
}

// Modal management
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function hideLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function showRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function hideRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// Course preview functionality
function showCoursePreview(subject) {
    const courseData = {
        math: {
            title: 'Mathematics Course',
            description: 'Master algebra, geometry, calculus, and statistics with our comprehensive curriculum.',
            modules: ['Algebra Fundamentals', 'Geometric Principles', 'Calculus Basics', 'Statistics & Probability'],
            duration: '12 weeks',
            difficulty: 'Intermediate'
        },
        english: {
            title: 'English Course',
            description: 'Develop critical reading, writing, and analytical skills through literature and composition.',
            modules: ['Literature Analysis', 'Grammar & Style', 'Creative Writing', 'Critical Reading'],
            duration: '10 weeks',
            difficulty: 'Beginner to Advanced'
        },
        biology: {
            title: 'Biology Course',
            description: 'Explore life sciences through molecular biology, genetics, ecology, and anatomy.',
            modules: ['Cell Biology', 'Genetics', 'Ecology', 'Human Anatomy'],
            duration: '14 weeks',
            difficulty: 'Intermediate'
        }
    };
    
    const course = courseData[subject];
    if (!course) return;
    
    const modal = createCourseModal(course);
    document.body.appendChild(modal);
    
    // Auto-remove modal after 5 seconds
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 5000);
}

function createCourseModal(course) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-2xl w-full mx-4">
            <h3 class="text-3xl font-bold text-gray-900 mb-4">${course.title}</h3>
            <p class="text-gray-600 mb-6">${course.description}</p>
            
            <div class="mb-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Course Modules:</h4>
                <div class="grid grid-cols-2 gap-2">
                    ${course.modules.map(module => `
                        <div class="bg-blue-50 text-blue-800 px-3 py-2 rounded-lg text-sm font-medium">
                            ${module}
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="flex justify-between items-center mb-6">
                <div class="text-sm text-gray-600">
                    <span class="font-semibold">Duration:</span> ${course.duration}
                </div>
                <div class="text-sm text-gray-600">
                    <span class="font-semibold">Level:</span> ${course.difficulty}
                </div>
            </div>
            
            <div class="flex gap-4">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Close
                </button>
                <button onclick="enrollInCourse('${course.title}')" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Enroll Now
                </button>
            </div>
        </div>
    `;
    
    return modal;
}

function enrollInCourse(courseTitle) {
    showNotification(`Enrolling in ${courseTitle}...`, 'info');
    
    // Simulate enrollment process
    setTimeout(() => {
        showNotification('Successfully enrolled! Redirecting to dashboard...', 'success');
        setTimeout(() => {
            window.location.href = 'student-dashboard.html';
        }, 1500);
    }, 1000);
}

// Demo features
function setupDemoFeatures() {
    // AI Chat demo
    window.demoAIChat = function() {
        const chatDemo = createAIChatDemo();
        document.body.appendChild(chatDemo);
    };
    
    // Session demo
    window.showSessionDemo = function() {
        showNotification('Live session demo starting...', 'info');
        setTimeout(() => {
            showNotification('Session demo would open here with video conferencing', 'success');
        }, 1000);
    };
    
    // Progress demo
    window.showProgressDemo = function() {
        const progressDemo = createProgressDemo();
        document.body.appendChild(progressDemo);
    };
    
    // Test demo
    window.showTestDemo = function() {
        const testDemo = createTestDemo();
        document.body.appendChild(testDemo);
    };
    
    // Parent demo
    window.showParentDemo = function() {
        showNotification('Opening parent portal demo...', 'info');
        setTimeout(() => {
            window.location.href = 'parent-portal.html';
        }, 1000);
    };
    
    // Mobile demo
    window.showMobileDemo = function() {
        showNotification('Mobile features demo activated', 'info');
        setTimeout(() => {
            showNotification('Platform is fully responsive and mobile-optimized!', 'success');
        }, 1000);
    };
}

function createAIChatDemo() {
    const chatContainer = document.createElement('div');
    chatContainer.className = 'fixed bottom-4 right-4 w-80 h-96 bg-white rounded-lg shadow-2xl z-50 flex flex-col';
    chatContainer.innerHTML = `
        <div class="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <h4 class="font-semibold">AI Tutor</h4>
            <button onclick="this.closest('.fixed').remove()" class="text-white hover:text-gray-200">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        </div>
        <div class="flex-1 p-4 overflow-y-auto">
            <div class="mb-4">
                <div class="bg-gray-100 rounded-lg p-3 mb-2">
                    <p class="text-sm text-gray-800">Hello! I'm your AI tutor. How can I help you today?</p>
                </div>
                <div class="bg-blue-100 rounded-lg p-3 ml-8">
                    <p class="text-sm text-blue-800">Can you help me solve x² + 5x - 6 = 0?</p>
                </div>
                <div class="bg-gray-100 rounded-lg p-3 mb-2">
                    <p class="text-sm text-gray-800">I'll help you solve this quadratic equation!</p>
                    <p class="text-sm text-gray-800 mt-2">x² + 5x - 6 = 0</p>
                    <p class="text-sm text-gray-800">Using the quadratic formula: x = (-b ± √(b²-4ac))/2a</p>
                    <p class="text-sm text-gray-800 mt-2">a=1, b=5, c=-6</p>
                    <p class="text-sm text-gray-800">x = (-5 ± √(25+24))/2 = (-5 ± √49)/2 = (-5 ± 7)/2</p>
                    <p class="text-sm text-gray-800 mt-2">Solutions: x = 1 or x = -6</p>
                </div>
            </div>
        </div>
        <div class="p-4 border-t">
            <div class="flex gap-2">
                <input type="text" placeholder="Ask me anything..." class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Send</button>
            </div>
        </div>
    `;
    
    return chatContainer;
}

function createProgressDemo() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Learning Progress Analytics</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div class="text-center">
                    <div class="w-24 h-24 mx-auto mb-2">
                        <svg class="progress-ring w-full h-full" viewBox="0 0 42 42">
                            <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#e5e7eb" stroke-width="3"/>
                            <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#3b82f6" stroke-width="3" stroke-dasharray="65 35"/>
                        </svg>
                    </div>
                    <h4 class="font-semibold text-gray-900">Mathematics</h4>
                    <p class="text-sm text-gray-600">65% Complete</p>
                </div>
                
                <div class="text-center">
                    <div class="w-24 h-24 mx-auto mb-2">
                        <svg class="progress-ring w-full h-full" viewBox="0 0 42 42">
                            <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#e5e7eb" stroke-width="3"/>
                            <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="78 22"/>
                        </svg>
                    </div>
                    <h4 class="font-semibold text-gray-900">English</h4>
                    <p class="text-sm text-gray-600">78% Complete</p>
                </div>
                
                <div class="text-center">
                    <div class="w-24 h-24 mx-auto mb-2">
                        <svg class="progress-ring w-full h-full" viewBox="0 0 42 42">
                            <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#e5e7eb" stroke-width="3"/>
                            <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#22c55e" stroke-width="3" stroke-dasharray="45 55"/>
                        </svg>
                    </div>
                    <h4 class="font-semibold text-gray-900">Biology</h4>
                    <p class="text-sm text-gray-600">45% Complete</p>
                </div>
            </div>
            
            <div class="mb-6">
                <h4 class="font-semibold text-gray-900 mb-3">Recent Achievements</h4>
                <div class="space-y-2">
                    <div class="flex items-center p-3 bg-green-50 rounded-lg">
                        <svg class="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <div>
                            <p class="font-semibold text-gray-900">Math Whiz</p>
                            <p class="text-sm text-gray-600">Scored 95% on Algebra test</p>
                        </div>
                    </div>
                    
                    <div class="flex items-center p-3 bg-blue-50 rounded-lg">
                        <svg class="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                        </svg>
                        <div>
                            <p class="font-semibold text-gray-900">Reading Streak</p>
                            <p class="text-sm text-gray-600">7 days of continuous reading</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <button onclick="this.closest('.fixed').remove()" class="w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
                Close
            </button>
        </div>
    `;
    
    return modal;
}

function createTestDemo() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-2xl w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Interactive Test Demo</h3>
            
            <div class="mb-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-4">Sample Question:</h4>
                <p class="text-gray-700 mb-4">What is the derivative of f(x) = x² + 3x - 2?</p>
                
                <div class="space-y-3">
                    <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="answer" value="a" class="mr-3">
                        <span>A) 2x + 3</span>
                    </label>
                    <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="answer" value="b" class="mr-3">
                        <span>B) x² + 3</span>
                    </label>
                    <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="answer" value="c" class="mr-3">
                        <span>C) 2x - 3</span>
                    </label>
                    <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="answer" value="d" class="mr-3">
                        <span>D) x + 3</span>
                    </label>
                </div>
            </div>
            
            <div class="flex gap-4">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    Close
                </button>
                <button onclick="submitTestAnswer()" class="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Submit Answer
                </button>
            </div>
        </div>
    `;
    
    return modal;
}

function submitTestAnswer() {
    const selectedAnswer = document.querySelector('input[name="answer"]:checked');
    if (!selectedAnswer) {
        showNotification('Please select an answer', 'warning');
        return;
    }
    
    const isCorrect = selectedAnswer.value === 'a';
    const message = isCorrect ? 
        'Correct! The derivative of x² + 3x - 2 is indeed 2x + 3' : 
        'Incorrect. The correct answer is A) 2x + 3';
    
    showNotification(message, isCorrect ? 'success' : 'error');
    
    setTimeout(() => {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) modal.remove();
    }, 2000);
}

// Utility functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function selectPlan(planType) {
    showNotification(`Selected ${planType} plan. Redirecting to registration...`, 'info');
    setTimeout(() => {
        showRegisterModal();
    }, 1000);
}

function loadUserProgress() {
    // Simulate loading user progress from localStorage
    const savedProgress = localStorage.getItem('akAnousProgress');
    if (savedProgress) {
        AppState.courses = JSON.parse(savedProgress);
    }
}

function saveUserProgress() {
    localStorage.setItem('akAnousProgress', JSON.stringify(AppState.courses));
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        warning: 'bg-yellow-500',
        info: 'bg-blue-500'
    };
    
    notification.className = `fixed top-20 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Slide out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    const modals = ['loginModal', 'registerModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (modal && !modal.classList.contains('hidden') && event.target === modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Escape key closes modals
    if (event.key === 'Escape') {
        hideLoginModal();
        hideRegisterModal();
        
        // Close any custom modals
        const customModals = document.querySelectorAll('.fixed.inset-0');
        customModals.forEach(modal => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        });
    }
});

// Export functions for global access
window.showLoginModal = showLoginModal;
window.hideLoginModal = hideLoginModal;
window.showRegisterModal = showRegisterModal;
window.hideRegisterModal = hideRegisterModal;
window.showCoursePreview = showCoursePreview;
window.selectPlan = selectPlan;
window.scrollToSection = scrollToSection;
window.AppState = AppState;