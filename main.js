// main.js

// 🚨 الجزء 1: إعداد Firebase والـ API
// نستخدم مكتبات Firebase الحديثة (V9+)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";

// متغيرات عالمية لتخزين مرجع Firebase
let db;
let auth;

/**
 * يقوم بتهيئة Firebase والاتصال بقاعدة البيانات.
 */
async function initializeBackend() {
    console.log("Initializing Firebase Backend...");
    
    // 💡 تكوين Firebase الحقيقي الذي أرسلته 💡
    const firebaseConfig = {
        apiKey: "AIzaSyA4gckd0LcDx7hpEprfbv5UIwUKOgW9KF8",
        authDomain: "ak-anous-academy.firebaseapp.com",
        projectId: "ak-anous-academy",
        storageBucket: "ak-anous-academy.firebasestorage.app",
        messagingSenderId: "777760000629",
        appId: "1:777760000629:web:d51541a035ec730bb0063c",
        measurementId: "G-FH4NCGD4GP"
    };
    
    try {
        const app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        db = getFirestore(app);
        
        // تسجيل الدخول بشكل مجهول (لأغراض العرض والوصول للبيانات العامة)
        await signInAnonymously(auth);
        console.log("Firebase initialized and signed in anonymously.");

        // إتاحة الكيانات عالميًا
        window.db = db;
        window.auth = auth;
        window.collection = collection;
        window.getDocs = getDocs;

    } catch (error) {
        console.error("Firebase initialization or sign-in failed:", error);
        showNotification("Error: Backend connection failed. Check console for details.", 'error');
    }
}

// ----------------------------------------------------------------------

// 🔔 الجزء 2: وظيفة الإشعارات العامة (General Notifications Function)

/**
 * يعرض إشعاراً مؤقتاً للمستخدم في زاوية الشاشة.
 * (الكود لم يتغير عن آخر نسخة تم تعديلها)
 * @param {string} message - نص الإشعار.
 * @param {('success'|'error'|'info'|'warning')} type - نوع الإشعار لتحديد اللون.
 */
function showNotification(message, type = 'info') {
    const colorMap = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500'
    };
    
    const iconMap = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };

    const notificationDiv = document.createElement('div');
    // استخدم Tailwind classes لتحريك الإشعار من اليمين
    notificationDiv.className = `fixed bottom-4 right-4 p-4 rounded-lg shadow-xl text-white z-50 transition-transform duration-500 transform translate-x-full ${colorMap[type] || colorMap.info}`;
    notificationDiv.innerHTML = `<div class="flex items-center">
        <span class="mr-3 text-xl">${iconMap[type] || iconMap.info}</span>
        <span class="font-medium">${message}</span>
    </div>`;

    document.body.appendChild(notificationDiv);

    // Slide in animation
    setTimeout(() => {
        notificationDiv.classList.remove('translate-x-full');
    }, 100);

    // Slide out animation and removal
    setTimeout(() => {
        notificationDiv.classList.add('translate-x-full');
        // Remove element after transition completes
        notificationDiv.addEventListener('transitionend', () => {
            notificationDiv.remove();
        });
    }, 4000);
}

// ----------------------------------------------------------------------

// 🚀 الجزء 3: الإطلاق (Initialization)
// ملاحظة: يتم استدعاء initializeBackend() الآن مباشرة من ملفات HTML عبر وسم <script type="module">
// لذلك نحتاج لضمان أن الدالة يتم استدعاؤها عالميًا.
window.initializeBackend = initializeBackend;
window.showNotification = showNotification;