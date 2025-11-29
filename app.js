// Global state
let currentCourseId = null;
let currentLevelNumber = null;
let currentUser = null;
let enrolledCourses = {};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    currentUser = JSON.parse(localStorage.getItem('designlearnUser'));
    enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses')) || {};
    updateAuthUI();
    renderCoursesGrid();
    clearAuthErrors();
    
    // Navigation listeners
    document.getElementById('loginBtn').addEventListener('click', openAuthModal);
    document.getElementById('menuToggle').addEventListener('click', toggleMenu);
    document.getElementById('userProfileBtn').addEventListener('click', toggleUserMenu);
    
    // Nav menu link listeners
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = link.getAttribute('data-view');
            if (view) {
                showView(view);
                document.getElementById('navMenu').classList.remove('active');
            }
        });
    });
    
    // Contact link listener
    document.querySelector('.contact-link').addEventListener('click', (e) => {
        e.preventDefault();
        showContactInfo();
    });
    
    // Dropdown menu listeners
    document.querySelectorAll('.dropdown-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            handleDropdownAction(action);
        });
    });
    
    // Auth form handlers
    document.getElementById('signinForm').addEventListener('submit', handleSignin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    
    // Hero button listener
    document.querySelector('.view-courses-btn')?.addEventListener('click', () => {
        showView('courses');
    });
    
    // Back buttons
    document.querySelector('.back-to-courses')?.addEventListener('click', () => {
        showView('courses');
    });
    
    document.querySelectorAll('.back-to-detail').forEach(btn => {
        btn.addEventListener('click', () => {
            showView('courseDetail');
        });
    });
    
    // Payment modal buttons
    document.querySelector('.close-payment-overlay')?.addEventListener('click', closePaymentModal);
    document.querySelector('.close-payment-btn')?.addEventListener('click', closePaymentModal);
    document.querySelector('.show-qris-btn')?.addEventListener('click', showQRIS);
    document.querySelector('.show-bank-btn')?.addEventListener('click', showBankTransfer);
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const userMenu = document.getElementById('userMenuContainer');
        if (userMenu && !userMenu.contains(e.target)) {
            closeUserDropdownMenu();
        }
    });
    
    // Close modals on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAuthModal();
            closePaymentModal();
            closeUserDropdownMenu();
        }
    });
}

// ==================== VIEW MANAGEMENT ====================
function showView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    
    // Close menus
    document.getElementById('navMenu').classList.remove('active');
    
    // Show selected view
    if (viewName === 'home') {
        document.getElementById('homeView').classList.add('active');
    } else if (viewName === 'courses') {
        document.getElementById('coursesView').classList.add('active');
        renderCoursesGrid();
    } else if (viewName === 'courseDetail' && currentCourseId) {
        document.getElementById('courseDetailView').classList.add('active');
        renderCourseDetail();
    } else if (viewName === 'quiz' && currentCourseId && currentLevelNumber) {
        document.getElementById('quizView').classList.add('active');
        renderQuiz();
    } else if (viewName === 'caseStudy' && currentCourseId && currentLevelNumber) {
        document.getElementById('caseStudyView').classList.add('active');
        renderCaseStudy();
    } else if (viewName === 'dashboard') {
        if (!currentUser) {
            alert('Silakan login terlebih dahulu');
            openAuthModal();
            return;
        }
        document.getElementById('dashboardView').classList.add('active');
        renderDashboard();
    }
    
    window.scrollTo(0, 0);
}

