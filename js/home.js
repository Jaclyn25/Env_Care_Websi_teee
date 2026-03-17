// --- 1. VIEW CONTROLLER (المتحكم في العرض حسب الرابط) ---
document.addEventListener("DOMContentLoaded", () => {
    // نفحص الرابط: هل يحتوي على كلمة "?mode=dashboard"؟
    const urlParams = new URLSearchParams(window.location.search);
    const isDashboardMode = urlParams.get('mode') === 'dashboard';
    
    // نتأكد هل المستخدم مسجل دخول فعلاً؟
    const isUserLoggedIn = localStorage.getItem('envUserEmail');

    if (isDashboardMode && isUserLoggedIn) {
        // === لو الرابط فيه dashboard والمستخدم مسجل ===
        // نعرض الداشبورد فقط
        document.getElementById('landing-view').style.display = 'none';
        document.getElementById('dashboard-view').style.display = 'block';
        
        // تحديث البيانات
        const storedName = localStorage.getItem('envUserName') || "Admin";
        updateDashboardUser(storedName);
    } else {
        // === لو الرابط عادي (index.html) أو المستخدم مش مسجل ===
        // نعرض الصفحة الرئيسية فقط
        document.getElementById('landing-view').style.display = 'block';
        document.getElementById('dashboard-view').style.display = 'none';
    }
});


// --- AUTHENTICATION LOGIC ---
function handleLogin(e) {
    e.preventDefault();
    const emailInput = document.getElementById('loginEmail').value;
    const passInput = document.getElementById('loginPass').value;
    
    // (محاكاة قاعدة البيانات)
    const storedEmail = localStorage.getItem('registeredEmail');
    const storedPass = localStorage.getItem('registeredPass');
    const storedName = localStorage.getItem('registeredName');

    if ((emailInput === storedEmail && passInput === storedPass) || (emailInput === 'admin@envca.com' && passInput === 'admin123')) {
        
        // 1. نحفظ البيانات
        const userName = (emailInput === 'admin@envca.com') ? "Admin" : storedName;
        localStorage.setItem('envUserEmail', emailInput);
        localStorage.setItem('envUserName', userName);

        // 2. نخفي المودال
        bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();

        // 3. نفتح الداشبورد في تاب جديدة مع "العلامة" المميزة
        // الصفحة الجديدة هتفتح وهتلاقي "?mode=dashboard" فهتعرض الداشبورد
        window.open("index.html?mode=dashboard", "_blank");
        
        // الصفحة الحالية (Home) هتفضل زي ما هي ولن يتغير فيها شيء
        
    } else {
        document.getElementById('loginError').classList.remove('d-none');
    }
}

// --- باقي الأكواد كما هي (Register, Tasks, etc...) ---
function toggleLanguage() {
    const html = document.documentElement;
    const body = document.body;
    const currentLang = body.getAttribute('lang');
    
    if (currentLang === 'ar') {
        // Switch to English (LTR)
        body.setAttribute('lang', 'en');
        body.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
    } else {
        // Switch to Arabic (RTL)
        body.setAttribute('lang', 'ar');
        body.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;

    if (name && email && pass) {
        localStorage.setItem('registeredEmail', email);
        localStorage.setItem('registeredPass', pass);
        localStorage.setItem('registeredName', name);
        alert("Account created successfully! Please Login.");
        bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
        new bootstrap.Modal(document.getElementById('loginModal')).show();
    }
}

function updateDashboardUser(name) {
    document.querySelectorAll('.user-name-display').forEach(el => el.innerText = name);
    document.querySelectorAll('.user-avatar-display').forEach(img => {
        img.src = `https://ui-avatars.com/api/?name=${name}&background=4DB6AC&color=fff`;
    });
}

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem('envUserEmail');
        // هنا نقفل التاب بتاع الداشبورد أو نرجعه للرئيسية
        window.location.href = "index.html"; 
    }
}

function switchDash(id, element) {
    document.querySelectorAll('.dash-section').forEach(d => d.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    document.querySelectorAll('.dash-nav-item').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
}

function addNewTask(e) {
    e.preventDefault();
    const name = document.getElementById('tName').value;
    const loc = document.getElementById('tLoc').value;
    const team = document.getElementById('tTeam').value;
    const prio = document.getElementById('tPrio').value;
    const id = Math.floor(Math.random() * 10000);

    let badgeClass = 'bg-secondary';
    if (prio === 'High') badgeClass = 'bg-danger';
    if (prio === 'Normal') badgeClass = 'bg-primary';
    if (prio === 'Low') badgeClass = 'bg-success';

    const newRow = `
                <tr>
                    <td>#${id}</td>
                    <td class="fw-bold">${name}</td>
                    <td>${loc}</td>
                    <td><span class="badge bg-light text-dark border">${team}</span></td>
                    <td><span class="badge ${badgeClass}">${prio}</span></td>
                    <td><span class="badge bg-secondary">Pending</span></td>
                    <td><button class="btn btn-sm btn-link text-danger" onclick="this.closest('tr').remove()"><i class="fas fa-trash"></i></button></td>
                </tr>
            `;

    document.querySelector('#tasksTable tbody').insertAdjacentHTML('beforeend', newRow);
    let countEl = document.getElementById('totalTasksCount');
    countEl.innerText = parseInt(countEl.innerText) + 1;

    const modalEl = document.getElementById('addTaskModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();
    document.getElementById('addTaskForm').reset();
    switchDash('dash-tasks', document.querySelectorAll('.dash-nav-item')[1]);
}