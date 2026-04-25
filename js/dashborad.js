// =============================================
// EnvCare Operations System - Main JavaScript
// =============================================

// =============================================
// LANGUAGE SUPPORT
// =============================================
function getCurrentLang() {
    return localStorage.getItem('envcare_lang') || 'ar';
}

function setCurrentLang(lang) {
    localStorage.setItem('envcare_lang', lang);
}

function t(key) {
    const translations = {
        // Common
        'selectCity': { ar: 'اختر المدينة...', en: 'Select City...' },
        'selectBranch': { ar: 'اختر الفرع...', en: 'Select Branch...' },
        'selectFloor': { ar: 'اختر الدور...', en: 'Select Floor...' },
        'selectRoom': { ar: 'اختر الغرفة...', en: 'Select Room...' },
        'selectTask': { ar: 'اختر المهمة...', en: 'Select Task...' },
        'selectEmployee': { ar: 'اختر الموظف...', en: 'Select Employee...' },
        'selectRole': { ar: 'اختر الدور...', en: 'Select Role...' },
        
        // Status
        'active': { ar: 'نشط', en: 'Active' },
        'inactive': { ar: 'غير نشط', en: 'Inactive' },
        'pending': { ar: 'قيد الانتظار', en: 'Pending' },
        'done': { ar: 'تم الإنجاز', en: 'Completed' },
        'canceled': { ar: 'ملغاة', en: 'Canceled' },
        
        // Roles
        'manager': { ar: 'مدير', en: 'Manager' },
        'supervisor': { ar: 'مشرف', en: 'Supervisor' },
        'worker': { ar: 'عامل', en: 'Worker' },
        
        // Units
        'rooms': { ar: 'غرفة', en: 'Rooms' },
        'minutes': { ar: 'دقيقة', en: 'min' },
        'steps': { ar: 'خطوة', en: 'Steps' },
        
        // Confirm dialogs
        'confirmResetData': { ar: 'هل أنت متأكد من إعادة تحميل البيانات التجريبية؟ سيتم حذف جميع البيانات الحالية.', en: 'Are you sure you want to reload sample data? All current data will be deleted.' },
        'confirmDeleteBranch': { ar: 'هل أنت متأكد من حذف هذا الفرع؟', en: 'Are you sure you want to delete this branch?' },
        'confirmDeleteFloor': { ar: 'هل أنت متأكد من حذف هذا الدور؟', en: 'Are you sure you want to delete this floor?' },
        'confirmDeleteRoom': { ar: 'هل أنت متأكد من حذف هذه الغرفة؟', en: 'Are you sure you want to delete this room?' },
        'confirmDeleteEmployee': { ar: 'هل أنت متأكد من حذف هذا الموظف؟', en: 'Are you sure you want to delete this employee?' },
        'confirmDeleteTemplate': { ar: 'هل أنت متأكد من حذف قالب المهمة هذا؟', en: 'Are you sure you want to delete this task template?' },
        'confirmDeleteSchedule': { ar: 'هل أنت متأكد من حذف هذا الجدول الزمني؟', en: 'Are you sure you want to delete this schedule?' },
        
        // Toast messages
        'dataReloadSuccess': { ar: 'تم إعادة تحميل البيانات بنجاح', en: 'Data reloaded successfully' },
        'branchUpdated': { ar: 'تم تحديث الفرع بنجاح', en: 'Branch updated successfully' },
        'branchAdded': { ar: 'تم إضافة الفرع بنجاح', en: 'Branch added successfully' },
        'branchDeleted': { ar: 'تم حذف الفرع بنجاح', en: 'Branch deleted successfully' },
        'floorUpdated': { ar: 'تم تحديث الدور بنجاح', en: 'Floor updated successfully' },
        'floorAdded': { ar: 'تم إضافة الدور بنجاح', en: 'Floor added successfully' },
        'floorDeleted': { ar: 'تم حذف الدور بنجاح', en: 'Floor deleted successfully' },
        'roomUpdated': { ar: 'تم تحديث الغرفة بنجاح', en: 'Room updated successfully' },
        'roomAdded': { ar: 'تم إضافة الغرفة بنجاح', en: 'Room added successfully' },
        'roomDeleted': { ar: 'تم حذف الغرفة بنجاح', en: 'Room deleted successfully' },
        'employeeUpdated': { ar: 'تم تحديث بيانات الموظف بنجاح', en: 'Employee updated successfully' },
        'employeeAdded': { ar: 'تم إضافة الموظف بنجاح', en: 'Employee added successfully' },
        'employeeDeleted': { ar: 'تم حذف الموظف بنجاح', en: 'Employee deleted successfully' },
        'templateUpdated': { ar: 'تم تحديث قالب المهمة بنجاح', en: 'Task template updated successfully' },
        'templateAdded': { ar: 'تم إضافة قالب المهمة بنجاح', en: 'Task template added successfully' },
        'templateDeleted': { ar: 'تم حذف قالب المهمة بنجاح', en: 'Task template deleted successfully' },
        'scheduleUpdated': { ar: 'تم تحديث الجدول الزمني بنجاح', en: 'Schedule updated successfully' },
        'scheduleAdded': { ar: 'تم إضافة الجدول الزمني وإنشاء المهمة بنجاح', en: 'Schedule added and task created successfully' },
        'scheduleDeleted': { ar: 'تم حذف الجدول الزمني بنجاح', en: 'Schedule deleted successfully' },
        'taskStatusUpdated': { ar: 'تم تحديث حالة المهمة إلى:', en: 'Task status updated to:' },
        
        // Page titles
        'dashboard': { ar: 'لوحة التحكم', en: 'Dashboard' },
        'dashboardSubtitle': { ar: 'نظرة عامة على سير العمل', en: 'Workflow Overview' },
        'branches': { ar: 'إدارة الفروع', en: 'Branch Management' },
        'branchesSubtitle': { ar: 'إضافة وتعديل الفروع', en: 'Add and Edit Branches' },
        'floors': { ar: 'إدارة الأدوار', en: 'Floor Management' },
        'floorsSubtitle': { ar: 'إضافة وتعديل الأدوار', en: 'Add and Edit Floors' },
        'rooms': { ar: 'إدارة الغرف', en: 'Room Management' },
        'roomsSubtitle': { ar: 'إضافة وتعديل الغرف', en: 'Add and Edit Rooms' },
        'employees': { ar: 'إدارة الموظفين', en: 'Employee Management' },
        'employeesSubtitle': { ar: 'إضافة وتعديل بيانات الموظفين', en: 'Add and Edit Employee Data' },
        'templates': { ar: 'قوالب المهام', en: 'Task Templates' },
        'templatesSubtitle': { ar: 'إنشاء وتعديل قوالب المهام', en: 'Create and Edit Task Templates' },
        'schedules': { ar: 'الجداول الزمنية', en: 'Schedules' },
        'schedulesSubtitle': { ar: 'جدولة المهام للموظفين', en: 'Schedule Tasks for Employees' },
        'tasks': { ar: 'مهام الموظفين', en: 'Employee Tasks' },
        'tasksSubtitle': { ar: 'متابعة حالة المهام', en: 'Track Task Status' },
        
        // Checklist
        'enterStep': { ar: 'أدخل الخطوة...', en: 'Enter step...' },
        
        // Chart labels
        'completed': { ar: 'مكتملة', en: 'Completed' },
        'saturday': { ar: 'السبت', en: 'Sat' },
        'sunday': { ar: 'الأحد', en: 'Sun' },
        'monday': { ar: 'الاثنين', en: 'Mon' },
        'tuesday': { ar: 'الثلاثاء', en: 'Tue' },
        'wednesday': { ar: 'الأربعاء', en: 'Wed' },
        'thursday': { ar: 'الخميس', en: 'Thu' },
        'friday': { ar: 'الجمعة', en: 'Fri' }
    };
    
    const lang = getCurrentLang();
    return translations[key] ? translations[key][lang] : key;
}