// ==================== COURSES GRID ====================
function renderCoursesGrid() {
    const grid = document.getElementById('coursesGrid');
    grid.innerHTML = '';
    
    coursesData.forEach(course => {
        const isEnrolled = currentUser && enrolledCourses[currentUser.email]?.includes(course.id);
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-info">
                <span class="course-level">${course.level}</span>
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-meta">
                    <span class="rating">★ ${course.rating} (${course.reviews} reviews)</span>
                    <span class="price">Rp ${course.price.toLocaleString('id-ID')}</span>
                </div>
                <button class="btn btn-primary course-detail-btn" data-course-id="${course.id}">
                    ${isEnrolled ? 'Lanjutkan Belajar' : 'Lihat Detail'}
                </button>
            </div>
        `;
        grid.appendChild(card);
        
        // Add event listener untuk button
        const btn = card.querySelector('.course-detail-btn');
        btn.addEventListener('click', () => {
            openCourseDetail(course.id);
        });
    });
}

// ==================== COURSE DETAIL ====================
function openCourseDetail(courseId) {
    currentCourseId = courseId;
    currentLevelNumber = null;
    showView('courseDetail');
}

function renderCourseDetail() {
    const course = coursesData.find(c => c.id === currentCourseId);
    if (!course) return;
    
    const isEnrolled = currentUser && enrolledCourses[currentUser.email]?.includes(course.id);
    const content = document.getElementById('courseDetailContent');
    
    let html = `
        <div class="course-detail-header">
            <img src="${course.image}" alt="${course.title}" class="course-hero-image">
            <div class="course-header-info">
                <span class="course-category">${course.category}</span>
                <h1>${course.title}</h1>
                <p>${course.description}</p>
                <div class="course-header-meta">
                    <span>★ ${course.rating} (${course.reviews} reviews)</span>
                    <span>Rp ${course.price.toLocaleString('id-ID')}</span>
                    <div class="course-progress-summary">
                        <span class="progress-label">Progress:</span>
                        <strong id="courseProgressPercent">0%</strong>
                    </div>
                </div>
                <button class="btn ${isEnrolled ? 'btn-secondary' : 'btn-primary'} enroll-btn" 
                    ${isEnrolled ? 'disabled' : ''}>
                    ${isEnrolled ? 'Sudah Terdaftar' : 'Daftar Sekarang'}
                </button>
            </div>
        </div>
        
        <div class="course-main-content">
            <div class="course-instructor">
                <img src="${course.instructor.image}" alt="${course.instructor.name}" class="instructor-image">
                <div class="instructor-info">
                    <h3>${course.instructor.name}</h3>
                    <p class="role">${course.instructor.role}</p>
                    <p>${course.instructor.bio}</p>
                </div>
            </div>
            
            <div class="what-you-learn">
                <h2>Yang Akan Anda Pelajari</h2>
                <ul>
                    ${course.whatYouLearn.map(item => `<li>✓ ${item}</li>`).join('')}
                </ul>
            </div>
            
            <div class="course-levels">
                <h2>Level & Materi Kursus</h2>
                ${course.levels.map(level => `
                    <div class="level-card ${isEnrolled ? 'unlocked' : 'locked'}" data-level="${level.levelNumber}">
                        <div class="level-header">
                            <h3>Level ${level.levelNumber}: ${level.title}</h3>
                            <p class="level-duration">⏱️ ${level.duration}</p>
                        </div>
                        <p class="level-description">${level.description}</p>
                        ${isEnrolled ? `
                            <div class="level-actions">
                                <button class="btn btn-secondary quiz-btn" data-level="${level.levelNumber}">
                                    Quiz Level ${level.levelNumber} (10 soal)
                                </button>
                                <button class="btn btn-secondary case-study-btn" data-level="${level.levelNumber}">
                                    Case Study Level ${level.levelNumber}
                                </button>
                            </div>
                        ` : `<p class="lock-message">🔒 Daftar kursus untuk mengakses</p>`}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    content.innerHTML = html;
    
    // Add event listeners setelah content di-render
    const enrollBtn = content.querySelector('.enroll-btn');
    if (enrollBtn && !isEnrolled) {
        enrollBtn.addEventListener('click', enrollCourse);
    }
    
    // Add listeners untuk quiz buttons
    content.querySelectorAll('.quiz-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startQuiz(parseInt(btn.getAttribute('data-level')));
        });
    });
    
    // Add listeners untuk case study buttons
    content.querySelectorAll('.case-study-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startCaseStudy(parseInt(btn.getAttribute('data-level')));
        });
    });

    // Update UI badges/percent based on saved progress
    updateCourseProgressUI(currentCourseId);
}

function enrollCourse() {
    if (!currentUser) {
        alert('Silakan login terlebih dahulu');
        openAuthModal();
        return;
    }
    
    const course = coursesData.find(c => c.id === currentCourseId);
    openPaymentModal(course);
}

// ==================== QUIZ SYSTEM ====================
function startQuiz(levelNumber) {
    currentLevelNumber = levelNumber;
    showView('quiz');
}

function renderQuiz() {
    const course = coursesData.find(c => c.id === currentCourseId);
    const level = course.levels.find(l => l.levelNumber === currentLevelNumber);
    const content = document.getElementById('quizContent');
    
    let html = `
        <div class="quiz-container">
            <h1>Quiz Level ${level.levelNumber}: ${level.title}</h1>
            <form id="quizForm" class="quiz-form">
                ${level.quiz.map((q, idx) => `
                    <div class="quiz-question">
                        <h3>Pertanyaan ${idx + 1}:</h3>
                        <p>${q.question}</p>
                        <div class="quiz-options">
                            ${q.options.map((opt, optIdx) => `
                                <label class="quiz-option">
                                    <input type="radio" name="question_${idx}" value="${optIdx}" required>
                                    <span>${opt}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
                <button type="submit" class="btn btn-primary btn-large">Selesaikan Quiz</button>
            </form>
        </div>
    `;
    
    content.innerHTML = html;
    document.getElementById('quizForm').addEventListener('submit', (e) => submitQuiz(e, level));
}

function submitQuiz(e, level) {
    e.preventDefault();
    const formData = new FormData(document.getElementById('quizForm'));
    let score = 0;
    
    level.quiz.forEach((q, idx) => {
        const answer = parseInt(formData.get(`question_${idx}`));
        if (answer === q.correct) score++;
    });
    
    const percentage = Math.round((score / level.quiz.length) * 100);
    const passed = percentage >= 70;
    
    alert(`Skor Anda: ${score}/${level.quiz.length} (${percentage}%)\n${passed ? '✅ Lulus! Silakan lanjut ke case study.' : '❌ Belum cukup. Coba lagi!'}`);
    
    if (passed) {
        // Mark quiz as completed
        saveProgress(currentCourseId, currentLevelNumber, 'quiz');
    }
}

// ==================== CASE STUDY SYSTEM ====================
function startCaseStudy(levelNumber) {
    currentLevelNumber = levelNumber;
    showView('caseStudy');
}

function renderCaseStudy() {
    const course = coursesData.find(c => c.id === currentCourseId);
    const level = course.levels.find(l => l.levelNumber === currentLevelNumber);
    const cs = level.caseStudy;
    const content = document.getElementById('caseStudyContent');
    
    let html = `
        <div class="case-study-container">
            <h1>${cs.title}</h1>
            <p class="cs-intro">${cs.description}</p>
            
            <div class="cs-requirements">
                <h2>Requirements</h2>
                <ol>
                    ${cs.requirements.map(req => `<li>${req}</li>`).join('')}
                </ol>
            </div>
            
            <form id="caseStudyForm" class="case-study-form">
                <div class="form-group">
                    <label for="caseTitle">Judul Project</label>
                    <input type="text" id="caseTitle" name="caseTitle" required>
                </div>
                
                <div class="form-group">
                    <label for="caseDescription">Deskripsi Project</label>
                    <textarea id="caseDescription" name="caseDescription" rows="6" required></textarea>
                </div>
                
                <div class="form-group">
                    <label for="caseLink">Link Portfolio/Behance (Optional)</label>
                    <input type="url" id="caseLink" name="caseLink" placeholder="https://...">
                </div>
                
                <div class="form-group">
                    <label for="caseFile">Upload File (ZIP/PDF)</label>
                    <input type="file" id="caseFile" name="caseFile" accept=".zip,.pdf,.rar">
                </div>
                
                <button type="submit" class="btn btn-primary btn-large">Kirim Case Study</button>
            </form>
        </div>
    `;
    
    content.innerHTML = html;
    document.getElementById('caseStudyForm').addEventListener('submit', submitCaseStudy);
}

function submitCaseStudy(e) {
    e.preventDefault();
    alert('✅ Case study berhasil dikirim! Instruktur akan mengevaluasi submission Anda dalam 3-5 hari kerja.');
    saveProgress(currentCourseId, currentLevelNumber, 'caseStudy');
    showView('courseDetail');
}

// ==================== DASHBOARD ====================
function renderDashboard() {
    const content = document.getElementById('dashboardContent');
    const userCourses = enrolledCourses[currentUser.email] || [];
    
    if (userCourses.length === 0) {
        const emptyDiv = document.createElement('div');
        emptyDiv.innerHTML = '<p>Anda belum terdaftar di kursus apapun.</p>';
        
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = 'Lihat kursus tersedia';
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showView('courses');
        });
        
        emptyDiv.appendChild(document.createElement('br'));
        emptyDiv.appendChild(link);
        content.innerHTML = '';
        content.appendChild(emptyDiv);
        return;
    }
    
    let html = '<div class="dashboard-grid">';
    userCourses.forEach(courseId => {
        const course = coursesData.find(c => c.id === courseId);
        html += `
            <div class="dashboard-card">
                <img src="${course.image}" alt="${course.title}">
                <h3>${course.title}</h3>
                <p>Progress: <strong id="progress_${courseId}">0%</strong></p>
                <button class="btn btn-primary continue-btn" data-course-id="${courseId}">Lanjutkan</button>
            </div>
        `;
    });
    html += '</div>';
    content.innerHTML = html;
    
    // Add event listeners untuk continue buttons
    content.querySelectorAll('.continue-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const courseId = parseInt(btn.getAttribute('data-course-id'));
            openCourseDetail(courseId);
        });
    });

    // Update progress numbers for each course in dashboard
    userCourses.forEach(courseId => {
        const course = coursesData.find(c => c.id === courseId);
        const progress = getProgressForCourse(courseId);
        const totalLevels = course.levels.length;
        let completedLevels = 0;
        course.levels.forEach(l => {
            if (progress[l.levelNumber] && progress[l.levelNumber].completed) completedLevels++;
        });
        const percent = Math.round((completedLevels / totalLevels) * 100);
        const el = document.getElementById(`progress_${courseId}`);
        if (el) el.textContent = percent + '%';
    });
}

// ==================== PAYMENT SYSTEM ====================
let pendingCourseForPayment = null;

function openPaymentModal(course) {
    pendingCourseForPayment = course;
    document.getElementById('qrisContent').style.display = 'none';
    document.getElementById('bankContent').style.display = 'none';
    document.getElementById('paymentModal').style.display = 'flex';
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

function showQRIS() {
    document.getElementById('qrisContent').style.display = 'block';
    document.getElementById('bankContent').style.display = 'none';
    if (pendingCourseForPayment) {
        document.getElementById('qrisPrice').textContent = 
            'Total: Rp ' + pendingCourseForPayment.price.toLocaleString('id-ID');
    }
}

function showBankTransfer() {
    document.getElementById('qrisContent').style.display = 'none';
    document.getElementById('bankContent').style.display = 'block';
    if (pendingCourseForPayment) {
        document.getElementById('transferAmount').textContent = 
            'Total: Rp ' + pendingCourseForPayment.price.toLocaleString('id-ID');
    }
}

function completePayment(method) {
    if (!currentUser || !pendingCourseForPayment) return;
    
    // Add course to enrolled courses
    if (!enrolledCourses[currentUser.email]) {
        enrolledCourses[currentUser.email] = [];
    }
    if (!enrolledCourses[currentUser.email].includes(pendingCourseForPayment.id)) {
        enrolledCourses[currentUser.email].push(pendingCourseForPayment.id);
    }
    
    localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
    
    alert(`✅ Pembayaran berhasil melalui ${method}!\nAnda sekarang dapat mengakses semua materi kursus.`);
    closePaymentModal();
    renderCourseDetail();
}

// ==================== AUTH SYSTEM ====================
function openAuthModal() {
    document.getElementById('signinForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Masuk ke DesignLearn';
    document.getElementById('authModal').style.display = 'flex';
}

function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

function showSignin(e) {
    e.preventDefault();
    document.getElementById('signinForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Masuk ke DesignLearn';
    clearAuthErrors();
}

function showSignup(e) {
    e.preventDefault();
    document.getElementById('signinForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
    document.getElementById('authTitle').textContent = 'Daftar ke DesignLearn';
    clearAuthErrors();
}

function clearAuthErrors() {
    document.querySelectorAll('.auth-error').forEach(el => el.remove());
    document.querySelectorAll('.form-group input').forEach(el => {
        el.classList.remove('input-error');
    });
}

function showInputError(inputId, errorMessage) {
    const input = document.getElementById(inputId);
    const formGroup = input.closest('.form-group');
    
    input.classList.add('input-error');
    
    // Remove existing error message
    const existing = formGroup.querySelector('.auth-error');
    if (existing) existing.remove();
    
    const errorEl = document.createElement('p');
    errorEl.className = 'auth-error';
    errorEl.textContent = '❌ ' + errorMessage;
    formGroup.appendChild(errorEl);
}

function handleSignin(e) {
    e.preventDefault();
    clearAuthErrors();
    
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    
    // Validate email format
    if (!email) {
        showInputError('email', 'Email harus diisi');
        return;
    }
    if (!email.includes('@') || !email.includes('.')) {
        showInputError('email', 'Format email tidak valid');
        return;
    }
    
    if (!password) {
        showInputError('password', 'Password harus diisi');
        return;
    }
    
    // Get all users from localStorage
    const allUsers = JSON.parse(localStorage.getItem('designlearnUsers')) || {};
    const user = allUsers[email];
    
    if (!user || user.password !== password) {
        if (!user) {
            showInputError('email', 'Email tidak terdaftar');
        } else {
            showInputError('password', 'Password salah');
        }
        return;
    }
    
    currentUser = user;
    localStorage.setItem('designlearnUser', JSON.stringify(currentUser));
    updateAuthUI();
    closeAuthModal();
    alert('✅ Selamat datang, ' + user.name);
    showView('home');
}

function handleSignup(e) {
    e.preventDefault();
    clearAuthErrors();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPassword').value;
    
    let hasError = false;
    
    if (!name) {
        showInputError('signupName', 'Nama harus diisi');
        hasError = true;
    }
    
    if (!email) {
        showInputError('signupEmail', 'Email harus diisi');
        hasError = true;
    } else if (!email.includes('@') || !email.includes('.')) {
        showInputError('signupEmail', 'Format email tidak valid');
        hasError = true;
    }
    
    if (!password) {
        showInputError('signupPassword', 'Password harus diisi');
        hasError = true;
    } else if (password.length < 6) {
        showInputError('signupPassword', 'Password minimal 6 karakter');
        hasError = true;
    }
    
    if (hasError) return;
    
    // Check if email already registered
    const allUsers = JSON.parse(localStorage.getItem('designlearnUsers')) || {};
    if (allUsers[email]) {
        showInputError('signupEmail', 'Email sudah terdaftar');
        return;
    }
    
    // Save new user
    allUsers[email] = { name, email, password };
    localStorage.setItem('designlearnUsers', JSON.stringify(allUsers));
    
    currentUser = { name, email, password };
    localStorage.setItem('designlearnUser', JSON.stringify(currentUser));
    updateAuthUI();
    closeAuthModal();
    alert('✅ Pendaftaran berhasil! Selamat datang, ' + name);
    showView('home');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('designlearnUser');
    updateAuthUI();
    closeUserDropdownMenu();
    alert('Anda telah logout');
    showView('home');
    clearAuthErrors();
}

function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const userMenuContainer = document.getElementById('userMenuContainer');
    const userNameDisplay = document.getElementById('userNameDisplay');
    
    if (currentUser) {
        loginBtn.style.display = 'none';
        userMenuContainer.style.display = 'block';
        userNameDisplay.textContent = currentUser.name.split(' ')[0];
    } else {
        loginBtn.style.display = 'block';
        userMenuContainer.style.display = 'none';
        closeUserDropdownMenu();
    }
}

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdownMenu');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function closeUserDropdownMenu() {
    document.getElementById('userDropdownMenu').style.display = 'none';
}

function addNewAccount() {
    closeUserDropdownMenu();
    // Clear form dan buka modal signup
    document.getElementById('signupForm').style.display = 'block';
    document.getElementById('signinForm').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Tambah Akun Baru';
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    clearAuthErrors();
    openAuthModal();
}

function switchAccount() {
    closeUserDropdownMenu();
    // Buka modal signin untuk ganti akun
    document.getElementById('signinForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Ganti Akun';
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    clearAuthErrors();
    openAuthModal();
}

function deleteAccount() {
    closeUserDropdownMenu();
    if (!currentUser) return;
    
    const confirmed = confirm('⚠️ Apakah Anda yakin ingin menghapus akun ini?\\n\\nAkun dan SEMUA data (enrollment, progress, case studies) akan dihapus secara permanen!');
    
    if (confirmed) {
        const userEmail = currentUser.email;
        
        // 1. Hapus dari daftar users
        const allUsers = JSON.parse(localStorage.getItem('designlearnUsers')) || {};
        delete allUsers[userEmail];
        localStorage.setItem('designlearnUsers', JSON.stringify(allUsers));
        
        // 2. Hapus semua enrollment course
        const enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses')) || {};
        delete enrolledCourses[userEmail];
        localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
        
        // 3. Hapus semua progress data untuk user
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.includes(`progress_${userEmail}`) || 
                key.includes(`quiz_${userEmail}`) || 
                key.includes(`caseStudy_${userEmail}`)) {
                localStorage.removeItem(key);
            }
        });
        
        // 4. Logout user
        currentUser = null;
        localStorage.removeItem('designlearnUser');
        updateAuthUI();
        alert('✅ Akun dan semua data telah berhasil dihapus secara permanen');
        showView('home');
    }
}

// ==================== UTILITY FUNCTIONS ====================
function toggleMenu() {
    document.getElementById('navMenu').classList.toggle('active');
}

function handleDropdownAction(action) {
    closeUserDropdownMenu();
    
    switch(action) {
        case 'dashboard':
            showView('dashboard');
            break;
        case 'add-account':
            addNewAccount();
            break;
        case 'switch-account':
            switchAccount();
            break;
        case 'delete-account':
            deleteAccount();
            break;
        case 'logout':
            logout();
            break;
    }
}

function showContactInfo() {
    const message = '📧 Email: farhan.dev@email.com\n💼 LinkedIn: linkedin.com/in/farhanmauludin\n𝕏 Twitter: twitter.com/farhandev\n⚙️ GitHub: github.com/farhanmauludin';
    alert(message);
}

function saveProgress(courseId, levelNumber, type) {
    if (!currentUser) return;
    const userEmail = currentUser.email;
    const key = `progress_${userEmail}_${courseId}`;
    const progress = JSON.parse(localStorage.getItem(key)) || {};
    if (!progress[levelNumber]) progress[levelNumber] = {};
    // mark the specific type as completed with timestamp
    progress[levelNumber][type] = true;
    if (!progress[levelNumber].timestamps) progress[levelNumber].timestamps = {};
    progress[levelNumber].timestamps[type] = new Date().toISOString();

    // if both quiz and caseStudy completed, mark level as completed
    if (progress[levelNumber].quiz && progress[levelNumber].caseStudy) {
        progress[levelNumber].completed = true;
        progress[levelNumber].completedAt = new Date().toISOString();
    }

    localStorage.setItem(key, JSON.stringify(progress));

    // update summary progress (percentage) and UI
    updateCourseProgressUI(courseId);
    renderDashboard();
}

function getProgressForCourse(courseId) {
    if (!currentUser) return {};
    const key = `progress_${currentUser.email}_${courseId}`;
    return JSON.parse(localStorage.getItem(key)) || {};
}

function updateCourseProgressUI(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;
    const progress = getProgressForCourse(courseId);
    const totalLevels = course.levels.length;
    let completedLevels = 0;
    course.levels.forEach(l => {
        if (progress[l.levelNumber] && progress[l.levelNumber].completed) completedLevels++;
    });

    const percent = Math.round((completedLevels / totalLevels) * 100);

    // Update progress display in course detail if open
    const percentEl = document.getElementById('courseProgressPercent');
    if (percentEl) percentEl.textContent = percent + '%';

    // Update each level card badges
    const content = document.getElementById('courseDetailContent');
    if (content) {
        course.levels.forEach(l => {
            const levelEl = content.querySelector(`.level-card[data-level="${l.levelNumber}"]`);
            if (!levelEl) return;
            // remove existing badges
            const existingBadges = levelEl.querySelectorAll('.level-badge');
            existingBadges.forEach(b => b.remove());

            // add quiz badge
            if (progress[l.levelNumber] && progress[l.levelNumber].quiz) {
                const b = document.createElement('span');
                b.className = 'level-badge';
                b.textContent = 'Quiz ✓';
                levelEl.querySelector('.level-header').appendChild(b);
            }

            // add caseStudy badge
            if (progress[l.levelNumber] && progress[l.levelNumber].caseStudy) {
                const b2 = document.createElement('span');
                b2.className = 'level-badge';
                b2.textContent = 'Case ✓';
                levelEl.querySelector('.level-header').appendChild(b2);
            }

            // mark completed
            if (progress[l.levelNumber] && progress[l.levelNumber].completed) {
                levelEl.classList.add('level-completed');
            } else {
                levelEl.classList.remove('level-completed');
            }
        });
    }
}

