// =============================================
// EnvCare Translations System
// Bilingual Support: Arabic (ar) & English (en)
// =============================================

const translations = {
    ar: {
        // Page Titles & Subtitles
        dashboard_title: 'لوحة التحكم',
        dashboard_subtitle: 'نظرة عامة على سير العمل',
        branches_title: 'إدارة الفروع',
        branches_subtitle: 'إضافة وتعديل الفروع',
        floors_title: 'إدارة الأدوار',
        floors_subtitle: 'إضافة وتعديل الأدوار',
        rooms_title: 'إدارة الغرف',
        rooms_subtitle: 'إضافة وتعديل الغرف',
        employees_title: 'إدارة الموظفين',
        employees_subtitle: 'إضافة وتعديل بيانات الموظفين',
        templates_title: 'قوالب المهام',
        templates_subtitle: 'إنشاء وتعديل قوالب المهام',
        schedules_title: 'الجداول الزمنية',
        schedules_subtitle: 'جدولة المهام للموظفين',
        tasks_title: 'مهام الموظفين',
        tasks_subtitle: 'متابعة حالة المهام',

        // Sidebar Navigation
        nav_dashboard: 'لوحة التحكم',
        nav_location_management: 'إدارة المواقع',
        nav_branches: 'الفروع',
        nav_floors: 'الأدوار',
        nav_rooms: 'الغرف',
        nav_hr: 'الموارد البشرية',
        nav_employees: 'الموظفين',
        nav_operations: 'إدارة العمليات',
        nav_templates: 'قوالب المهام',
        nav_schedules: 'الجداول الزمنية',
        nav_tasks: 'مهام الموظفين',
        nav_home: 'الصفحة الرئيسية',
        nav_logout: 'تسجيل خروج',
        nav_menu: 'القائمة',

        // KPI Cards
        kpi_total_branches: 'إجمالي الفروع',
        kpi_employees: 'الموظفين',
        kpi_pending_tasks: 'المهام قيد التنفيذ',
        kpi_completed_tasks: 'المهام المكتملة',
        kpi_active: 'نشط',
        kpi_waiting: 'قيد الانتظار',

        // Dashboard
        task_analysis_weekly: 'تحليل المهام (أسبوعياً)',
        this_week: 'هذا الأسبوع',
        last_week: 'الأسبوع الماضي',
        recent_activities: 'آخر النشاطات',
        new_employee_added: 'تم إضافة موظف جديد',
        task_completed: 'تم إكمال مهمة',
        new_task_scheduled: 'مهمة جديدة مجدولة',
        minutes_ago: 'قبل {0} دقائق',
        hour_ago: 'قبل ساعة',

        // Chart Labels
        chart_completed: 'مكتملة',
        chart_pending: 'قيد الانتظار',
        chart_canceled: 'ملغاة',
        chart_days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],

        // Notifications
        notifications: 'الإشعارات',
        new_branch_added: 'تم إضافة فرع جديد',
        late_task: 'مهمة متأخرة',

        // Table Headers - Branches
        th_number: '#',
        th_city: 'المدينة',
        th_branch_name_ar: 'اسم الفرع (عربي)',
        th_branch_name_en: 'اسم الفرع (إنجليزي)',
        th_coordinates: 'الإحداثيات',
        th_status: 'الحالة',
        th_actions: 'الإجراءات',

        // Table Headers - Floors
        th_branch: 'الفرع',
        th_floor_name: 'اسم الدور',
        th_room_count: 'عدد الغرف',

        // Table Headers - Rooms
        th_location: 'الموقع',
        th_room_name: 'اسم الغرفة',
        th_room_type: 'نوع الغرفة',
        th_qr_code: 'رمز QR',

        // Table Headers - Employees
        th_name: 'الاسم',
        th_id_number: 'رقم الهوية',
        th_email: 'البريد الإلكتروني',
        th_role: 'الدور الوظيفي',
        th_phone: 'رقم الجوال',

        // Table Headers - Templates
        th_task_name: 'اسم المهمة',
        th_expected_duration: 'المدة المتوقعة',
        th_photo_required: 'صورة مطلوبة',
        th_video_required: 'فيديو مطلوب',
        th_checklist: 'قائمة التحقق',

        // Table Headers - Schedules
        th_task: 'المهمة',
        th_employee: 'الموظف',
        th_start_time: 'وقت البدء',
        th_end_time: 'وقت الانتهاء',
        th_recurrence: 'التكرار',

        // Table Headers - Tasks
        th_responsible_employee: 'الموظف المسؤول',
        th_time: 'الوقت',
        th_change_status: 'تغيير الحالة',

        // Status Labels
        status_active: 'نشط',
        status_inactive: 'غير نشط',
        status_pending: 'قيد الانتظار',
        status_done: 'تم الإنجاز',
        status_canceled: 'ملغاة',

        // Buttons
        btn_add_branch: 'إضافة فرع',
        btn_add_floor: 'إضافة دور',
        btn_add_room: 'إضافة غرفة',
        btn_add_employee: 'إضافة موظف',
        btn_add_template: 'إضافة قالب',
        btn_add_schedule: 'إضافة جدول',
        btn_save: 'حفظ',
        btn_save_branch: 'حفظ الفرع',
        btn_save_floor: 'حفظ الدور',
        btn_save_room: 'حفظ الغرفة',
        btn_save_employee: 'حفظ الموظف',
        btn_save_template: 'حفظ القالب',
        btn_save_schedule: 'حفظ الجدول',
        btn_add_step: 'إضافة خطوة',

        // Modal Titles
        modal_add_branch: 'إضافة فرع جديد',
        modal_add_floor: 'إضافة دور جديد',
        modal_add_room: 'إضافة غرفة جديدة',
        modal_add_employee: 'إضافة موظف جديد',
        modal_add_template: 'إنشاء قالب مهمة',
        modal_add_schedule: 'إضافة جدول زمني',
        modal_select_location: 'تحديد الموقع',

        // Form Labels
        label_city: 'المدينة',
        label_select_city: 'اختر المدينة...',
        label_branch_name_ar: 'اسم الفرع (عربي)',
        label_branch_name_en: 'اسم الفرع (English)',
        label_latitude: 'خط العرض (Latitude)',
        label_longitude: 'خط الطول (Longitude)',
        label_branch_active: 'الفرع نشط',
        label_select_branch: 'اختر الفرع...',
        label_floor_name: 'اسم الدور',
        label_select_floor: 'اختر الدور...',
        label_room_name: 'اسم الغرفة',
        label_room_type: 'نوع الغرفة',
        label_select_type: 'اختر النوع...',
        label_full_name: 'الاسم الكامل',
        label_id_number: 'رقم الهوية',
        label_email: 'البريد الإلكتروني',
        label_phone: 'رقم الجوال',
        label_role: 'الدور الوظيفي',
        label_select_role: 'اختر الدور...',
        label_password: 'كلمة المرور للنظام',
        label_task_name: 'اسم المهمة',
        label_expected_duration: 'المدة المتوقعة (دقيقة)',
        label_photo_required: 'صورة مطلوبة بعد الإنجاز',
        label_video_required: 'فيديو مطلوب بعد الإنجاز',
        label_checklist: 'قائمة التحقق (Checklist)',
        label_enter_step: 'أدخل الخطوة...',
        label_select_task: 'اختر المهمة...',
        label_select_employee: 'اختر الموظف...',
        label_start_time: 'وقت البدء',
        label_end_time: 'وقت الانتهاء',
        label_recurrence: 'التكرار',
        label_all_statuses: 'جميع الحالات',

        // Cities
        city_riyadh: 'الرياض',
        city_jeddah: 'جدة',
        city_dammam: 'الدمام',
        city_makkah: 'مكة المكرمة',
        city_madinah: 'المدينة المنورة',

        // Room Types
        room_office: 'مكتب',
        room_bathroom: 'حمام',
        room_meeting: 'قاعة اجتماعات',
        room_kitchen: 'مطبخ',
        room_storage: 'مستودع',
        room_corridor: 'ممر',
        room_reception: 'استقبال',

        // Roles
        role_manager: 'مدير',
        role_supervisor: 'مشرف',
        role_worker: 'عامل',

        // Recurrence
        recurrence_once: 'مرة واحدة',
        recurrence_daily: 'يومياً',
        recurrence_hourly: 'كل ساعة',
        recurrence_weekly: 'أسبوعياً',

        // Empty States
        empty_branches: 'لا توجد فروع مضافة. ابدأ بإضافة فرع جديد.',
        empty_floors: 'لا توجد أدوار مضافة. أضف فروعاً أولاً ثم أضف الأدوار.',
        empty_rooms: 'لا توجد غرف مضافة. أضف أدواراً أولاً ثم أضف الغرف.',
        empty_employees: 'لا يوجد موظفين مضافين. ابدأ بإضافة موظف جديد.',
        empty_templates: 'لا توجد قوالب مهام. ابدأ بإنشاء قالب مهمة جديد.',
        empty_schedules: 'لا توجد جداول زمنية. أضف قوالب مهام وموظفين أولاً.',
        empty_tasks: 'لا توجد مهام. أضف جداول زمنية لإنشاء المهام.',

        // Toast Messages
        toast_branch_added: 'تم إضافة الفرع بنجاح',
        toast_branch_updated: 'تم تحديث الفرع بنجاح',
        toast_branch_deleted: 'تم حذف الفرع بنجاح',
        toast_floor_added: 'تم إضافة الدور بنجاح',
        toast_floor_updated: 'تم تحديث الدور بنجاح',
        toast_floor_deleted: 'تم حذف الدور بنجاح',
        toast_room_added: 'تم إضافة الغرفة بنجاح',
        toast_room_updated: 'تم تحديث الغرفة بنجاح',
        toast_room_deleted: 'تم حذف الغرفة بنجاح',
        toast_employee_added: 'تم إضافة الموظف بنجاح',
        toast_employee_updated: 'تم تحديث بيانات الموظف بنجاح',
        toast_employee_deleted: 'تم حذف الموظف بنجاح',
        toast_template_added: 'تم إضافة قالب المهمة بنجاح',
        toast_template_updated: 'تم تحديث قالب المهمة بنجاح',
        toast_template_deleted: 'تم حذف قالب المهمة بنجاح',
        toast_schedule_added: 'تم إضافة الجدول الزمني وإنشاء المهمة بنجاح',
        toast_schedule_updated: 'تم تحديث الجدول الزمني بنجاح',
        toast_schedule_deleted: 'تم حذف الجدول الزمني بنجاح',
        toast_task_updated: 'تم تحديث حالة المهمة إلى: {0}',
        toast_data_reloaded: 'تم إعادة تحميل البيانات بنجاح',

        // Confirm Dialogs
        confirm_delete_branch: 'هل أنت متأكد من حذف هذا الفرع؟',
        confirm_delete_floor: 'هل أنت متأكد من حذف هذا الدور؟',
        confirm_delete_room: 'هل أنت متأكد من حذف هذه الغرفة؟',
        confirm_delete_employee: 'هل أنت متأكد من حذف هذا الموظف؟',
        confirm_delete_template: 'هل أنت متأكد من حذف قالب المهمة هذا؟',
        confirm_delete_schedule: 'هل أنت متأكد من حذف هذا الجدول الزمني؟',
        confirm_reload_data: 'هل أنت متأكد من إعادة تحميل البيانات التجريبية؟ سيتم حذف جميع البيانات الحالية.',

        // Placeholders
        placeholder_headquarters: 'مثال: المقر الرئيسي',
        placeholder_headquarters_en: 'e.g. Headquarters',
        placeholder_ground_floor: 'مثال: الدور الأرضي',
        placeholder_office: 'مثال: مكتب 101',
        placeholder_name: 'أحمد محمد',
        placeholder_id: '1234567890',
        placeholder_email: 'email@example.com',
        placeholder_phone: '05xxxxxxxx',
        placeholder_password: '******',
        placeholder_task_name: 'مثال: تنظيف شامل',
        placeholder_duration: '30',

        // Units
        unit_minutes: 'دقيقة',
        unit_room: 'غرفة',
        unit_step: 'خطوة',

        // Company Name
        company_name: 'شركة رؤية البيئة المستدامة',
        company_name_en: 'Company ruyat albeeah almustadamah'
    },
    en: {
        // Page Titles & Subtitles
        dashboard_title: 'Dashboard',
        dashboard_subtitle: 'Workflow Overview',
        branches_title: 'Branches Management',
        branches_subtitle: 'Add and Edit Branches',
        floors_title: 'Floors Management',
        floors_subtitle: 'Add and Edit Floors',
        rooms_title: 'Rooms Management',
        rooms_subtitle: 'Add and Edit Rooms',
        employees_title: 'Employees Management',
        employees_subtitle: 'Add and Edit Employee Data',
        templates_title: 'Task Templates',
        templates_subtitle: 'Create and Edit Task Templates',
        schedules_title: 'Schedules',
        schedules_subtitle: 'Schedule Tasks for Employees',
        tasks_title: 'Employee Tasks',
        tasks_subtitle: 'Track Task Status',

        // Sidebar Navigation
        nav_dashboard: 'Dashboard',
        nav_location_management: 'Location Management',
        nav_branches: 'Branches',
        nav_floors: 'Floors',
        nav_rooms: 'Rooms',
        nav_hr: 'Human Resources',
        nav_employees: 'Employees',
        nav_operations: 'Operations Management',
        nav_templates: 'Task Templates',
        nav_schedules: 'Schedules',
        nav_tasks: 'Employee Tasks',
        nav_home: 'Home Page',
        nav_logout: 'Logout',
        nav_menu: 'Menu',

        // KPI Cards
        kpi_total_branches: 'Total Branches',
        kpi_employees: 'Employees',
        kpi_pending_tasks: 'Pending Tasks',
        kpi_completed_tasks: 'Completed Tasks',
        kpi_active: 'Active',
        kpi_waiting: 'Pending',

        // Dashboard
        task_analysis_weekly: 'Task Analysis (Weekly)',
        this_week: 'This Week',
        last_week: 'Last Week',
        recent_activities: 'Recent Activities',
        new_employee_added: 'New Employee Added',
        task_completed: 'Task Completed',
        new_task_scheduled: 'New Task Scheduled',
        minutes_ago: '{0} minutes ago',
        hour_ago: '1 hour ago',

        // Chart Labels
        chart_completed: 'Completed',
        chart_pending: 'Pending',
        chart_canceled: 'Canceled',
        chart_days: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],

        // Notifications
        notifications: 'Notifications',
        new_branch_added: 'New Branch Added',
        late_task: 'Late Task',

        // Table Headers - Branches
        th_number: '#',
        th_city: 'City',
        th_branch_name_ar: 'Branch Name (Arabic)',
        th_branch_name_en: 'Branch Name (English)',
        th_coordinates: 'Coordinates',
        th_status: 'Status',
        th_actions: 'Actions',

        // Table Headers - Floors
        th_branch: 'Branch',
        th_floor_name: 'Floor Name',
        th_room_count: 'Room Count',

        // Table Headers - Rooms
        th_location: 'Location',
        th_room_name: 'Room Name',
        th_room_type: 'Room Type',
        th_qr_code: 'QR Code',

        // Table Headers - Employees
        th_name: 'Name',
        th_id_number: 'ID Number',
        th_email: 'Email',
        th_role: 'Role',
        th_phone: 'Phone',

        // Table Headers - Templates
        th_task_name: 'Task Name',
        th_expected_duration: 'Expected Duration',
        th_photo_required: 'Photo Required',
        th_video_required: 'Video Required',
        th_checklist: 'Checklist',

        // Table Headers - Schedules
        th_task: 'Task',
        th_employee: 'Employee',
        th_start_time: 'Start Time',
        th_end_time: 'End Time',
        th_recurrence: 'Recurrence',

        // Table Headers - Tasks
        th_responsible_employee: 'Responsible Employee',
        th_time: 'Time',
        th_change_status: 'Change Status',

        // Status Labels
        status_active: 'Active',
        status_inactive: 'Inactive',
        status_pending: 'Pending',
        status_done: 'Completed',
        status_canceled: 'Canceled',

        // Buttons
        btn_add_branch: 'Add Branch',
        btn_add_floor: 'Add Floor',
        btn_add_room: 'Add Room',
        btn_add_employee: 'Add Employee',
        btn_add_template: 'Add Template',
        btn_add_schedule: 'Add Schedule',
        btn_save: 'Save',
        btn_save_branch: 'Save Branch',
        btn_save_floor: 'Save Floor',
        btn_save_room: 'Save Room',
        btn_save_employee: 'Save Employee',
        btn_save_template: 'Save Template',
        btn_save_schedule: 'Save Schedule',
        btn_add_step: 'Add Step',

        // Modal Titles
        modal_add_branch: 'Add New Branch',
        modal_add_floor: 'Add New Floor',
        modal_add_room: 'Add New Room',
        modal_add_employee: 'Add New Employee',
        modal_add_template: 'Create Task Template',
        modal_add_schedule: 'Add Schedule',
        modal_select_location: 'Select Location',

        // Form Labels
        label_city: 'City',
        label_select_city: 'Select City...',
        label_branch_name_ar: 'Branch Name (Arabic)',
        label_branch_name_en: 'Branch Name (English)',
        label_latitude: 'Latitude',
        label_longitude: 'Longitude',
        label_branch_active: 'Branch Active',
        label_select_branch: 'Select Branch...',
        label_floor_name: 'Floor Name',
        label_select_floor: 'Select Floor...',
        label_room_name: 'Room Name',
        label_room_type: 'Room Type',
        label_select_type: 'Select Type...',
        label_full_name: 'Full Name',
        label_id_number: 'ID Number',
        label_email: 'Email Address',
        label_phone: 'Phone Number',
        label_role: 'Job Role',
        label_select_role: 'Select Role...',
        label_password: 'System Password',
        label_task_name: 'Task Name',
        label_expected_duration: 'Expected Duration (minutes)',
        label_photo_required: 'Photo Required After Completion',
        label_video_required: 'Video Required After Completion',
        label_checklist: 'Checklist',
        label_enter_step: 'Enter step...',
        label_select_task: 'Select Task...',
        label_select_employee: 'Select Employee...',
        label_start_time: 'Start Time',
        label_end_time: 'End Time',
        label_recurrence: 'Recurrence',
        label_all_statuses: 'All Statuses',

        // Cities
        city_riyadh: 'Riyadh',
        city_jeddah: 'Jeddah',
        city_dammam: 'Dammam',
        city_makkah: 'Makkah',
        city_madinah: 'Madinah',

        // Room Types
        room_office: 'Office',
        room_bathroom: 'Bathroom',
        room_meeting: 'Meeting Room',
        room_kitchen: 'Kitchen',
        room_storage: 'Storage',
        room_corridor: 'Corridor',
        room_reception: 'Reception',

        // Roles
        role_manager: 'Manager',
        role_supervisor: 'Supervisor',
        role_worker: 'Worker',

        // Recurrence
        recurrence_once: 'Once',
        recurrence_daily: 'Daily',
        recurrence_hourly: 'Hourly',
        recurrence_weekly: 'Weekly',

        // Empty States
        empty_branches: 'No branches added. Start by adding a new branch.',
        empty_floors: 'No floors added. Add branches first, then add floors.',
        empty_rooms: 'No rooms added. Add floors first, then add rooms.',
        empty_employees: 'No employees added. Start by adding a new employee.',
        empty_templates: 'No task templates. Start by creating a new task template.',
        empty_schedules: 'No schedules. Add task templates and employees first.',
        empty_tasks: 'No tasks. Add schedules to create tasks.',

        // Toast Messages
        toast_branch_added: 'Branch added successfully',
        toast_branch_updated: 'Branch updated successfully',
        toast_branch_deleted: 'Branch deleted successfully',
        toast_floor_added: 'Floor added successfully',
        toast_floor_updated: 'Floor updated successfully',
        toast_floor_deleted: 'Floor deleted successfully',
        toast_room_added: 'Room added successfully',
        toast_room_updated: 'Room updated successfully',
        toast_room_deleted: 'Room deleted successfully',
        toast_employee_added: 'Employee added successfully',
        toast_employee_updated: 'Employee data updated successfully',
        toast_employee_deleted: 'Employee deleted successfully',
        toast_template_added: 'Task template added successfully',
        toast_template_updated: 'Task template updated successfully',
        toast_template_deleted: 'Task template deleted successfully',
        toast_schedule_added: 'Schedule added and task created successfully',
        toast_schedule_updated: 'Schedule updated successfully',
        toast_schedule_deleted: 'Schedule deleted successfully',
        toast_task_updated: 'Task status updated to: {0}',
        toast_data_reloaded: 'Data reloaded successfully',

        // Confirm Dialogs
        confirm_delete_branch: 'Are you sure you want to delete this branch?',
        confirm_delete_floor: 'Are you sure you want to delete this floor?',
        confirm_delete_room: 'Are you sure you want to delete this room?',
        confirm_delete_employee: 'Are you sure you want to delete this employee?',
        confirm_delete_template: 'Are you sure you want to delete this task template?',
        confirm_delete_schedule: 'Are you sure you want to delete this schedule?',
        confirm_reload_data: 'Are you sure you want to reload sample data? All current data will be deleted.',

        // Placeholders
        placeholder_headquarters: 'e.g. Headquarters',
        placeholder_headquarters_en: 'e.g. Headquarters',
        placeholder_ground_floor: 'e.g. Ground Floor',
        placeholder_office: 'e.g. Office 101',
        placeholder_name: 'John Smith',
        placeholder_id: '1234567890',
        placeholder_email: 'email@example.com',
        placeholder_phone: '05xxxxxxxx',
        placeholder_password: '******',
        placeholder_task_name: 'e.g. Deep Cleaning',
        placeholder_duration: '30',

        // Units
        unit_minutes: 'min',
        unit_room: 'room',
        unit_step: 'step',

        // Company Name
        company_name: 'Sustainable Environment Vision Company',
        company_name_en: 'Company ruyat albeeah almustadamah'
    }
};