function applyLanguage(lang) {
    setCurrentLang(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-en-body', lang === 'en');
    
    // Toggle visibility of language spans
    document.querySelectorAll('.lang-ar').forEach(el => {
        el.style.display = lang === 'ar' ? '' : 'none';
    });
    document.querySelectorAll('.lang-en').forEach(el => {
        el.style.display = lang === 'en' ? '' : 'none';
    });
    
    // Update language toggle button
    const toggleBtn = document.querySelector('.lang-toggle-btn');
    if (toggleBtn) {
        toggleBtn.innerHTML = lang === 'ar' 
            ? '<i class="fas fa-globe"></i> <span>EN</span>'
            : '<i class="fas fa-globe"></i> <span>عربي</span>';
    }
    
    // Update chart with new language
    if (typeof updateChart === 'function') {
        updateChart();
    }
    
    // Update dashboard KPIs
    if (typeof updateDashboardKPIs === 'function') {
        updateDashboardKPIs();
    }
    
    // Refresh current view to update dynamic content
    const currentView = document.querySelector('.view-section[style*="block"]');
    if (currentView) {
        const viewId = currentView.id.replace('view-', '');
        refreshViewContent(viewId);
    }
}

function toggleDashboardLanguage() {
    const currentLang = getCurrentLang();
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
}

function initLanguage() {
    const lang = getCurrentLang();
    applyLanguage(lang);
    initializeDateFilters();
}

function initializeDateFilters() {
    const today = new Date().toISOString().split('T')[0];
    const taskFromInput = document.getElementById('filterTaskFrom');
    const taskToInput = document.getElementById('filterTaskTo');
    const scheduleDateInput = document.getElementById('filterScheduleDate');

    if (taskFromInput && !taskFromInput.value) {
        taskFromInput.value = today;
    }
    if (taskToInput && !taskToInput.value) {
        taskToInput.value = today;
    }
    if (scheduleDateInput && !scheduleDateInput.value) {
        scheduleDateInput.value = today;
    }
}

function refreshViewContent(viewId) {
    switch(viewId) {
        case 'branches': renderBranches(); break;
        case 'floors': renderFloors(); break;
        case 'rooms': renderRooms(); break;
        case 'employees': renderEmployees(); break;
        case 'templates': renderTemplates(); break;
        case 'schedules': renderSchedules(); break;
        case 'tasks': renderTasks(); break;
    }
}

// =============================================
// DATA STORAGE (Using LocalStorage)
// =============================================
const STORAGE_KEYS = {
    BRANCHES: 'envcare_branches',
    FLOORS: 'envcare_floors',
    ROOMS: 'envcare_rooms',
    EMPLOYEES: 'envcare_employees',
    TEMPLATES: 'envcare_templates',
    SCHEDULES: 'envcare_schedules',
    TASKS: 'envcare_tasks'
};

// Initialize data from localStorage
function getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Clear all data (for reset)
function clearAllData() {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
}

// Reset and reload sample data
function resetSampleData() {
    if (confirm(t('confirmResetData'))) {
        clearAllData();
        initializeSampleData();
        showView('dashboard');
        showToast(t('dataReloadSuccess'), 'success');
    }
}

// =============================================
// TOAST NOTIFICATIONS
// =============================================
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;
    
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'times-circle' : 'exclamation-circle';
    const color = type === 'success' ? 'text-success' : type === 'error' ? 'text-danger' : 'text-warning';
    
    toast.innerHTML = `
        <i class="fas fa-${icon} fa-lg ${color}"></i>
        <span>${message}</span>
        <button class="btn-close btn-close-sm ms-auto" onclick="this.parentElement.remove()"></button>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// =============================================
// VIEW NAVIGATION
// =============================================
function showView(viewId) {
    // Hide all views
    document.querySelectorAll('.view-section').forEach(el => el.style.display = 'none');

    // Show selected view
    const target = document.getElementById('view-' + viewId);
    if (target) target.style.display = 'block';

    // Update Sidebar Active State
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    if (event && event.target) {
        event.target.closest('.nav-item')?.classList.add('active');
    }

    // Update Page Title (bilingual)
    const titleEl = document.getElementById('page-title');
    const subtitleEl = document.getElementById('page-subtitle');
    
    if (titleEl) {
        titleEl.innerHTML = `<span class="lang-ar">${t(viewId)}</span><span class="lang-en">${t(viewId)}</span>`;
    }
    if (subtitleEl) {
        subtitleEl.innerHTML = `<span class="lang-ar">${t(viewId + 'Subtitle')}</span><span class="lang-en">${t(viewId + 'Subtitle')}</span>`;
    }
    
    // Apply current language visibility
    const lang = getCurrentLang();
    document.querySelectorAll('.lang-ar').forEach(el => {
        el.style.display = lang === 'ar' ? '' : 'none';
    });
    document.querySelectorAll('.lang-en').forEach(el => {
        el.style.display = lang === 'en' ? '' : 'none';
    });

    // Refresh data based on view
    switch(viewId) {
        case 'dashboard': updateDashboardKPIs(); break;
        case 'branches': renderBranches(); break;
        case 'floors': renderFloors(); break;
        case 'rooms': renderRooms(); break;
        case 'employees': renderEmployees(); break;
        case 'templates': renderTemplates(); break;
        case 'schedules': renderSchedules(); break;
        case 'tasks': renderTasks(); break;
    }

    closeSidebarOnMobile();
}

// =============================================
// DASHBOARD
// =============================================
function updateDashboardKPIs() {
    const branches = getData(STORAGE_KEYS.BRANCHES);
    const employees = getData(STORAGE_KEYS.EMPLOYEES);
    const tasks = getData(STORAGE_KEYS.TASKS);
    
    document.getElementById('kpi-branches').textContent = branches.length;
    document.getElementById('kpi-employees').textContent = employees.length;
    document.getElementById('kpi-pending').textContent = tasks.filter(t => t.status === 'pending').length;
    document.getElementById('kpi-completed').textContent = tasks.filter(t => t.status === 'done').length;
}

// =============================================
// BRANCHES MANAGEMENT
// =============================================
function resetBranchForm() {
    document.getElementById('branchForm').reset();
    document.getElementById('branchId').value = '';
    document.getElementById('branchActive').checked = true;
}

function saveBranch(e) {
    e.preventDefault();
    
    const branches = getData(STORAGE_KEYS.BRANCHES);
    const id = document.getElementById('branchId').value || generateId();
    
    const branch = {
        id: id,
        city: document.getElementById('branchCity').value,
        nameAr: document.getElementById('branchNameAr').value,
        nameEn: document.getElementById('branchNameEn').value,
        lat: document.getElementById('branchLat').value,
        lng: document.getElementById('branchLng').value,
        active: document.getElementById('branchActive').checked
    };
    
    const existingIndex = branches.findIndex(b => b.id === id);
    if (existingIndex >= 0) {
        branches[existingIndex] = branch;
        showToast(t('branchUpdated'));
    } else {
        branches.push(branch);
        showToast(t('branchAdded'));
    }
    
    saveData(STORAGE_KEYS.BRANCHES, branches);
    bootstrap.Modal.getInstance(document.getElementById('branchModal')).hide();
    renderBranches();
    updateDashboardKPIs();
}

function renderBranches() {
    const branches = getData(STORAGE_KEYS.BRANCHES);
    const tbody = document.getElementById('branchesTableBody');
    const emptyState = document.getElementById('branchesEmpty');
    
    if (branches.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = branches.map((branch, index) => `
        <tr>
            <td>${index + 1}</td>
            <td><span class="badge bg-light text-dark">${branch.city}</span></td>
            <td class="fw-bold">${branch.nameAr}</td>
            <td>${branch.nameEn}</td>
            <td><small class="text-muted">${branch.lat || '-'}, ${branch.lng || '-'}</small></td>
            <td>
                <span class="status-badge ${branch.active ? 'status-normal' : 'status-critical'}">
                    ${branch.active ? t('active') : t('inactive')}
                </span>
            </td>
            <td>
                <button class="btn-action btn-edit me-1" onclick="editBranch('${branch.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="deleteBranch('${branch.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function editBranch(id) {
    const branches = getData(STORAGE_KEYS.BRANCHES);
    const branch = branches.find(b => b.id === id);
    if (!branch) return;
    
    document.getElementById('branchId').value = branch.id;
    document.getElementById('branchCity').value = branch.city;
    document.getElementById('branchNameAr').value = branch.nameAr;
    document.getElementById('branchNameEn').value = branch.nameEn;
    document.getElementById('branchLat').value = branch.lat;
    document.getElementById('branchLng').value = branch.lng;
    document.getElementById('branchActive').checked = branch.active;
    
    new bootstrap.Modal(document.getElementById('branchModal')).show();
}

function deleteBranch(id) {
    if (!confirm(t('confirmDeleteBranch'))) return;
    
    let branches = getData(STORAGE_KEYS.BRANCHES);
    branches = branches.filter(b => b.id !== id);
    saveData(STORAGE_KEYS.BRANCHES, branches);
    
    showToast(t('branchDeleted'), 'warning');
    renderBranches();
    updateDashboardKPIs();
}

// =============================================
// FLOORS MANAGEMENT
// =============================================
function resetFloorForm() {
    document.getElementById('floorForm').reset();
    document.getElementById('floorId').value = '';
    populateFloorCities();
}

function populateFloorCities() {
    const branches = getData(STORAGE_KEYS.BRANCHES);
    const cities = [...new Set(branches.map(b => b.city))];
    const select = document.getElementById('floorCity');
    
    select.innerHTML = `<option value="">${t('selectCity')}</option>` +
        cities.map(city => `<option value="${city}">${city}</option>`).join('');
}

function updateFloorBranches() {
    const city = document.getElementById('floorCity').value;
    const branches = getData(STORAGE_KEYS.BRANCHES).filter(b => b.city === city && b.active);
    const select = document.getElementById('floorBranch');
    
    select.innerHTML = `<option value="">${t('selectBranch')}</option>` +
        branches.map(b => `<option value="${b.id}">${b.nameAr}</option>`).join('');
}

function saveFloor(e) {
    e.preventDefault();
    
    const floors = getData(STORAGE_KEYS.FLOORS);
    const branches = getData(STORAGE_KEYS.BRANCHES);
    const id = document.getElementById('floorId').value || generateId();
    const branchId = document.getElementById('floorBranch').value;
    const branch = branches.find(b => b.id === branchId);
    
    const floorNameAr = document.getElementById('floorNameAr').value;
    const floorNameEn = document.getElementById('floorNameEn').value;
    const floor = {
        id: id,
        city: document.getElementById('floorCity').value,
        branchId: branchId,
        branchName: branch ? branch.nameAr : '',
        name: floorNameAr,
        nameAr: floorNameAr,
        nameEn: floorNameEn
    };
    
    const existingIndex = floors.findIndex(f => f.id === id);
    if (existingIndex >= 0) {
        floors[existingIndex] = floor;
        showToast(t('floorUpdated'));
    } else {
        floors.push(floor);
        showToast(t('floorAdded'));
    }
    
    saveData(STORAGE_KEYS.FLOORS, floors);
    bootstrap.Modal.getInstance(document.getElementById('floorModal')).hide();
    renderFloors();
}

function renderFloors() {
    const floors = getData(STORAGE_KEYS.FLOORS);
    const rooms = getData(STORAGE_KEYS.ROOMS);
    const tbody = document.getElementById('floorsTableBody');
    const emptyState = document.getElementById('floorsEmpty');
    
    if (floors.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = floors.map((floor, index) => {
        const roomCount = rooms.filter(r => r.floorId === floor.id).length;
        const floorName = getCurrentLang() === 'en'
            ? (floor.nameEn || floor.name || floor.nameAr)
            : (floor.nameAr || floor.name || floor.nameEn);
        return `
            <tr>
                <td>${index + 1}</td>
                <td><span class="badge bg-light text-dark">${floor.city}</span></td>
                <td>${floor.branchName}</td>
                <td class="fw-bold">${floorName}</td>
                <td><span class="badge bg-info">${roomCount} ${t('rooms')}</span></td>
                <td>
                    <button class="btn-action btn-edit me-1" onclick="editFloor('${floor.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteFloor('${floor.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function editFloor(id) {
    const floors = getData(STORAGE_KEYS.FLOORS);
    const floor = floors.find(f => f.id === id);
    if (!floor) return;
    
    populateFloorCities();
    document.getElementById('floorId').value = floor.id;
    document.getElementById('floorCity').value = floor.city;
    updateFloorBranches();
    
    setTimeout(() => {
        document.getElementById('floorBranch').value = floor.branchId;
        document.getElementById('floorNameAr').value = floor.nameAr || floor.name || '';
        document.getElementById('floorNameEn').value = floor.nameEn || '';
    }, 100);
    
    new bootstrap.Modal(document.getElementById('floorModal')).show();
}

function deleteFloor(id) {
    if (!confirm(t('confirmDeleteFloor'))) return;
    
    let floors = getData(STORAGE_KEYS.FLOORS);
    floors = floors.filter(f => f.id !== id);
    saveData(STORAGE_KEYS.FLOORS, floors);
    
    showToast(t('floorDeleted'), 'warning');
    renderFloors();
}

// =============================================
// ROOMS MANAGEMENT
// =============================================
function resetRoomForm() {
    document.getElementById('roomForm').reset();
    document.getElementById('roomId').value = '';
    populateRoomCities();
}

function populateRoomCities() {
    const branches = getData(STORAGE_KEYS.BRANCHES);
    const cities = [...new Set(branches.map(b => b.city))];
    const select = document.getElementById('roomCity');
    
    select.innerHTML = `<option value="">${t('selectCity')}</option>` +
        cities.map(city => `<option value="${city}">${city}</option>`).join('');
}

function updateRoomBranches() {
    const city = document.getElementById('roomCity').value;
    const branches = getData(STORAGE_KEYS.BRANCHES).filter(b => b.city === city && b.active);
    const select = document.getElementById('roomBranch');
    
    select.innerHTML = `<option value="">${t('selectBranch')}</option>` +
        branches.map(b => `<option value="${b.id}">${b.nameAr}</option>`).join('');
    
    document.getElementById('roomFloor').innerHTML = `<option value="">${t('selectFloor')}</option>`;
}

function updateRoomFloors() {
    const branchId = document.getElementById('roomBranch').value;
    const floors = getData(STORAGE_KEYS.FLOORS).filter(f => f.branchId === branchId);
    const select = document.getElementById('roomFloor');
    
    select.innerHTML = `<option value="">${t('selectFloor')}</option>` +
        floors.map(f => `<option value="${f.id}">${f.name}</option>`).join('');
}

function saveRoom(e) {
    e.preventDefault();
    
    const rooms = getData(STORAGE_KEYS.ROOMS);
    const floors = getData(STORAGE_KEYS.FLOORS);
    const branches = getData(STORAGE_KEYS.BRANCHES);
    
    const id = document.getElementById('roomId').value || generateId();
    const floorId = document.getElementById('roomFloor').value;
    const branchId = document.getElementById('roomBranch').value;
    const floor = floors.find(f => f.id === floorId);
    const branch = branches.find(b => b.id === branchId);
    
    const room = {
        id: id,
        city: document.getElementById('roomCity').value,
        branchId: branchId,
        branchName: branch ? branch.nameAr : '',
        floorId: floorId,
        floorName: floor ? floor.name : '',
        name: document.getElementById('roomName').value,
        type: document.getElementById('roomType').value,
        qrCode: 'QR-' + id.substring(0, 8).toUpperCase()
    };
    
    const existingIndex = rooms.findIndex(r => r.id === id);
    if (existingIndex >= 0) {
        rooms[existingIndex] = room;
        showToast(t('roomUpdated'));
    } else {
        rooms.push(room);
        showToast(t('roomAdded'));
    }
    
    saveData(STORAGE_KEYS.ROOMS, rooms);
    bootstrap.Modal.getInstance(document.getElementById('roomModal')).hide();
    renderRooms();
}

function renderRooms() {
    const rooms = getData(STORAGE_KEYS.ROOMS);
    const tbody = document.getElementById('roomsTableBody');
    const emptyState = document.getElementById('roomsEmpty');
    
    if (rooms.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = rooms.map((room, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>
                <small class="text-muted d-block">${room.city} - ${room.branchName}</small>
                <span class="fw-bold">${room.floorName}</span>
            </td>
            <td class="fw-bold">${room.name}</td>
            <td><span class="badge bg-light text-dark">${room.type}</span></td>
            <td>
                <div class="qr-code" title="${room.qrCode}">
                    <i class="fas fa-qrcode"></i>
                </div>
            </td>
            <td>
                <button class="btn-action btn-edit me-1" onclick="editRoom('${room.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="deleteRoom('${room.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function editRoom(id) {
    const rooms = getData(STORAGE_KEYS.ROOMS);
    const room = rooms.find(r => r.id === id);
    if (!room) return;
    
    populateRoomCities();
    document.getElementById('roomId').value = room.id;
    document.getElementById('roomCity').value = room.city;
    updateRoomBranches();
    
    setTimeout(() => {
        document.getElementById('roomBranch').value = room.branchId;
        updateRoomFloors();
        setTimeout(() => {
            document.getElementById('roomFloor').value = room.floorId;
            document.getElementById('roomName').value = room.name;
            document.getElementById('roomType').value = room.type;
        }, 100);
    }, 100);
    
    new bootstrap.Modal(document.getElementById('roomModal')).show();
}

function deleteRoom(id) {
    if (!confirm(t('confirmDeleteRoom'))) return;
    
    let rooms = getData(STORAGE_KEYS.ROOMS);
    rooms = rooms.filter(r => r.id !== id);
    saveData(STORAGE_KEYS.ROOMS, rooms);
    
    showToast(t('roomDeleted'), 'warning');
    renderRooms();
}

// =============================================
// EMPLOYEES MANAGEMENT
// =============================================
function resetEmployeeForm() {
    document.getElementById('employeeForm').reset();
    document.getElementById('employeeId').value = '';
}

function saveEmployee(e) {
    e.preventDefault();
    
    const employees = getData(STORAGE_KEYS.EMPLOYEES);
    const id = document.getElementById('employeeId').value || generateId();
    
    const employee = {
        id: id,
        name: document.getElementById('employeeName').value,
        idNumber: document.getElementById('employeeIdNum').value,
        email: document.getElementById('employeeEmail').value,
        phone: document.getElementById('employeePhone').value,
        role: document.getElementById('employeeRole').value,
        password: document.getElementById('employeePassword').value
    };
    
    const existingIndex = employees.findIndex(e => e.id === id);
    if (existingIndex >= 0) {
        employees[existingIndex] = employee;
        showToast(t('employeeUpdated'));
    } else {
        employees.push(employee);
        showToast(t('employeeAdded'));
    }
    
    saveData(STORAGE_KEYS.EMPLOYEES, employees);
    bootstrap.Modal.getInstance(document.getElementById('employeeModal')).hide();
    renderEmployees();
    updateDashboardKPIs();
}

function renderEmployees() {
    const employees = getData(STORAGE_KEYS.EMPLOYEES);
    const tbody = document.getElementById('employeesTableBody');
    const emptyState = document.getElementById('employeesEmpty');
    
    if (employees.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = employees.map((emp, index) => {
        const roleClass = emp.role === 'مدير' ? 'role-manager' : emp.role === 'مشرف' ? 'role-supervisor' : 'role-worker';
        return `
            <tr>
                <td>${index + 1}</td>
                <td class="fw-bold">${emp.name}</td>
                <td>${emp.idNumber}</td>
                <td><a href="mailto:${emp.email}" class="text-decoration-none">${emp.email}</a></td>
                <td><span class="role-badge ${roleClass}">${emp.role}</span></td>
                <td><a href="tel:${emp.phone}" class="text-decoration-none">${emp.phone}</a></td>
                <td>
                    <button class="btn-action btn-edit me-1" onclick="editEmployee('${emp.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteEmployee('${emp.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function editEmployee(id) {
    const employees = getData(STORAGE_KEYS.EMPLOYEES);
    const emp = employees.find(e => e.id === id);
    if (!emp) return;
    
    document.getElementById('employeeId').value = emp.id;
    document.getElementById('employeeName').value = emp.name;
    document.getElementById('employeeIdNum').value = emp.idNumber;
    document.getElementById('employeeEmail').value = emp.email;
    document.getElementById('employeePhone').value = emp.phone;
    document.getElementById('employeeRole').value = emp.role;
    document.getElementById('employeePassword').value = emp.password;
    
    new bootstrap.Modal(document.getElementById('employeeModal')).show();
}

function deleteEmployee(id) {
    if (!confirm(t('confirmDeleteEmployee'))) return;
    
    let employees = getData(STORAGE_KEYS.EMPLOYEES);
    employees = employees.filter(e => e.id !== id);
    saveData(STORAGE_KEYS.EMPLOYEES, employees);
    
    showToast(t('employeeDeleted'), 'warning');
    renderEmployees();
    updateDashboardKPIs();
}

// =============================================
// TASK TEMPLATES MANAGEMENT
// =============================================
let checklistCounter = 0;

function resetTemplateForm() {
    document.getElementById('templateForm').reset();
    document.getElementById('templateId').value = '';
    document.getElementById('checklistContainer').innerHTML = '';
    checklistCounter = 0;
    addChecklistItem(); // Add one default item
}

function addChecklistItem() {
    checklistCounter++;
    const container = document.getElementById('checklistContainer');
    const item = document.createElement('div');
    item.className = 'checklist-item';
    item.innerHTML = `
        <span class="badge bg-primary rounded-circle">${checklistCounter}</span>
        <input type="text" placeholder="${t('enterStep')}" class="checklist-input" required>
        <button type="button" class="btn btn-link text-danger p-0" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    container.appendChild(item);
}

function saveTemplate(e) {
    e.preventDefault();
    
    const templates = getData(STORAGE_KEYS.TEMPLATES);
    const id = document.getElementById('templateId').value || generateId();
    
    // Get checklist items
    const checklistInputs = document.querySelectorAll('.checklist-input');
    const checklist = Array.from(checklistInputs).map(input => input.value).filter(v => v.trim());
    
    const template = {
        id: id,
        name: document.getElementById('templateName').value,
        duration: parseInt(document.getElementById('templateDuration').value),
        requirePhoto: document.getElementById('templatePhoto').checked,
        requireVideo: document.getElementById('templateVideo').checked,
        checklist: checklist
    };
    
    const existingIndex = templates.findIndex(t => t.id === id);
    if (existingIndex >= 0) {
        templates[existingIndex] = template;
        showToast(t('templateUpdated'));
    } else {
        templates.push(template);
        showToast(t('templateAdded'));
    }
    
    saveData(STORAGE_KEYS.TEMPLATES, templates);
    bootstrap.Modal.getInstance(document.getElementById('templateModal')).hide();
    renderTemplates();
}

function renderTemplates() {
    const templates = getData(STORAGE_KEYS.TEMPLATES);
    const tbody = document.getElementById('templatesTableBody');
    const emptyState = document.getElementById('templatesEmpty');
    
    if (templates.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = templates.map((tmpl, index) => `
        <tr>
            <td>${index + 1}</td>
            <td class="fw-bold">${tmpl.name}</td>
            <td><span class="badge bg-info">${tmpl.duration} ${t('minutes')}</span></td>
            <td>${tmpl.requirePhoto ? '<i class="fas fa-check text-success"></i>' : '<i class="fas fa-times text-muted"></i>'}</td>
            <td>${tmpl.requireVideo ? '<i class="fas fa-check text-success"></i>' : '<i class="fas fa-times text-muted"></i>'}</td>
            <td><span class="badge bg-light text-dark">${tmpl.checklist.length} ${t('steps')}</span></td>
            <td>
                <button class="btn-action btn-edit me-1" onclick="editTemplate('${tmpl.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="deleteTemplate('${tmpl.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function editTemplate(id) {
    const templates = getData(STORAGE_KEYS.TEMPLATES);
    const tmpl = templates.find(t => t.id === id);
    if (!tmpl) return;
    
    document.getElementById('templateId').value = tmpl.id;
    document.getElementById('templateName').value = tmpl.name;
    document.getElementById('templateDuration').value = tmpl.duration;
    document.getElementById('templatePhoto').checked = tmpl.requirePhoto;
    document.getElementById('templateVideo').checked = tmpl.requireVideo;
    
    // Rebuild checklist
    const container = document.getElementById('checklistContainer');
    container.innerHTML = '';
    checklistCounter = 0;
    
    tmpl.checklist.forEach(item => {
        checklistCounter++;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checklist-item';
        itemDiv.innerHTML = `
            <span class="badge bg-primary rounded-circle">${checklistCounter}</span>
            <input type="text" value="${item}" class="checklist-input" required>
            <button type="button" class="btn btn-link text-danger p-0" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        container.appendChild(itemDiv);
    });
    
    new bootstrap.Modal(document.getElementById('templateModal')).show();
}

function deleteTemplate(id) {
    if (!confirm(t('confirmDeleteTemplate'))) return;
    
    let templates = getData(STORAGE_KEYS.TEMPLATES);
    templates = templates.filter(t => t.id !== id);
    saveData(STORAGE_KEYS.TEMPLATES, templates);
    
    showToast(t('templateDeleted'), 'warning');
    renderTemplates();
}

// =============================================
// SCHEDULES MANAGEMENT
// =============================================
function resetScheduleForm() {
    document.getElementById('scheduleForm').reset();
    document.getElementById('scheduleId').value = '';
    const today = new Date().toISOString().split('T')[0];
    const scheduleDateInput = document.getElementById('scheduleDate');
    if (scheduleDateInput) {
        scheduleDateInput.value = today;
    }
    populateScheduleDropdowns();
}

function populateScheduleDropdowns() {
    // Cities
    const branches = getData(STORAGE_KEYS.BRANCHES);
    const cities = [...new Set(branches.map(b => b.city))];
    document.getElementById('scheduleCity').innerHTML = `<option value="">${t('selectCity')}</option>` +
        cities.map(city => `<option value="${city}">${city}</option>`).join('');
    
    // Reset dependent dropdowns
    document.getElementById('scheduleBranch').innerHTML = `<option value="">${t('selectBranch')}</option>`;
    document.getElementById('scheduleFloor').innerHTML = `<option value="">${t('selectFloor')}</option>`;
    document.getElementById('scheduleRoom').innerHTML = `<option value="">${t('selectRoom')}</option>`;
    
    // Templates
    const templates = getData(STORAGE_KEYS.TEMPLATES);
    document.getElementById('scheduleTemplate').innerHTML = `<option value="">${t('selectTask')}</option>` +
        templates.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    
    // Employees
    const employees = getData(STORAGE_KEYS.EMPLOYEES);
    document.getElementById('scheduleEmployee').innerHTML = `<option value="">${t('selectEmployee')}</option>` +
        employees.map(e => `<option value="${e.id}">${e.name} (${e.role})</option>`).join('');
}

function updateScheduleBranches() {
    const city = document.getElementById('scheduleCity').value;
    const branches = getData(STORAGE_KEYS.BRANCHES).filter(b => b.city === city && b.active);
    document.getElementById('scheduleBranch').innerHTML = `<option value="">${t('selectBranch')}</option>` +
        branches.map(b => `<option value="${b.id}">${b.nameAr}</option>`).join('');
    
    document.getElementById('scheduleFloor').innerHTML = `<option value="">${t('selectFloor')}</option>`;
    document.getElementById('scheduleRoom').innerHTML = `<option value="">${t('selectRoom')}</option>`;
}

function updateScheduleFloors() {
    const branchId = document.getElementById('scheduleBranch').value;
    const floors = getData(STORAGE_KEYS.FLOORS).filter(f => f.branchId === branchId);
    document.getElementById('scheduleFloor').innerHTML = `<option value="">${t('selectFloor')}</option>` +
        floors.map(f => `<option value="${f.id}">${f.name}</option>`).join('');
    
    document.getElementById('scheduleRoom').innerHTML = `<option value="">${t('selectRoom')}</option>`;
}

function updateScheduleRooms() {
    const floorId = document.getElementById('scheduleFloor').value;
    const rooms = getData(STORAGE_KEYS.ROOMS).filter(r => r.floorId === floorId);
    document.getElementById('scheduleRoom').innerHTML = `<option value="">${t('selectRoom')}</option>` +
        rooms.map(r => `<option value="${r.id}">${r.name} (${r.type})</option>`).join('');
}

function saveSchedule(e) {
    e.preventDefault();
    
    const schedules = getData(STORAGE_KEYS.SCHEDULES);
    const tasks = getData(STORAGE_KEYS.TASKS);
    const rooms = getData(STORAGE_KEYS.ROOMS);
    const templates = getData(STORAGE_KEYS.TEMPLATES);
    const employees = getData(STORAGE_KEYS.EMPLOYEES);
    
    const id = document.getElementById('scheduleId').value || generateId();
    const roomId = document.getElementById('scheduleRoom').value;
    const templateId = document.getElementById('scheduleTemplate').value;
    const employeeId = document.getElementById('scheduleEmployee').value;
    
    const room = rooms.find(r => r.id === roomId);
    const template = templates.find(t => t.id === templateId);
    const employee = employees.find(e => e.id === employeeId);
    
    const schedule = {
        id: id,
        date: document.getElementById('scheduleDate').value || new Date().toISOString().split('T')[0],
        roomId: roomId,
        location: room ? `${room.city} - ${room.branchName} - ${room.floorName} - ${room.name}` : '',
        templateId: templateId,
        taskName: template ? template.name : '',
        employeeId: employeeId,
        employeeName: employee ? employee.name : '',
        startTime: document.getElementById('scheduleStartTime').value,
        endTime: document.getElementById('scheduleEndTime').value,
        recurrence: document.getElementById('scheduleRecurrence').value
    };
    
    const existingIndex = schedules.findIndex(s => s.id === id);
    if (existingIndex >= 0) {
        schedules[existingIndex] = schedule;
        showToast(t('scheduleUpdated'));
    } else {
        schedules.push(schedule);
        
        // Create a task from this schedule
        const task = {
            id: generateId(),
            scheduleId: schedule.id,
            location: schedule.location,
            taskName: schedule.taskName,
            employeeId: schedule.employeeId,
            employeeName: schedule.employeeName,
            time: `${schedule.startTime} - ${schedule.endTime}`,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        tasks.push(task);
        saveData(STORAGE_KEYS.TASKS, tasks);
        
        showToast(t('scheduleAdded'));
    }
    
    saveData(STORAGE_KEYS.SCHEDULES, schedules);
    bootstrap.Modal.getInstance(document.getElementById('scheduleModal')).hide();
    renderSchedules();
    updateDashboardKPIs();
}

function renderSchedules() {
    const schedules = getData(STORAGE_KEYS.SCHEDULES);
    const tbody = document.getElementById('schedulesTableBody');
    const emptyState = document.getElementById('schedulesEmpty');
    
    if (schedules.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    const selectedDate = document.getElementById('filterScheduleDate') ? document.getElementById('filterScheduleDate').value : '';
    tbody.innerHTML = schedules.filter(sch => {
        return !selectedDate || sch.date === selectedDate;
    }).map((sch, index) => `
        <tr data-date="${sch.date}">
            <td>${index + 1}</td>
            <td>${sch.date}</td>
            <td><small>${sch.location}</small></td>
            <td class="fw-bold">${sch.taskName}</td>
            <td>${sch.employeeName}</td>
            <td>${sch.startTime}</td>
            <td>${sch.endTime}</td>
            <td><span class="badge bg-info">${sch.recurrence}</span></td>
            <td>
                <button class="btn-action btn-delete" onclick="deleteSchedule('${sch.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function changeScheduleDate(days) {
    const dateInput = document.getElementById('filterScheduleDate');
    if (!dateInput) return;
    const currentValue = dateInput.value || new Date().toISOString().split('T')[0];
    const currentDate = new Date(currentValue);
    currentDate.setDate(currentDate.getDate() + days);
    dateInput.value = currentDate.toISOString().split('T')[0];
    filterSchedules();
}

function filterSchedules() {
    renderSchedules();
}

function deleteSchedule(id) {
    if (!confirm(t('confirmDeleteSchedule'))) return;
    
    let schedules = getData(STORAGE_KEYS.SCHEDULES);
    schedules = schedules.filter(s => s.id !== id);
    saveData(STORAGE_KEYS.SCHEDULES, schedules);
    
    showToast(t('scheduleDeleted'), 'warning');
    renderSchedules();
}

// =============================================
// EMPLOYEE TASKS MANAGEMENT
// =============================================
function renderTasks() {
    const tasks = getData(STORAGE_KEYS.TASKS);
    const tbody = document.getElementById('tasksTableBody');
    const emptyState = document.getElementById('tasksEmpty');
    
    if (tasks.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = tasks.map((task, index) => {
        const statusClass = task.status === 'pending' ? 'status-pending' : 
                           task.status === 'done' ? 'status-done' : 'status-canceled';
        const statusText = t(task.status);
        
        return `
            <tr data-status="${task.status}" data-date="${task.date}">
                <td>${index + 1}</td>
                <td><small>${task.location}</small></td>
                <td class="fw-bold">${task.employeeName}</td>
                <td>${task.taskName}</td>
                <td>${task.date} ${task.time}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <select class="form-select form-select-sm" style="width: auto;" onchange="updateTaskStatus('${task.id}', this.value)">
                        <option value="pending" ${task.status === 'pending' ? 'selected' : ''}>${t('pending')}</option>
                        <option value="done" ${task.status === 'done' ? 'selected' : ''}>${t('done')}</option>
                        <option value="canceled" ${task.status === 'canceled' ? 'selected' : ''}>${t('canceled')}</option>
                    </select>
                </td>
            </tr>
        `;
    }).join('');
}

function shiftTaskRange(days) {
    const fromInput = document.getElementById('filterTaskFrom');
    const toInput = document.getElementById('filterTaskTo');
    const today = new Date();
    const fromDate = fromInput && fromInput.value ? new Date(fromInput.value) : new Date(today);
    const toDate = toInput && toInput.value ? new Date(toInput.value) : new Date(today);

    fromDate.setDate(fromDate.getDate() + days);
    toDate.setDate(toDate.getDate() + days);

    if (fromInput) fromInput.value = fromDate.toISOString().split('T')[0];
    if (toInput) toInput.value = toDate.toISOString().split('T')[0];
    filterTasks();
}

function updateTaskStatus(id, status) {
    const tasks = getData(STORAGE_KEYS.TASKS);
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex >= 0) {
        tasks[taskIndex].status = status;
        saveData(STORAGE_KEYS.TASKS, tasks);
        
        const statusText = t(status);
        showToast(`${t('taskStatusUpdated')} ${statusText}`);
        renderTasks();
        updateDashboardKPIs();
    }
}

function filterTasks() {
    const filter = document.getElementById('filterTaskStatus').value;
    const startDate = document.getElementById('filterTaskFrom').value;
    const endDate = document.getElementById('filterTaskTo').value;
    const rows = document.querySelectorAll('#tasksTableBody tr');

    rows.forEach(row => {
        const rowStatus = row.dataset.status;
        const rowDate = row.dataset.date;
        let visible = filter === 'all' || rowStatus === filter;

        if (visible && startDate) {
            visible = rowDate >= startDate;
        }
        if (visible && endDate) {
            visible = rowDate <= endDate;
        }

        row.style.display = visible ? '' : 'none';
    });
}

// =============================================
// SIDEBAR TOGGLE
// =============================================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.toggle('active');
    overlay?.classList.toggle('active');
}

function closeSidebarOnMobile() {
    if (window.innerWidth > 768) return;

    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (!sidebar?.classList.contains('active')) return;

    sidebar.classList.remove('active');
    overlay?.classList.remove('active');
}

function logout() {
    const modalEl = document.getElementById('logoutConfirmModal');
    if (!modalEl || typeof bootstrap === 'undefined') {
        confirmLogout();
        return;
    }

    const logoutModal = new bootstrap.Modal(modalEl);
    logoutModal.show();
}

function confirmLogout() {
    const modalEl = document.getElementById('logoutConfirmModal');
    if (modalEl && typeof bootstrap !== 'undefined') {
        const existing = bootstrap.Modal.getInstance(modalEl);
        existing?.hide();
    }

    localStorage.removeItem('envUserEmail');
    localStorage.removeItem('envUserName');
    window.location.href = 'home.html';
}

// =============================================
// SAMPLE DATA INITIALIZATION
// =============================================
function initializeSampleData() {
    // Check if sample data already exists
    if (getData(STORAGE_KEYS.BRANCHES).length > 0) return;
    
    // Sample Branches
    const sampleBranches = [
        { id: 'br1', city: 'الرياض', nameAr: 'فرع العليا', nameEn: 'Olaya Branch', lat: '24.7136', lng: '46.6753', active: true },
        { id: 'br2', city: 'الرياض', nameAr: 'فرع الملز', nameEn: 'Malaz Branch', lat: '24.6748', lng: '46.7219', active: true },
        { id: 'br3', city: 'جدة', nameAr: 'فرع الكورنيش', nameEn: 'Corniche Branch', lat: '21.5433', lng: '39.1728', active: true },
        { id: 'br4', city: 'جدة', nameAr: 'فرع التحلية', nameEn: 'Tahlia Branch', lat: '21.5811', lng: '39.1265', active: true },
        { id: 'br5', city: 'الدمام', nameAr: 'فرع الخبر', nameEn: 'Khobar Branch', lat: '26.2172', lng: '50.1971', active: true },
        { id: 'br6', city: 'مكة المكرمة', nameAr: 'فرع العزيزية', nameEn: 'Aziziyah Branch', lat: '21.4225', lng: '39.8262', active: false }
    ];
    saveData(STORAGE_KEYS.BRANCHES, sampleBranches);
    
    // Sample Floors
    const sampleFloors = [
        { id: 'fl1', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', name: 'الدور الأرضي' },
        { id: 'fl2', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', name: 'الدور الأول' },
        { id: 'fl3', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', name: 'الدور الثاني' },
        { id: 'fl4', city: 'الرياض', branchId: 'br2', branchName: 'فرع الملز', name: 'الدور الأرضي' },
        { id: 'fl5', city: 'الرياض', branchId: 'br2', branchName: 'فرع الملز', name: 'الدور الأول' },
        { id: 'fl6', city: 'جدة', branchId: 'br3', branchName: 'فرع الكورنيش', name: 'الدور الأرضي' },
        { id: 'fl7', city: 'جدة', branchId: 'br3', branchName: 'فرع الكورنيش', name: 'الدور الأول' },
        { id: 'fl8', city: 'جدة', branchId: 'br4', branchName: 'فرع التحلية', name: 'الدور الأرضي' },
        { id: 'fl9', city: 'الدمام', branchId: 'br5', branchName: 'فرع الخبر', name: 'الدور الأرضي' },
        { id: 'fl10', city: 'الدمام', branchId: 'br5', branchName: 'فرع الخبر', name: 'الدور الأول' }
    ];
    saveData(STORAGE_KEYS.FLOORS, sampleFloors);
    
    // Sample Rooms
    const sampleRooms = [
        { id: 'rm1', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', floorId: 'fl1', floorName: 'الدور الأرضي', name: 'قاعة الاستقبال', type: 'hall', qrCode: 'QR-RM1' },
        { id: 'rm2', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', floorId: 'fl1', floorName: 'الدور الأرضي', name: 'دورة المياه - رجال', type: 'bathroom', qrCode: 'QR-RM2' },
        { id: 'rm3', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', floorId: 'fl1', floorName: 'الدور الأرضي', name: 'دورة المياه - نساء', type: 'bathroom', qrCode: 'QR-RM3' },
        { id: 'rm4', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', floorId: 'fl2', floorName: 'الدور الأول', name: 'مكتب المدير', type: 'office', qrCode: 'QR-RM4' },
        { id: 'rm5', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', floorId: 'fl2', floorName: 'الدور الأول', name: 'غرفة الاجتماعات', type: 'meeting', qrCode: 'QR-RM5' },
        { id: 'rm6', city: 'الرياض', branchId: 'br2', branchName: 'فرع الملز', floorId: 'fl4', floorName: 'الدور الأرضي', name: 'المدخل الرئيسي', type: 'hall', qrCode: 'QR-RM6' },
        { id: 'rm7', city: 'جدة', branchId: 'br3', branchName: 'فرع الكورنيش', floorId: 'fl6', floorName: 'الدور الأرضي', name: 'صالة العملاء', type: 'hall', qrCode: 'QR-RM7' },
        { id: 'rm8', city: 'جدة', branchId: 'br3', branchName: 'فرع الكورنيش', floorId: 'fl6', floorName: 'الدور الأرضي', name: 'المطبخ', type: 'kitchen', qrCode: 'QR-RM8' },
        { id: 'rm9', city: 'الدمام', branchId: 'br5', branchName: 'فرع الخبر', floorId: 'fl9', floorName: 'الدور الأرضي', name: 'قاعة الانتظار', type: 'hall', qrCode: 'QR-RM9' },
        { id: 'rm10', city: 'الدمام', branchId: 'br5', branchName: 'فرع الخبر', floorId: 'fl10', floorName: 'الدور الأول', name: 'غرفة الخوادم', type: 'other', qrCode: 'QR-RM10' }
    ];
    saveData(STORAGE_KEYS.ROOMS, sampleRooms);
    
    // Sample Employees
    const sampleEmployees = [
        { id: 'emp1', name: 'أحمد محمد العتيبي', empId: 'EMP-001', email: 'ahmed@envcare.sa', role: 'manager', phone: '0551234567', password: '****' },
        { id: 'emp2', name: 'محمد عبدالله الغامدي', empId: 'EMP-002', email: 'mohammed@envcare.sa', role: 'supervisor', phone: '0552345678', password: '****' },
        { id: 'emp3', name: 'خالد سعود الدوسري', empId: 'EMP-003', email: 'khaled@envcare.sa', role: 'worker', phone: '0553456789', password: '****' },
        { id: 'emp4', name: 'عبدالرحمن فهد القحطاني', empId: 'EMP-004', email: 'abdulrahman@envcare.sa', role: 'worker', phone: '0554567890', password: '****' },
        { id: 'emp5', name: 'سعد ناصر المالكي', empId: 'EMP-005', email: 'saad@envcare.sa', role: 'worker', phone: '0555678901', password: '****' },
        { id: 'emp6', name: 'فيصل خالد الشهري', empId: 'EMP-006', email: 'faisal@envcare.sa', role: 'supervisor', phone: '0556789012', password: '****' },
        { id: 'emp7', name: 'تركي عبدالعزيز الحربي', empId: 'EMP-007', email: 'turki@envcare.sa', role: 'worker', phone: '0557890123', password: '****' },
        { id: 'emp8', name: 'ماجد سلمان الزهراني', empId: 'EMP-008', email: 'majed@envcare.sa', role: 'worker', phone: '0558901234', password: '****' }
    ];
    saveData(STORAGE_KEYS.EMPLOYEES, sampleEmployees);
    
    // Sample Templates
    const sampleTemplates = [
        { id: 'tmp1', name: 'تنظيف شامل للمكاتب', duration: '45', requirePhoto: true, requireVideo: false, checklist: ['مسح الأسطح', 'تنظيف الأرضيات', 'إفراغ سلة المهملات', 'ترتيب الأثاث', 'تنظيف النوافذ'] },
        { id: 'tmp2', name: 'تنظيف دورات المياه', duration: '30', requirePhoto: true, requireVideo: true, checklist: ['تنظيف المرايا', 'تعقيم الأحواض', 'تنظيف الأرضيات', 'تعبئة المناديل', 'تعبئة الصابون'] },
        { id: 'tmp3', name: 'تنظيف قاعات الاجتماعات', duration: '25', requirePhoto: true, requireVideo: false, checklist: ['ترتيب الكراسي', 'مسح الطاولة', 'تنظيف السبورة', 'فحص الأجهزة'] },
        { id: 'tmp4', name: 'تنظيف المطبخ', duration: '40', requirePhoto: true, requireVideo: false, checklist: ['تنظيف الأسطح', 'غسل الأطباق', 'تنظيف الأجهزة', 'ترتيب الخزائن', 'إفراغ النفايات'] },
        { id: 'tmp5', name: 'فحص وصيانة يومية', duration: '20', requirePhoto: false, requireVideo: false, checklist: ['فحص الإضاءة', 'فحص التكييف', 'فحص النظافة العامة'] }
    ];
    saveData(STORAGE_KEYS.TEMPLATES, sampleTemplates);
    
    // Sample Schedules
    const sampleSchedules = [
        { id: 'sch1', date: '2026-03-17', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', floorId: 'fl1', floorName: 'الدور الأرضي', roomId: 'rm1', roomName: 'قاعة الاستقبال', templateId: 'tmp1', templateName: 'تنظيف شامل للمكاتب', employeeId: 'emp3', employeeName: 'خالد سعود الدوسري', startTime: '08:00', endTime: '09:00', recurrence: 'daily' },
        { id: 'sch2', date: '2026-03-17', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', floorId: 'fl1', floorName: 'الدور الأرضي', roomId: 'rm2', roomName: 'دورة المياه - رجال', templateId: 'tmp2', templateName: 'تنظيف دورات المياه', employeeId: 'emp4', employeeName: 'عبدالرحمن فهد القحطاني', startTime: '09:00', endTime: '09:30', recurrence: 'daily' },
        { id: 'sch3', date: '2026-03-17', city: 'الرياض', branchId: 'br1', branchName: 'فرع العليا', floorId: 'fl2', floorName: 'الدور الأول', roomId: 'rm5', roomName: 'غرفة الاجتماعات', templateId: 'tmp3', templateName: 'تنظيف قاعات الاجتماعات', employeeId: 'emp3', employeeName: 'خالد سعود الدوسري', startTime: '10:00', endTime: '10:30', recurrence: 'weekly' },
        { id: 'sch4', date: '2026-03-17', city: 'جدة', branchId: 'br3', branchName: 'فرع الكورنيش', floorId: 'fl6', floorName: 'الدور الأرضي', roomId: 'rm8', roomName: 'المطبخ', templateId: 'tmp4', templateName: 'تنظيف المطبخ', employeeId: 'emp7', employeeName: 'تركي عبدالعزيز الحربي', startTime: '14:00', endTime: '14:45', recurrence: 'daily' }
    ];
    saveData(STORAGE_KEYS.SCHEDULES, sampleSchedules);
    
    // Sample Tasks (Employee Tasks)
    const today = new Date().toISOString().split('T')[0];
    const sampleTasks = [
        { id: 'tsk1', scheduleId: 'sch1', scheduleName: 'تنظيف شامل للمكاتب', roomName: 'قاعة الاستقبال', employeeId: 'emp3', employeeName: 'خالد سعود الدوسري', date: today, time: '08:00', status: 'done' },
        { id: 'tsk2', scheduleId: 'sch2', scheduleName: 'تنظيف دورات المياه', roomName: 'دورة المياه - رجال', employeeId: 'emp4', employeeName: 'عبدالرحمن فهد القحطاني', date: today, time: '09:00', status: 'done' },
        { id: 'tsk3', scheduleId: 'sch3', scheduleName: 'تنظيف قاعات الاجتماعات', roomName: 'غرفة الاجتماعات', employeeId: 'emp3', employeeName: 'خالد سعود الدوسري', date: today, time: '10:00', status: 'pending' },
        { id: 'tsk4', scheduleId: 'sch4', scheduleName: 'تنظيف المطبخ', roomName: 'المطبخ', employeeId: 'emp7', employeeName: 'تركي عبدالعزيز الحربي', date: today, time: '14:00', status: 'pending' },
        { id: 'tsk5', scheduleId: 'sch1', scheduleName: 'تنظيف شامل للمكاتب', roomName: 'قاعة الاستقبال', employeeId: 'emp5', employeeName: 'سعد ناصر المالكي', date: today, time: '16:00', status: 'canceled' },
        { id: 'tsk6', scheduleId: 'sch2', scheduleName: 'تنظيف دورات المياه', roomName: 'دورة المياه - رجال', employeeId: 'emp8', employeeName: 'ماجد سلمان الزهراني', date: today, time: '11:00', status: 'done' },
        { id: 'tsk7', scheduleId: 'sch3', scheduleName: 'تنظيف قاعات الاجتماعات', roomName: 'غرفة الاجتماعات', employeeId: 'emp4', employeeName: 'عبدالرحمن فهد القحطاني', date: today, time: '15:00', status: 'pending' },
        { id: 'tsk8', scheduleId: 'sch4', scheduleName: 'تنظيف المطبخ', roomName: 'المطبخ', employeeId: 'emp5', employeeName: 'سعد ناصر المالكي', date: today, time: '17:00', status: 'pending' }
    ];
    saveData(STORAGE_KEYS.TASKS, sampleTasks);
    
    console.log('✅ Sample data initialized successfully!');
}

// =============================================
// CHART INITIALIZATION
// =============================================
let mainChart = null; // Store chart instance globally for updates

function updateChart() {
    const ctx = document.getElementById('mainChart');
    if (!ctx) return;

    const lang = getCurrentLang();
    const dayLabels = lang === 'ar' 
        ? ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
        : ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    
    const completedLabel = lang === 'ar' ? 'مكتملة' : 'Completed';
    const pendingLabel = lang === 'ar' ? 'قيد الانتظار' : 'Pending';
    const canceledLabel = lang === 'ar' ? 'ملغاة' : 'Canceled';
    
    // Destroy existing chart if it exists
    if (mainChart) {
        mainChart.destroy();
    }

    // Create new chart with RTL/LTR support
    mainChart = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: dayLabels,
            datasets: [
                {
                    label: completedLabel,
                    data: [12, 19, 15, 17, 14, 13, 8],
                    backgroundColor: '#10B981',
                    borderRadius: 4
                },
                {
                    label: pendingLabel,
                    data: [5, 3, 4, 2, 6, 4, 3],
                    backgroundColor: '#F59E0B',
                    borderRadius: 4
                },
                {
                    label: canceledLabel,
                    data: [1, 0, 2, 1, 0, 1, 0],
                    backgroundColor: '#EF4444',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { 
                    beginAtZero: true, 
                    grid: { borderDash: [2, 4] },
                    // RTL support for Y-axis
                    position: lang === 'ar' ? 'right' : 'left'
                },
                x: { 
                    grid: { display: false },
                    // Reverse X-axis for RTL
                    reverse: lang === 'ar'
                }
            },
            plugins: {
                legend: { 
                    position: 'bottom', 
                    align: lang === 'ar' ? 'start' : 'end',
                    rtl: lang === 'ar',
                    labels: {
                        font: {
                            family: lang === 'ar' ? 'Cairo' : 'Inter'
                        }
                    }
                },
                tooltip: {
                    rtl: lang === 'ar',
                    titleFont: {
                        family: lang === 'ar' ? 'Cairo' : 'Inter'
                    },
                    bodyFont: {
                        family: lang === 'ar' ? 'Cairo' : 'Inter'
                    }
                }
            }
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    // Initialize Language
    initLanguage();
    
    // Initialize Sample Data
    initializeSampleData();
    
    // Initialize Dashboard
    updateDashboardKPIs();
    
    // Render initial data
    renderBranches();
    
    // Draw Chart with RTL/LTR support
    updateChart();

    // Auto-close sidebar on mobile after selecting any menu item
    const sidebar = document.getElementById('sidebar');
    sidebar?.addEventListener('click', function(event) {
        const clickedNavItem = event.target.closest('.nav-item');
        if (!clickedNavItem) return;

        // Let existing click handlers run first, then close mobile sidebar
        setTimeout(closeSidebarOnMobile, 0);
    });
});