// =============================================
// Language Management Functions
// =============================================

// Get current language from localStorage or default to Arabic
function getCurrentLang() {
    return localStorage.getItem('envLang') || 'ar';
}

// Set current language
function setCurrentLang(lang) {
    localStorage.setItem('envLang', lang);
    applyLanguage(lang);
}

// Get translation by key
function t(key, ...args) {
    const lang = getCurrentLang();
    let text = translations[lang][key] || translations['ar'][key] || key;
    
    // Replace placeholders {0}, {1}, etc. with arguments
    args.forEach((arg, index) => {
        text = text.replace(`{${index}}`, arg);
    });
    
    return text;
}

// Apply language to the page
function applyLanguage(lang) {
    const html = document.documentElement;
    const body = document.body;
    
    // Update HTML attributes
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    body.setAttribute('lang', lang);
    
    // Update Bootstrap RTL
    if (lang === 'ar') {
        body.classList.remove('ltr');
        body.classList.add('rtl');
    } else {
        body.classList.remove('rtl');
        body.classList.add('ltr');
    }
    
    // Show/hide language-specific elements
    document.querySelectorAll('.lang-ar').forEach(el => {
        el.style.display = lang === 'ar' ? '' : 'none';
    });
    document.querySelectorAll('.lang-en').forEach(el => {
        el.style.display = lang === 'en' ? '' : 'none';
    });
    
    // Update elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (el.tagName === 'OPTION') {
            el.textContent = t(key);
        } else {
            el.textContent = t(key);
        }
    });
    
    // Update elements with data-i18n-placeholder attribute
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });
    
    // Update page title and subtitle if they exist
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');
    if (pageTitle && pageSubtitle) {
        // Get current view from the visible view-section
        const activeView = document.querySelector('.view-section[style*="display: block"]') ||
                          document.querySelector('.view-section:not([style*="display: none"])');
        if (activeView) {
            const viewId = activeView.id.replace('view-', '');
            const titles = getViewTitles();
            const info = titles[viewId] || titles['dashboard'];
            pageTitle.textContent = info.title;
            pageSubtitle.textContent = info.subtitle;
        }
    }
}

// Get view titles based on current language
function getViewTitles() {
    return {
        'dashboard': { title: t('dashboard_title'), subtitle: t('dashboard_subtitle') },
        'branches': { title: t('branches_title'), subtitle: t('branches_subtitle') },
        'floors': { title: t('floors_title'), subtitle: t('floors_subtitle') },
        'rooms': { title: t('rooms_title'), subtitle: t('rooms_subtitle') },
        'employees': { title: t('employees_title'), subtitle: t('employees_subtitle') },
        'templates': { title: t('templates_title'), subtitle: t('templates_subtitle') },
        'schedules': { title: t('schedules_title'), subtitle: t('schedules_subtitle') },
        'tasks': { title: t('tasks_title'), subtitle: t('tasks_subtitle') }
    };
}

// Toggle language between Arabic and English
function toggleDashboardLanguage() {
    const currentLang = getCurrentLang();
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    setCurrentLang(newLang);
    
    // Re-render current view to update dynamic content
    const activeNavItem = document.querySelector('.nav-item.active');
    if (activeNavItem) {
        const viewId = activeNavItem.getAttribute('onclick')?.match(/showView\('(.+)'\)/)?.[1];
        if (viewId && typeof showView === 'function') {
            showView(viewId);
        }
    }
    
    // Refresh chart if on dashboard
    if (typeof updateChart === 'function') {
        updateChart();
    }
}

// Initialize language on page load
function initLanguage() {
    const lang = getCurrentLang();
    applyLanguage(lang);
}

// Export for use in other files
if (typeof window !== 'undefined') {
    window.translations = translations;
    window.t = t;
    window.getCurrentLang = getCurrentLang;
    window.setCurrentLang = setCurrentLang;
    window.applyLanguage = applyLanguage;
    window.getViewTitles = getViewTitles;
    window.toggleDashboardLanguage = toggleDashboardLanguage;
    window.initLanguage = initLanguage;
}
