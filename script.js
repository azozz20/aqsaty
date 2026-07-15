/* ===========================
   Storage Manager
   =========================== */
class StorageManager {
    static get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Storage Get Error:', error);
            return null;
        }
    }

    static set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Storage Set Error:', error);
            return false;
        }
    }

    static remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage Remove Error:', error);
            return false;
        }
    }

    static clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Storage Clear Error:', error);
            return false;
        }
    }

    static exportAll() {
        const data = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            data[key] = localStorage.getItem(key);
        }
        return JSON.stringify(data, null, 2);
    }

    static importAll(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            Object.keys(data).forEach(key => {
                localStorage.setItem(key, data[key]);
            });
            return true;
        } catch (error) {
            console.error('Storage Import Error:', error);
            return false;
        }
    }
}

/* ===========================
   Auth Manager
   =========================== */
class AuthManager {
    static USERS_KEY = 'auth_users';
    static SESSION_KEY = 'auth_session';

    static ALL_PERMISSIONS = [
        { key: 'manage_customers', label: 'إدارة العملاء', description: 'إضافة وتعديل وحذف العملاء' },
        { key: 'manage_products', label: 'إدارة المواد', description: 'إضافة وتعديل وحذف المواد' },
        { key: 'collect_payments', label: 'استلام الأقساط', description: 'تسجيل دفعات الأقساط' },
        { key: 'view_reports', label: 'عرض التقارير', description: 'الوصول إلى صفحة التقارير' },
        { key: 'view_notifications', label: 'عرض التنبيهات', description: 'الوصول إلى صفحة التنبيهات' },
        { key: 'manage_settings', label: 'إدارة الإعدادات', description: 'تغيير الإعدادات وإدارة المستخدمين' }
    ];

    static ROLE_TEMPLATES = {
        admin: { label: 'مدير النظام', permissions: this.ALL_PERMISSIONS.map(p => p.key) },
        collector: { label: 'موظف تحصيل', permissions: ['collect_payments', 'view_notifications'] },
        customer_service: { label: 'موظف خدمة عملاء', permissions: ['manage_customers', 'collect_payments', 'view_notifications'] },
        accountant: { label: 'محاسب', permissions: ['view_reports', 'collect_payments'] }
    };

    static getDefaultUsers() {
        return [
            {
                id: 'user_admin',
                username: 'admin',
                password: '1234',
                name: 'المدير',
                role: 'admin',
                permissions: this.ALL_PERMISSIONS.map(p => p.key),
                active: true,
                createdAt: Utilities.getTodayString()
            }
        ];
    }

    static getAllUsers() {
        const users = StorageManager.get(this.USERS_KEY);
        if (!users || users.length === 0) {
            const defaults = this.getDefaultUsers();
            StorageManager.set(this.USERS_KEY, defaults);
            return defaults;
        }
        return users;
    }

    static saveUser(userData) {
        const users = this.getAllUsers();
        if (userData.id) {
            const idx = users.findIndex(u => u.id === userData.id);
            if (idx !== -1) {
                if (!userData.password) userData.password = users[idx].password;
                users[idx] = { ...users[idx], ...userData };
            }
        } else {
            userData.id = 'user_' + Utilities.generateId();
            userData.active = true;
            userData.createdAt = Utilities.getTodayString();
            users.push(userData);
        }
        StorageManager.set(this.USERS_KEY, users);
        return userData;
    }

    static deleteUser(userId) {
        if (userId === 'user_admin') return false;
        const users = this.getAllUsers().filter(u => u.id !== userId);
        StorageManager.set(this.USERS_KEY, users);
        return true;
    }

    static getUserById(userId) {
        return this.getAllUsers().find(u => u.id === userId) || null;
    }

    static login(username, password) {
        const users = this.getAllUsers();
        const user = users.find(u => u.username === username && u.password === password && u.active);
        if (user) {
            StorageManager.set(this.SESSION_KEY, { userId: user.id, loggedIn: true, timestamp: Date.now() });
            return user;
        }
        return null;
    }

    static logout() {
        StorageManager.remove(this.SESSION_KEY);
    }

    static isLoggedIn() {
        const session = StorageManager.get(this.SESSION_KEY);
        return session && session.loggedIn === true && session.userId;
    }

    static getCurrentUser() {
        const session = StorageManager.get(this.SESSION_KEY);
        if (!session || !session.userId) return null;
        return this.getUserById(session.userId);
    }

    static hasPermission(permission) {
        const user = this.getCurrentUser();
        if (!user) return false;
        if (user.role === 'admin') return true;
        return user.permissions && user.permissions.includes(permission);
    }

    static requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }

    static isAdmin() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    }

    static getPermissionLabel(key) {
        const p = this.ALL_PERMISSIONS.find(x => x.key === key);
        return p ? p.label : key;
    }

    static applyPermissions() {
        document.querySelectorAll('[data-permission]').forEach(el => {
            const permission = el.getAttribute('data-permission');
            if (!this.hasPermission(permission)) {
                el.style.display = 'none';
                el.setAttribute('aria-hidden', 'true');
            }
        });

        const userNameEl = document.getElementById('currentUserName');
        const userRoleEl = document.getElementById('currentUserRole');
        const user = this.getCurrentUser();
        if (user && userNameEl) userNameEl.textContent = user.name;
        if (user && userRoleEl) {
            const tpl = this.ROLE_TEMPLATES[user.role];
            userRoleEl.textContent = tpl ? tpl.label : user.role;
        }
    }
}

/* ===========================
   Utilities
   =========================== */
class Utilities {
    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    }

    static formatCurrency(amount) {
        const num = parseFloat(amount) || 0;
        return num.toLocaleString('ar-IQ', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }) + ' د.ع';
    }

    static formatDate(dateString) {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-IQ', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    static formatDateShort(dateString) {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-IQ');
    }

    static formatDateInput(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    static getTodayString() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    static getTodayFormatted() {
        const now = new Date();
        return now.toLocaleDateString('ar-IQ', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    static daysBetween(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        const diffTime = d2 - d1;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    static addDays(dateString, days) {
        const date = new Date(dateString);
        date.setDate(date.getDate() + days);
        return Utilities.formatDateInput(date);
    }

    static getMonthName(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-IQ', { month: 'long' });
    }

    static getMonthYear(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-IQ', { month: 'long', year: 'numeric' });
    }

    static getInitials(name) {
        if (!name) return '؟';
        const parts = name.trim().split(' ');
        if (parts.length >= 2) {
            return parts[0].charAt(0) + parts[1].charAt(0);
        }
        return parts[0].charAt(0);
    }

    static getAvatarColor(name) {
        const colors = [
            '#2563EB', '#22C55E', '#F59E0B', '#EF4444',
            '#8B5CF6', '#EC4899', '#06B6D4', '#F97316',
            '#14B8A6', '#6366F1', '#D946EF', '#84CC16'
        ];
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return colors[Math.abs(hash) % colors.length];
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    static slugify(text) {
        return text.toString().toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^\w\-]+/g, '')
            .replace(/\-\-+/g, '-')
            .replace(/^-+/, '')
            .replace(/-+$/, '');
    }

    static getDaysUntilDue(dateString) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dueDate = new Date(dateString);
        dueDate.setHours(0, 0, 0, 0);
        return Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    }

    static getPaymentMethodName(method) {
        const methods = {
            cash: 'نقدي',
            transfer: 'تحويل بنكي',
            check: 'شيك',
            other: 'أخرى'
        };
        return methods[method] || method;
    }
}

/* ===========================
   Validation
   =========================== */
class Validation {
    static validateName(value) {
        if (!value || value.trim().length === 0) {
            return { valid: false, message: 'الاسم مطلوب' };
        }
        if (value.trim().length < 2) {
            return { valid: false, message: 'الاسم يجب أن يكون حرفين على الأقل' };
        }
        if (value.trim().length > 100) {
            return { valid: false, message: 'الاسم طويل جداً' };
        }
        return { valid: true, message: '' };
    }

    static validatePhone(value) {
        if (!value || value.trim().length === 0) {
            return { valid: false, message: 'رقم الهاتف مطلوب' };
        }
        const cleaned = value.replace(/[\s\-\(\)]/g, '');
        if (!/^[0-9+]+$/.test(cleaned)) {
            return { valid: false, message: 'رقم الهاتف غير صحيح' };
        }
        if (cleaned.length < 7) {
            return { valid: false, message: 'رقم الهاتف قصير جداً' };
        }
        return { valid: true, message: '' };
    }

    static validateEmail(value) {
        if (!value || value.trim().length === 0) {
            return { valid: true, message: '' };
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) {
            return { valid: false, message: 'البريد الإلكتروني غير صحيح' };
        }
        return { valid: true, message: '' };
    }

    static validateProductName(value) {
        if (!value || value.trim().length === 0) {
            return { valid: false, message: 'اسم المادة مطلوب' };
        }
        if (value.trim().length < 2) {
            return { valid: false, message: 'اسم المادة يجب أن يكون حرفين على الأقل' };
        }
        return { valid: true, message: '' };
    }

    static validatePrice(value) {
        if (!value && value !== 0) {
            return { valid: false, message: 'السعر مطلوب' };
        }
        const num = parseFloat(value);
        if (isNaN(num) || num <= 0) {
            return { valid: false, message: 'السعر يجب أن يكون أكبر من صفر' };
        }
        return { valid: true, message: '' };
    }

    static validateInstallments(value) {
        if (!value) {
            return { valid: false, message: 'عدد الأقساط مطلوب' };
        }
        const num = parseInt(value);
        if (isNaN(num) || num <= 0) {
            return { valid: false, message: 'عدد الأقساط يجب أن يكون أكبر من صفر' };
        }
        if (num > 360) {
            return { valid: false, message: 'عدد الأقساط لا يمكن أن يتجاوز 360' };
        }
        return { valid: true, message: '' };
    }

    static validateStartDate(value) {
        if (!value) {
            return { valid: false, message: 'تاريخ البدء مطلوب' };
        }
        return { valid: true, message: '' };
    }

    static validatePaymentAmount(value, maxAmount) {
        if (!value && value !== 0) {
            return { valid: false, message: 'المبلغ مطلوب' };
        }
        const num = parseFloat(value);
        if (isNaN(num) || num <= 0) {
            return { valid: false, message: 'المبلغ يجب أن يكون أكبر من صفر' };
        }
        return { valid: true, message: '' };
    }

    static validatePaymentDate(value) {
        if (!value) {
            return { valid: false, message: 'تاريخ الدفع مطلوب' };
        }
        return { valid: true, message: '' };
    }

    static showFieldError(inputId, errorId, message) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        if (input) input.classList.add('error');
        if (error) {
            error.textContent = message;
            error.classList.add('visible');
        }
    }

    static clearFieldError(inputId, errorId) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        if (input) input.classList.remove('error');
        if (error) {
            error.textContent = '';
            error.classList.remove('visible');
        }
    }

    static clearAllErrors() {
        document.querySelectorAll('.form-error').forEach(el => {
            el.textContent = '';
            el.classList.remove('visible');
        });
        document.querySelectorAll('.form-input.error').forEach(el => {
            el.classList.remove('error');
        });
    }
}

/* ===========================
   Toast Notifications
   =========================== */
class Toast {
    static show(type, title, message, duration = 3000) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: 'fas fa-check',
            error: 'fas fa-times',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="${icons[type] || icons.info}"></i>
            </div>
            <div class="toast-content">
                <span class="toast-title">${Utilities.escapeHtml(title)}</span>
                <span class="toast-message">${Utilities.escapeHtml(message)}</span>
            </div>
            <button class="toast-close">
                <i class="fas fa-times"></i>
            </button>
            <div class="toast-progress"></div>
        `;

        container.appendChild(toast);

        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            Toast.remove(toast);
        });

        setTimeout(() => {
            Toast.remove(toast);
        }, duration);
    }

    static remove(toast) {
        if (!toast || toast.classList.contains('removing')) return;
        toast.classList.add('removing');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }

    static success(title, message) {
        Toast.show('success', title, message);
    }

    static error(title, message) {
        Toast.show('error', title, message);
    }

    static warning(title, message) {
        Toast.show('warning', title, message);
    }

    static info(title, message) {
        Toast.show('info', title, message);
    }
}

/* ===========================
   Modal Manager
   =========================== */
class ModalManager {
    static open(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        const firstInput = modal.querySelector('.form-input:not([type="hidden"])');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 300);
        }
    }

    static close(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';

        const form = modal.querySelector('form');
        if (form) form.reset();

        Validation.clearAllErrors();
    }

    static closeAll() {
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }

    static confirm(title, message, subMessage, onConfirm) {
        const modal = document.getElementById('confirmModal');
        if (!modal) return;

        document.getElementById('confirmModalTitle').textContent = title;
        document.getElementById('confirmModalMessage').textContent = message;
        document.getElementById('confirmModalSubMessage').textContent = subMessage || 'لا يمكن التراجع عن هذا الإجراء';

        ModalManager.open('confirmModal');

        const confirmBtn = document.getElementById('confirmModalConfirmBtn');
        const cancelBtn = document.getElementById('confirmModalCancelBtn');
        const closeBtn = document.getElementById('confirmModalCloseBtn');

        const cleanUp = () => {
            confirmBtn.replaceWith(confirmBtn.cloneNode(true));
            cancelBtn.replaceWith(cancelBtn.cloneNode(true));
            closeBtn.replaceWith(closeBtn.cloneNode(true));
        };

        cleanUp();

        const newConfirmBtn = document.getElementById('confirmModalConfirmBtn');
        const newCancelBtn = document.getElementById('confirmModalCancelBtn');
        const newCloseBtn = document.getElementById('confirmModalCloseBtn');

        newConfirmBtn.addEventListener('click', () => {
            ModalManager.close('confirmModal');
            if (typeof onConfirm === 'function') onConfirm();
        });

        newCancelBtn.addEventListener('click', () => {
            ModalManager.close('confirmModal');
        });

        newCloseBtn.addEventListener('click', () => {
            ModalManager.close('confirmModal');
        });
    }
}

/* ===========================
   Loading Manager
   =========================== */
class LoadingManager {
    static show() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.classList.add('active');
    }

    static hide() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.classList.remove('active');
    }

    static async showFor(duration = 500) {
        LoadingManager.show();
        return new Promise(resolve => {
            setTimeout(() => {
                LoadingManager.hide();
                resolve();
            }, duration);
        });
    }
}

/* ===========================
   Customer Manager
   =========================== */
class CustomerManager {
    static STORAGE_KEY = 'installment_customers';

    static getAll() {
        return StorageManager.get(this.STORAGE_KEY) || [];
    }

    static getById(id) {
        const customers = this.getAll();
        return customers.find(c => c.id === id) || null;
    }

    static save(customer) {
        const customers = this.getAll();
        const existingIndex = customers.findIndex(c => c.id === customer.id);

        if (existingIndex >= 0) {
            customers[existingIndex] = {
                ...customers[existingIndex],
                ...customer,
                updatedAt: new Date().toISOString()
            };
        } else {
            customer.id = customer.id || Utilities.generateId();
            customer.createdAt = new Date().toISOString();
            customer.updatedAt = new Date().toISOString();
            customers.push(customer);
        }

        StorageManager.set(this.STORAGE_KEY, customers);
        return customer;
    }

    static delete(id) {
        const customers = this.getAll();
        const filtered = customers.filter(c => c.id !== id);
        StorageManager.set(this.STORAGE_KEY, filtered);

        ProductManager.deleteByCustomerId(id);

        return true;
    }

    static search(query) {
        const customers = this.getAll();
        if (!query) return customers;
        const lowerQuery = query.toLowerCase();
        return customers.filter(c =>
            (c.name && c.name.toLowerCase().includes(lowerQuery)) ||
            (c.phone && c.phone.includes(query)) ||
            (c.email && c.email.toLowerCase().includes(lowerQuery)) ||
            (c.address && c.address.toLowerCase().includes(lowerQuery))
        );
    }

    static getCount() {
        return this.getAll().length;
    }

    static getCustomerTotalPaid(customerId) {
        const products = ProductManager.getByCustomerId(customerId);
        let totalPaid = 0;
        products.forEach(product => {
            const installments = product.installments || [];
            installments.forEach(inst => {
                if (inst.status === 'paid' && inst.paidAmount) {
                    totalPaid += parseFloat(inst.paidAmount);
                }
            });
        });
        return totalPaid;
    }

    static getCustomerTotalRemaining(customerId) {
        const products = ProductManager.getByCustomerId(customerId);
        let totalRemaining = 0;
        products.forEach(product => {
            const installments = product.installments || [];
            installments.forEach(inst => {
                if (inst.status !== 'paid') {
                    totalRemaining += parseFloat(inst.amount) - parseFloat(inst.paidAmount || 0);
                }
            });
        });
        return totalRemaining;
    }

    static getCustomerTotalPrice(customerId) {
        const products = ProductManager.getByCustomerId(customerId);
        return products.reduce((sum, p) => sum + parseFloat(p.totalPrice || 0), 0);
    }
}

/* ===========================
   Product Manager
   =========================== */
class ProductManager {
    static STORAGE_KEY = 'installment_products';

    static getAll() {
        return StorageManager.get(this.STORAGE_KEY) || [];
    }

    static getById(id) {
        const products = this.getAll();
        return products.find(p => p.id === id) || null;
    }

    static getByCustomerId(customerId) {
        const products = this.getAll();
        return products.filter(p => p.customerId === customerId);
    }

    static save(product) {
        const products = this.getAll();
        const existingIndex = products.findIndex(p => p.id === product.id);

        if (existingIndex >= 0) {
            products[existingIndex] = {
                ...products[existingIndex],
                ...product,
                updatedAt: new Date().toISOString()
            };
        } else {
            product.id = product.id || Utilities.generateId();
            product.createdAt = new Date().toISOString();
            product.updatedAt = new Date().toISOString();
            product.installments = product.installments || [];
            products.push(product);
        }

        StorageManager.set(this.STORAGE_KEY, products);
        return product;
    }

    static delete(id) {
        const products = this.getAll();
        const filtered = products.filter(p => p.id !== id);
        StorageManager.set(this.STORAGE_KEY, filtered);
        return true;
    }

    static deleteByCustomerId(customerId) {
        const products = this.getAll();
        const filtered = products.filter(p => p.customerId !== customerId);
        StorageManager.set(this.STORAGE_KEY, filtered);
        return true;
    }

    static calculateMonthlyAmount(totalPrice, advance, installmentsCount) {
        const remaining = parseFloat(totalPrice) - parseFloat(advance || 0);
        if (installmentsCount <= 0 || remaining <= 0) return 0;
        return Math.ceil((remaining / installmentsCount) * 100) / 100;
    }

    static generateInstallments(product) {
        const installments = [];
        const monthlyAmount = parseFloat(product.monthlyAmount);
        const startDate = new Date(product.startDate);
        const count = parseInt(product.installmentsCount);

        for (let i = 0; i < count; i++) {
            const dueDate = new Date(startDate);
            dueDate.setMonth(dueDate.getMonth() + i);

            installments.push({
                number: i + 1,
                amount: monthlyAmount,
                dueDate: Utilities.formatDateInput(dueDate),
                status: 'pending',
                paidAmount: 0,
                paidDate: null,
                paymentMethod: null,
                notes: ''
            });
        }

        return installments;
    }

    static getProductPaidCount(productId) {
        const product = this.getById(productId);
        if (!product || !product.installments) return 0;
        return product.installments.filter(i => i.status === 'paid').length;
    }

    static getProductTotalPaid(productId) {
        const product = this.getById(productId);
        if (!product || !product.installments) return 0;
        return product.installments
            .filter(i => i.status === 'paid')
            .reduce((sum, i) => sum + parseFloat(i.paidAmount || 0), 0);
    }

    static getProductRemaining(productId) {
        const product = this.getById(productId);
        if (!product) return 0;
        const totalPaid = this.getProductTotalPaid(productId);
        return parseFloat(product.totalPrice || 0) - totalPaid;
    }
}

/* ===========================
   Installment Engine
   =========================== */
class InstallmentEngine {
    static recordPayment(productId, installmentNumber, paymentData) {
        const products = ProductManager.getAll();
        const productIndex = products.findIndex(p => p.id === productId);
        if (productIndex === -1) return null;

        const product = products[productIndex];
        const installmentIndex = product.installments.findIndex(
            i => i.number === installmentNumber
        );

        if (installmentIndex === -1) return null;

        const installment = product.installments[installmentIndex];
        installment.status = 'paid';
        installment.paidAmount = parseFloat(paymentData.amount);
        installment.paidDate = paymentData.date;
        installment.paymentMethod = paymentData.method;
        installment.notes = paymentData.notes || '';

        if (installment.paidAmount < installment.amount) {
            installment.status = 'partial';
        }

        product.installments[installmentIndex] = installment;
        products[productIndex] = product;
        StorageManager.set(ProductManager.STORAGE_KEY, products);

        return installment;
    }

    static getOverdueInstallments() {
        const products = ProductManager.getAll();
        const today = Utilities.getTodayString();
        const overdue = [];

        products.forEach(product => {
            const customer = CustomerManager.getById(product.customerId);
            (product.installments || []).forEach(inst => {
                if (inst.status !== 'paid' && inst.dueDate < today) {
                    overdue.push({
                        ...inst,
                        productId: product.id,
                        productName: product.name,
                        customerId: product.customerId,
                        customerName: customer ? customer.name : 'غير معروف',
                        customerPhone: customer ? customer.phone : ''
                    });
                }
            });
        });

        return overdue;
    }

    static getUpcomingInstallments(days = 7) {
        const products = ProductManager.getAll();
        const today = Utilities.getTodayString();
        const futureDate = Utilities.addDays(today, days);
        const upcoming = [];

        products.forEach(product => {
            const customer = CustomerManager.getById(product.customerId);
            (product.installments || []).forEach(inst => {
                if (inst.status !== 'paid' && inst.dueDate >= today && inst.dueDate <= futureDate) {
                    upcoming.push({
                        ...inst,
                        productId: product.id,
                        productName: product.name,
                        customerId: product.customerId,
                        customerName: customer ? customer.name : 'غير معروف',
                        customerPhone: customer ? customer.phone : ''
                    });
                }
            });
        });

        upcoming.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
        return upcoming;
    }

    static getInstallmentsDueToday() {
        const products = ProductManager.getAll();
        const today = Utilities.getTodayString();
        const dueToday = [];

        products.forEach(product => {
            const customer = CustomerManager.getById(product.customerId);
            (product.installments || []).forEach(inst => {
                if (inst.status !== 'paid' && inst.dueDate === today) {
                    dueToday.push({
                        ...inst,
                        productId: product.id,
                        productName: product.name,
                        customerId: product.customerId,
                        customerName: customer ? customer.name : 'غير معروف',
                        customerPhone: customer ? customer.phone : ''
                    });
                }
            });
        });

        return dueToday;
    }

    static getNextDueDate(productId) {
        const product = ProductManager.getById(productId);
        if (!product || !product.installments) return null;

        const today = Utilities.getTodayString();
        const pending = product.installments
            .filter(i => i.status !== 'paid')
            .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

        return pending.length > 0 ? pending[0].dueDate : null;
    }

    static getNextInstallmentNumber(productId) {
        const product = ProductManager.getById(productId);
        if (!product || !product.installments) return 1;

        const paidCount = product.installments.filter(i => i.status === 'paid').length;
        return paidCount + 1;
    }

    static getStats() {
        const products = ProductManager.getAll();
        let totalInstallments = 0;
        let paidInstallments = 0;
        let overdueInstallments = 0;
        let totalAmount = 0;
        let paidAmount = 0;
        let remainingAmount = 0;
        const today = Utilities.getTodayString();

        products.forEach(product => {
            (product.installments || []).forEach(inst => {
                totalInstallments++;
                totalAmount += parseFloat(inst.amount || 0);

                if (inst.status === 'paid') {
                    paidInstallments++;
                    paidAmount += parseFloat(inst.paidAmount || inst.amount || 0);
                } else {
                    remainingAmount += parseFloat(inst.amount || 0) - parseFloat(inst.paidAmount || 0);
                    if (inst.dueDate < today) {
                        overdueInstallments++;
                    }
                }
            });
        });

        return {
            totalInstallments,
            paidInstallments,
            overdueInstallments,
            totalAmount,
            paidAmount,
            remainingAmount
        };
    }
}

/* ===========================
   Reports Engine
   =========================== */
class ReportsEngine {
    static getMonthlyReport(year, month) {
        const products = ProductManager.getAll();
        const monthStr = String(month).padStart(2, '0');
        const monthPrefix = `${year}-${monthStr}`;

        let collected = 0;
        let count = 0;
        const payments = [];

        products.forEach(product => {
            (product.installments || []).forEach(inst => {
                if (inst.status === 'paid' && inst.paidDate && inst.paidDate.startsWith(monthPrefix)) {
                    collected += parseFloat(inst.paidAmount || inst.amount || 0);
                    count++;
                    const customer = CustomerManager.getById(product.customerId);
                    payments.push({
                        ...inst,
                        productName: product.name,
                        customerId: product.customerId,
                        customerName: customer ? customer.name : 'غير معروف'
                    });
                }
            });
        });

        return { collected, count, payments };
    }

    static getYearlySummary(year) {
        const months = [];
        for (let m = 1; m <= 12; m++) {
            const report = this.getMonthlyReport(year, m);
            months.push({
                month: m,
                monthName: Utilities.getMonthName(`${year}-${String(m).padStart(2, '0')}-01`),
                collected: report.collected,
                count: report.count
            });
        }
        return months;
    }

    static getTopCustomers(limit = 5) {
        const customers = CustomerManager.getAll();
        const customerTotals = customers.map(customer => {
            const totalPaid = CustomerManager.getCustomerTotalPaid(customer.id);
            return {
                ...customer,
                totalPaid
            };
        });

        customerTotals.sort((a, b) => b.totalPaid - a.totalPaid);
        return customerTotals.slice(0, limit);
    }

    static getOverdueReport() {
        return InstallmentEngine.getOverdueInstallments();
    }

    static getOverallStats() {
        const customers = CustomerManager.getAll();
        const stats = InstallmentEngine.getStats();
        const today = Utilities.getTodayString();

        let totalProducts = 0;
        const products = ProductManager.getAll();
        products.forEach(p => {
            totalProducts++;
        });

        return {
            totalCustomers: customers.length,
            totalProducts: totalProducts,
            totalInstallments: stats.totalInstallments,
            paidInstallments: stats.paidInstallments,
            overdueInstallments: stats.overdueInstallments,
            totalAmount: stats.totalAmount,
            paidAmount: stats.paidAmount,
            remainingAmount: stats.remainingAmount,
            collectionRate: stats.totalAmount > 0 ? ((stats.paidAmount / stats.totalAmount) * 100).toFixed(1) : 0
        };
    }
}

/* ===========================
   Ripple Effect
   =========================== */
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';

    button.appendChild(ripple);

    ripple.addEventListener('animationend', () => {
        ripple.remove();
    });
}

/* ===========================
   Chart Drawing Utilities
   =========================== */
class ChartUtils {
    static drawPieChart(canvasId, data, options = {}) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;

        const displayWidth = options.width || 300;
        const displayHeight = options.height || 300;

        canvas.width = displayWidth * dpr;
        canvas.height = displayHeight * dpr;
        canvas.style.width = displayWidth + 'px';
        canvas.style.height = displayHeight + 'px';
        ctx.scale(dpr, dpr);

        const centerX = displayWidth / 2;
        const centerY = displayHeight / 2;
        const radius = Math.min(displayWidth, displayHeight) / 2 - 20;

        ctx.clearRect(0, 0, displayWidth, displayHeight);

        const total = data.reduce((sum, item) => sum + item.value, 0);

        if (total === 0) {
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.fillStyle = '#E2E8F0';
            ctx.fill();

            ctx.fillStyle = '#94A3B8';
            ctx.font = '14px Cairo';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('لا توجد بيانات', centerX, centerY);
            return;
        }

        let startAngle = -Math.PI / 2;

        data.forEach(item => {
            if (item.value <= 0) return;

            const sliceAngle = (item.value / total) * Math.PI * 2;
            const endAngle = startAngle + sliceAngle;

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.closePath();
            ctx.fillStyle = item.color;
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.closePath();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 2;
            ctx.stroke();

            if (sliceAngle > 0.3) {
                const midAngle = startAngle + sliceAngle / 2;
                const labelRadius = radius * 0.65;
                const labelX = centerX + Math.cos(midAngle) * labelRadius;
                const labelY = centerY + Math.sin(midAngle) * labelRadius;

                const percentage = ((item.value / total) * 100).toFixed(1) + '%';
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 13px Cairo';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(percentage, labelX, labelY);
            }

            startAngle = endAngle;
        });

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--card-bg').trim() || '#FFFFFF';
        ctx.fill();

        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--text-primary').trim() || '#1E293B';
        ctx.font = 'bold 20px Cairo';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(total.toLocaleString('ar-IQ'), centerX, centerY - 8);

        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--text-secondary').trim() || '#64748B';
        ctx.font = '12px Cairo';
        ctx.fillText('إجمالي', centerX, centerY + 14);
    }

    static drawBarChart(canvasId, data, options = {}) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;

        const displayWidth = options.width || 900;
        const displayHeight = options.height || 300;

        canvas.width = displayWidth * dpr;
        canvas.height = displayHeight * dpr;
        canvas.style.width = displayWidth + 'px';
        canvas.style.height = displayHeight + 'px';
        ctx.scale(dpr, dpr);

        ctx.clearRect(0, 0, displayWidth, displayHeight);

        if (!data || data.length === 0) {
            ctx.fillStyle = '#94A3B8';
            ctx.font = '14px Cairo';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('لا توجد بيانات', displayWidth / 2, displayHeight / 2);
            return;
        }

        const padding = { top: 30, right: 40, bottom: 50, left: 60 };
        const chartWidth = displayWidth - padding.left - padding.right;
        const chartHeight = displayHeight - padding.top - padding.bottom;

        const maxValue = Math.max(...data.map(d => d.value), 1);
        const barWidth = Math.min((chartWidth / data.length) * 0.6, 50);
        const gap = (chartWidth - barWidth * data.length) / (data.length + 1);

        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 5; i++) {
            const y = padding.top + (chartHeight / 5) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(displayWidth - padding.right, y);
            ctx.stroke();

            const value = Math.round(maxValue - (maxValue / 5) * i);
            ctx.fillStyle = '#94A3B8';
            ctx.font = '11px Cairo';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(value.toLocaleString('ar-IQ'), padding.left - 8, y);
        }

        data.forEach((item, index) => {
            const x = padding.left + gap + (barWidth + gap) * index;
            const barHeight = (item.value / maxValue) * chartHeight;
            const y = padding.top + chartHeight - barHeight;

            const gradient = ctx.createLinearGradient(x, y, x, padding.top + chartHeight);
            gradient.addColorStop(0, item.color || '#2563EB');
            gradient.addColorStop(1, (item.color || '#2563EB') + '80');

            ctx.beginPath();
            const r = Math.min(6, barWidth / 2);
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + barWidth - r, y);
            ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + r);
            ctx.lineTo(x + barWidth, padding.top + chartHeight);
            ctx.lineTo(x, padding.top + chartHeight);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
            ctx.fillStyle = gradient;
            ctx.fill();

            ctx.fillStyle = '#1E293B';
            ctx.font = 'bold 10px Cairo';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText(item.value.toLocaleString('ar-IQ'), x + barWidth / 2, y - 5);

            ctx.fillStyle = '#64748B';
            ctx.font = '11px Cairo';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(item.label, x + barWidth / 2, padding.top + chartHeight + 10);
        });
    }
}

/* ===========================
   Dashboard Functions
   =========================== */
function updateDashboardStats() {
    try {
        const stats = ReportsEngine.getOverallStats();

        const totalCustomersEl = document.getElementById('totalCustomers');
        const totalCollectedEl = document.getElementById('totalCollected');
        const totalRemainingEl = document.getElementById('totalRemaining');
        const totalOverdueEl = document.getElementById('totalOverdue');

        if (totalCustomersEl) totalCustomersEl.textContent = stats.totalCustomers;
        if (totalCollectedEl) totalCollectedEl.textContent = Utilities.formatCurrency(stats.paidAmount);
        if (totalRemainingEl) totalRemainingEl.textContent = Utilities.formatCurrency(stats.remainingAmount);
        if (totalOverdueEl) totalOverdueEl.textContent = stats.overdueInstallments;

        const overdueDot = document.getElementById('topbarNotificationDot');
        if (overdueDot) {
            if (stats.overdueInstallments > 0) {
                overdueDot.classList.add('active');
            } else {
                overdueDot.classList.remove('active');
            }
        }

        const sidebarBadge = document.getElementById('sidebarNotificationBadge');
        if (sidebarBadge) {
            sidebarBadge.textContent = stats.overdueInstallments;
        }
    } catch (e) {
        console.error('Dashboard stats error:', e);
    }
}

function updatePieChart() {
    try {
        const stats = InstallmentEngine.getStats();

        const data = [
            { value: stats.paidAmount, color: '#22C55E', label: 'مدفوع' },
            { value: stats.overdueInstallments * (stats.totalAmount / Math.max(stats.totalInstallments, 1)), color: '#EF4444', label: 'متأخر' },
            { value: stats.remainingAmount, color: '#2563EB', label: 'المتبقي' }
        ];

        ChartUtils.drawPieChart('installmentsChart', data, { width: 300, height: 300 });

        const paidLegend = document.getElementById('paidLegendValue');
        const overdueLegend = document.getElementById('overdueLegendValue');
        const remainingLegend = document.getElementById('remainingLegendValue');

        if (paidLegend) paidLegend.textContent = Utilities.formatCurrency(stats.paidAmount);
        if (overdueLegend) overdueLegend.textContent = stats.overdueInstallments + ' قسط';
        if (remainingLegend) remainingLegend.textContent = Utilities.formatCurrency(stats.remainingAmount);
    } catch (e) {
        console.error('Pie chart error:', e);
    }
}

function updateMonthlyChart() {
    try {
        const now = new Date();
        const months = parseInt(document.getElementById('monthlyOverviewPeriod')?.value || '6');
        const data = [];

        for (let i = months - 1; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const report = ReportsEngine.getMonthlyReport(date.getFullYear(), date.getMonth() + 1);
            data.push({
                label: Utilities.getMonthName(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`),
                value: report.collected,
                color: '#2563EB'
            });
        }

        ChartUtils.drawBarChart('monthlyOverviewChart', data, { width: 900, height: 300 });
    } catch (e) {
        console.error('Monthly chart error:', e);
    }
}

function updateRecentPayments() {
    const tbody = document.getElementById('recentPaymentsBody');
    if (!tbody) return;

    const products = ProductManager.getAll();
    const allPaidInstallments = [];

    products.forEach(product => {
        const customer = CustomerManager.getById(product.customerId);
        (product.installments || []).forEach(inst => {
            if (inst.status === 'paid' && inst.paidDate) {
                allPaidInstallments.push({
                    ...inst,
                    productName: product.name,
                    customerId: product.customerId,
                    customerName: customer ? customer.name : 'غير معروف'
                });
            }
        });
    });

    allPaidInstallments.sort((a, b) => new Date(b.paidDate) - new Date(a.paidDate));
    const recent = allPaidInstallments.slice(0, 8);

    if (recent.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    <div class="empty-state-content">
                        <i class="fas fa-inbox"></i>
                        <p>لا توجد دفعات مسجلة بعد</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = recent.map(inst => {
        const avatarColor = Utilities.getAvatarColor(inst.customerName);
        return `
            <tr>
                <td>
                    <div class="d-flex align-items-center gap-1">
                        <div class="avatar" style="background:${avatarColor};width:32px;height:32px;font-size:12px;">
                            ${Utilities.getInitials(inst.customerName)}
                        </div>
                        <span class="fw-semibold">${Utilities.escapeHtml(inst.customerName)}</span>
                    </div>
                </td>
                <td>${Utilities.escapeHtml(inst.productName)}</td>
                <td class="fw-bold text-success">${Utilities.formatCurrency(inst.paidAmount || inst.amount)}</td>
                <td>${Utilities.formatDate(inst.paidDate)}</td>
                <td><span class="status-badge paid"><i class="fas fa-check-circle"></i> مدفوع</span></td>
            </tr>
        `;
    }).join('');
}

function updateUpcomingList() {
    const container = document.getElementById('upcomingList');
    if (!container) return;

    const upcoming = InstallmentEngine.getUpcomingInstallments(14);

    if (upcoming.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-content">
                    <i class="fas fa-calendar-plus"></i>
                    <p>لا توجد أقساط قادمة</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = upcoming.slice(0, 8).map(inst => {
        const daysUntil = Utilities.getDaysUntilDue(inst.dueDate);
        let iconClass = 'due-later';
        let icon = 'fas fa-calendar';

        if (daysUntil === 0) {
            iconClass = 'due-today';
            icon = 'fas fa-exclamation-circle';
        } else if (daysUntil <= 3) {
            iconClass = 'due-soon';
            icon = 'fas fa-clock';
        }

        let dateText = '';
        if (daysUntil === 0) dateText = 'اليوم';
        else if (daysUntil === 1) dateText = 'غداً';
        else dateText = `بعد ${daysUntil} أيام`;

        return `
            <div class="upcoming-item" data-customer-id="${inst.customerId}">
                <div class="upcoming-item-icon ${iconClass}">
                    <i class="${icon}"></i>
                </div>
                <div class="upcoming-item-info">
                    <span class="upcoming-item-name">${Utilities.escapeHtml(inst.customerName)}</span>
                    <span class="upcoming-item-detail">${Utilities.escapeHtml(inst.productName)} - قسط ${inst.number} - ${dateText}</span>
                </div>
                <span class="upcoming-item-amount">${Utilities.formatCurrency(inst.amount)}</span>
                <div class="upcoming-item-actions">
                    <button class="btn btn-icon btn-sm btn-success quick-pay-btn"
                        data-customer-id="${inst.customerId}"
                        data-product-id="${inst.productId}"
                        data-installment="${inst.number}"
                        title="تسجيل الدفع">
                        <i class="fas fa-check"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function updateTopCustomers() {
    const container = document.getElementById('topCustomersGrid');
    if (!container) return;

    const topCustomers = ReportsEngine.getTopCustomers(6);

    if (topCustomers.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-content">
                    <i class="fas fa-users"></i>
                    <p>لا يوجد عملاء مسجلين بعد</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = topCustomers.map((customer, index) => {
        const rankClass = index < 3 ? `rank-${index + 1}` : 'rank-other';
        const avatarColor = Utilities.getAvatarColor(customer.name);

        return `
            <div class="top-customer-card" data-customer-id="${customer.id}">
                <div class="top-customer-rank ${rankClass}">${index + 1}</div>
                <div class="top-customer-avatar" style="background:${avatarColor}">
                    ${Utilities.getInitials(customer.name)}
                </div>
                <div class="top-customer-info">
                    <span class="top-customer-name">${Utilities.escapeHtml(customer.name)}</span>
                    <span class="top-customer-amount">${Utilities.formatCurrency(customer.totalPaid)}</span>
                </div>
            </div>
        `;
    }).join('');
}

function refreshDashboard() {
    try { updateDashboardStats(); } catch (e) { console.error('Stats error:', e); }
    try { updatePieChart(); } catch (e) { console.error('Pie chart error:', e); }
    try { updateRecentPayments(); } catch (e) { console.error('Recent payments error:', e); }
    try { updateUpcomingList(); } catch (e) { console.error('Upcoming list error:', e); }
    try { updateTopCustomers(); } catch (e) { console.error('Top customers error:', e); }
    try { updateMonthlyChart(); } catch (e) { console.error('Monthly chart error:', e); }
}

/* ===========================
   Sample Data Generator
   =========================== */
function generateSampleData() {
    if (StorageManager.get('sample_data_generated')) return;
    const existing = CustomerManager.getAll();
    if (existing.length > 0) {
        StorageManager.set('sample_data_generated', true);
        return;
    }

    const customers = [
        { name: 'أحمد محمد العلي', phone: '07701234567', email: 'ahmed@email.com', address: 'بغداد - حي الكرادة' },
        { name: 'فهد عبدالرحمن الشمري', phone: '07801234567', email: 'fahad@email.com', address: 'البصرة - حي العشار' },
        { name: 'سعود خالد العتيبي', phone: '07501234567', email: 'saud@email.com', address: 'نينوى - حي الزنجيلي' },
        { name: 'محمد سعيد الغامدي', phone: '07701234568', email: 'mohammed@email.com', address: 'كركوك - حي الملك فيصل' },
        { name: 'عبدالله ناصر القحطاني', phone: '07801234568', email: 'abdullah@email.com', address: 'النجف - حي الحسينية' }
    ];

    const productTemplates = [
        { name: 'جهاز لابتوب', price: 4500, advance: 500, installments: 12 },
        { name: 'شاشة تلفاز 55 بوصة', price: 3200, advance: 200, installments: 10 },
        { name: 'جهاز آيباد برو', price: 3800, advance: 800, installments: 8 },
        { name: 'ساعة أبل ووتش', price: 1600, advance: 0, installments: 6 },
        { name: 'جهاز آيفون 15 برو', price: 5000, advance: 1000, installments: 12 }
    ];

    customers.forEach((custData, custIndex) => {
        const customer = CustomerManager.save({
            id: Utilities.generateId(),
            name: custData.name,
            phone: custData.phone,
            email: custData.email,
            address: custData.address,
            notes: ''
        });

        const numProducts = Math.floor(Math.random() * 2) + 1;
        for (let p = 0; p < numProducts; p++) {
            const template = productTemplates[(custIndex + p) % productTemplates.length];
            const startDate = new Date();
            startDate.setMonth(startDate.getMonth() - Math.floor(Math.random() * 4));

            const monthlyAmount = ProductManager.calculateMonthlyAmount(
                template.price, template.advance, template.installments
            );

            const product = ProductManager.save({
                id: Utilities.generateId(),
                customerId: customer.id,
                name: template.name,
                totalPrice: template.price,
                advance: template.advance,
                installmentsCount: template.installments,
                monthlyAmount: monthlyAmount,
                startDate: Utilities.formatDateInput(startDate),
                notes: ''
            });

            const installments = ProductManager.generateInstallments(product);
            const paidCount = Math.floor(Math.random() * (installments.length - 1)) + 1;

            for (let i = 0; i < paidCount; i++) {
                const payDate = new Date(startDate);
                payDate.setMonth(payDate.getMonth() + i);
                installments[i].status = 'paid';
                installments[i].paidAmount = monthlyAmount;
                installments[i].paidDate = Utilities.formatDateInput(payDate);
                installments[i].paymentMethod = ['cash', 'transfer'][Math.floor(Math.random() * 2)];
            }

            if (paidCount < installments.length && Math.random() > 0.5) {
                const overdueIndex = Math.floor(Math.random() * (installments.length - paidCount)) + paidCount;
                if (overdueIndex < installments.length) {
                    const overdueDate = new Date();
                    overdueDate.setDate(overdueDate.getDate() - Math.floor(Math.random() * 15) - 1);
                    installments[overdueIndex].dueDate = Utilities.formatDateInput(overdueDate);
                }
            }

            product.installments = installments;
            ProductManager.save(product);
        }
    });

    StorageManager.set('sample_data_generated', true);
}

/* ===========================
   Customer Form Handling
   =========================== */
function handleCustomerForm() {
    const form = document.getElementById('customerForm');
    const saveBtn = document.getElementById('customerModalSaveBtn');
    const cancelBtn = document.getElementById('customerModalCancelBtn');
    const closeBtn = document.getElementById('customerModalCloseBtn');

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            if (!AuthManager.hasPermission('manage_customers')) {
                Toast.error('خطأ', 'ليس لديك صلاحية إدارة العملاء');
                return;
            }
            Validation.clearAllErrors();

            const name = document.getElementById('customerName').value;
            const phone = document.getElementById('customerPhone').value;
            const email = document.getElementById('customerEmail').value;
            const address = document.getElementById('customerAddress').value;
            const notes = document.getElementById('customerNotes').value;
            const customerId = document.getElementById('customerId').value;

            let isValid = true;

            const nameResult = Validation.validateName(name);
            if (!nameResult.valid) {
                Validation.showFieldError('customerName', 'customerNameError', nameResult.message);
                isValid = false;
            }

            const phoneResult = Validation.validatePhone(phone);
            if (!phoneResult.valid) {
                Validation.showFieldError('customerPhone', 'customerPhoneError', phoneResult.message);
                isValid = false;
            }

            if (email) {
                const emailResult = Validation.validateEmail(email);
                if (!emailResult.valid) {
                    Validation.showFieldError('customerEmail', 'customerEmailError', emailResult.message);
                    isValid = false;
                }
            }

            if (!isValid) return;

            const customerData = {
                name: name.trim(),
                phone: phone.trim(),
                email: email.trim(),
                address: address.trim(),
                notes: notes.trim()
            };

            if (customerId) {
                customerData.id = customerId;
            }

            CustomerManager.save(customerData);
            ModalManager.close('customerModal');

            Toast.success('تم بنجاح', customerId ? 'تم تحديث بيانات العميل' : 'تم إضافة العميل بنجاح');

            refreshDashboard();

            if (typeof loadCustomersTable === 'function') loadCustomersTable();
            if (typeof loadCustomerDetail === 'function') loadCustomerDetail();
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            ModalManager.close('customerModal');
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            ModalManager.close('customerModal');
        });
    }
}

function openCustomerModal(customerId = null) {
    if (!AuthManager.hasPermission('manage_customers')) {
        Toast.error('خطأ', 'ليس لديك صلاحية إدارة العملاء');
        return;
    }
    Validation.clearAllErrors();

    const title = document.getElementById('customerModalTitle');
    const nameInput = document.getElementById('customerName');
    const phoneInput = document.getElementById('customerPhone');
    const emailInput = document.getElementById('customerEmail');
    const addressInput = document.getElementById('customerAddress');
    const notesInput = document.getElementById('customerNotes');
    const idInput = document.getElementById('customerId');

    if (customerId) {
        const customer = CustomerManager.getById(customerId);
        if (!customer) return;

        title.textContent = 'تعديل بيانات العميل';
        idInput.value = customer.id;
        nameInput.value = customer.name || '';
        phoneInput.value = customer.phone || '';
        emailInput.value = customer.email || '';
        addressInput.value = customer.address || '';
        notesInput.value = customer.notes || '';
    } else {
        title.textContent = 'إضافة عميل جديد';
        idInput.value = '';
        nameInput.value = '';
        phoneInput.value = '';
        emailInput.value = '';
        addressInput.value = '';
        notesInput.value = '';
    }

    ModalManager.open('customerModal');
}

/* ===========================
   Product Form Handling
   =========================== */
function handleProductForm() {
    const saveBtn = document.getElementById('productModalSaveBtn');
    const cancelBtn = document.getElementById('productModalCancelBtn');
    const closeBtn = document.getElementById('productModalCloseBtn');

    const priceInput = document.getElementById('productPrice');
    const advanceInput = document.getElementById('productAdvance');
    const installmentsInput = document.getElementById('productInstallments');
    const monthlyDisplay = document.getElementById('productMonthlyAmount');

    function calculateMonthly() {
        const price = parseFloat(priceInput.value) || 0;
        const advance = parseFloat(advanceInput.value) || 0;
        const count = parseInt(installmentsInput.value) || 0;

        if (price > 0 && count > 0) {
            const monthly = ProductManager.calculateMonthlyAmount(price, advance, count);
            monthlyDisplay.value = monthly.toFixed(2);
        } else {
            monthlyDisplay.value = '';
        }
    }

    if (priceInput) priceInput.addEventListener('input', calculateMonthly);
    if (advanceInput) advanceInput.addEventListener('input', calculateMonthly);
    if (installmentsInput) installmentsInput.addEventListener('input', calculateMonthly);

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            if (!AuthManager.hasPermission('manage_products')) {
                Toast.error('خطأ', 'ليس لديك صلاحية إدارة المواد');
                return;
            }
            Validation.clearAllErrors();

            const productId = document.getElementById('productId').value;
            const customerId = document.getElementById('productCustomerId').value;
            const name = document.getElementById('productName').value;
            const price = document.getElementById('productPrice').value;
            const advance = document.getElementById('productAdvance').value || '0';
            const installmentsCount = document.getElementById('productInstallments').value;
            const startDate = document.getElementById('productStartDate').value;
            const notes = document.getElementById('productNotes').value;

            let isValid = true;

            const nameResult = Validation.validateProductName(name);
            if (!nameResult.valid) {
                Validation.showFieldError('productName', 'productNameError', nameResult.message);
                isValid = false;
            }

            const priceResult = Validation.validatePrice(price);
            if (!priceResult.valid) {
                Validation.showFieldError('productPrice', 'productPriceError', priceResult.message);
                isValid = false;
            }

            const installmentsResult = Validation.validateInstallments(installmentsCount);
            if (!installmentsResult.valid) {
                Validation.showFieldError('productInstallments', 'productInstallmentsError', installmentsResult.message);
                isValid = false;
            }

            const dateResult = Validation.validateStartDate(startDate);
            if (!dateResult.valid) {
                Validation.showFieldError('productStartDate', 'productStartDateError', dateResult.message);
                isValid = false;
            }

            if (!isValid) return;

            const monthlyAmount = ProductManager.calculateMonthlyAmount(price, advance, installmentsCount);

            const productData = {
                customerId: customerId,
                name: name.trim(),
                totalPrice: parseFloat(price),
                advance: parseFloat(advance),
                installmentsCount: parseInt(installmentsCount),
                monthlyAmount: monthlyAmount,
                startDate: startDate,
                notes: notes.trim()
            };

            if (productId) {
                productData.id = productId;
                const existing = ProductManager.getById(productId);
                if (existing) {
                    productData.installments = existing.installments;
                }
            } else {
                productData.id = Utilities.generateId();
            }

            if (!productId) {
                const tempProduct = { ...productData };
                productData.installments = ProductManager.generateInstallments(tempProduct);
            }

            ProductManager.save(productData);
            ModalManager.close('productModal');

            Toast.success('تم بنجاح', productId ? 'تم تحديث المادة' : 'تم إضافة المادة بنجاح');

            refreshDashboard();
            if (typeof loadCustomerDetail === 'function') loadCustomerDetail();
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            ModalManager.close('productModal');
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            ModalManager.close('productModal');
        });
    }
}

function openProductModal(customerId, productId = null) {
    if (!AuthManager.hasPermission('manage_products')) {
        Toast.error('خطأ', 'ليس لديك صلاحية إدارة المواد');
        return;
    }
    Validation.clearAllErrors();

    const title = document.getElementById('productModalTitle');
    const customerIdInput = document.getElementById('productCustomerId');
    const productIdInput = document.getElementById('productId');
    const nameInput = document.getElementById('productName');
    const priceInput = document.getElementById('productPrice');
    const advanceInput = document.getElementById('productAdvance');
    const installmentsInput = document.getElementById('productInstallments');
    const monthlyDisplay = document.getElementById('productMonthlyAmount');
    const startDateInput = document.getElementById('productStartDate');
    const notesInput = document.getElementById('productNotes');

    customerIdInput.value = customerId;

    if (productId) {
        const product = ProductManager.getById(productId);
        if (!product) return;

        title.textContent = 'تعديل المادة';
        productIdInput.value = product.id;
        nameInput.value = product.name || '';
        priceInput.value = product.totalPrice || '';
        advanceInput.value = product.advance || '0';
        installmentsInput.value = product.installmentsCount || '';
        monthlyDisplay.value = product.monthlyAmount || '';
        startDateInput.value = product.startDate || '';
        notesInput.value = product.notes || '';
    } else {
        title.textContent = 'إضافة مادة جديدة';
        productIdInput.value = '';
        nameInput.value = '';
        priceInput.value = '';
        advanceInput.value = '0';
        installmentsInput.value = '';
        monthlyDisplay.value = '';
        startDateInput.value = Utilities.getTodayString();
        notesInput.value = '';
    }

    ModalManager.open('productModal');
}

/* ===========================
   Payment Form Handling
   =========================== */
function handlePaymentForm() {
    const saveBtn = document.getElementById('paymentModalSaveBtn');
    const cancelBtn = document.getElementById('paymentModalCancelBtn');
    const closeBtn = document.getElementById('paymentModalCloseBtn');

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            if (!AuthManager.hasPermission('collect_payments')) {
                Toast.error('خطأ', 'ليس لديك صلاحية استلام الأقساط');
                return;
            }
            Validation.clearAllErrors();

            const productId = document.getElementById('paymentProductId').value;
            const installmentNumber = parseInt(document.getElementById('paymentInstallmentNumber').value);
            const amount = document.getElementById('paymentAmount').value;
            const date = document.getElementById('paymentDate').value;
            const method = document.getElementById('paymentMethod').value;
            const notes = document.getElementById('paymentNotes').value;

            let isValid = true;

            const amountResult = Validation.validatePaymentAmount(amount);
            if (!amountResult.valid) {
                Validation.showFieldError('paymentAmount', 'paymentAmountError', amountResult.message);
                isValid = false;
            }

            const dateResult = Validation.validatePaymentDate(date);
            if (!dateResult.valid) {
                Validation.showFieldError('paymentDate', 'paymentDateError', dateResult.message);
                isValid = false;
            }

            if (!isValid) return;

            InstallmentEngine.recordPayment(productId, installmentNumber, {
                amount: parseFloat(amount),
                date: date,
                method: method,
                notes: notes
            });

            ModalManager.close('paymentModal');

            Toast.success('تم بنجاح', 'تم تسجيل الدفعة بنجاح');

            refreshDashboard();
            if (typeof loadCustomerDetail === 'function') loadCustomerDetail();
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            ModalManager.close('paymentModal');
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            ModalManager.close('paymentModal');
        });
    }
}

function openPaymentModal(productId, installmentNumber) {
    if (!AuthManager.hasPermission('collect_payments')) {
        Toast.error('خطأ', 'ليس لديك صلاحية استلام الأقساط');
        return;
    }
    Validation.clearAllErrors();

    const product = ProductManager.getById(productId);
    if (!product) return;

    const customer = CustomerManager.getById(product.customerId);
    const installment = product.installments.find(i => i.number === installmentNumber);
    if (!installment) return;

    document.getElementById('paymentProductId').value = productId;
    document.getElementById('paymentInstallmentNumber').value = installmentNumber;
    document.getElementById('paymentCustomerId').value = product.customerId;
    document.getElementById('paymentCustomerName').textContent = customer ? customer.name : '-';
    document.getElementById('paymentProductName').textContent = product.name;
    document.getElementById('paymentInstallmentLabel').textContent = `قسط رقم ${installmentNumber} من ${product.installmentsCount}`;
    document.getElementById('paymentRequiredAmount').textContent = Utilities.formatCurrency(installment.amount);

    const remainingAmount = parseFloat(installment.amount) - parseFloat(installment.paidAmount || 0);
    document.getElementById('paymentAmount').value = remainingAmount.toFixed(2);
    document.getElementById('paymentDate').value = Utilities.getTodayString();
    document.getElementById('paymentMethod').value = 'cash';
    document.getElementById('paymentNotes').value = '';

    ModalManager.open('paymentModal');
}

/* ===========================
   Customer Detail Functions
   =========================== */
function loadCustomerDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const customerId = urlParams.get('id');

    if (!customerId) return;

    const customer = CustomerManager.getById(customerId);
    if (!customer) {
        Toast.error('خطأ', 'العميل غير موجود');
        return;
    }

    const headerContainer = document.getElementById('customerDetailHeader');
    if (headerContainer) {
        const avatarColor = Utilities.getAvatarColor(customer.name);
        headerContainer.innerHTML = `
            <div class="customer-detail-avatar" style="background:${avatarColor}">
                ${Utilities.getInitials(customer.name)}
            </div>
            <div class="customer-detail-info">
                <h2 class="customer-detail-name">${Utilities.escapeHtml(customer.name)}</h2>
                <div class="customer-detail-meta">
                    <span class="customer-detail-meta-item">
                        <i class="fas fa-phone"></i>
                        ${Utilities.escapeHtml(customer.phone)}
                    </span>
                    ${customer.email ? `
                    <span class="customer-detail-meta-item">
                        <i class="fas fa-envelope"></i>
                        ${Utilities.escapeHtml(customer.email)}
                    </span>
                    ` : ''}
                    ${customer.address ? `
                    <span class="customer-detail-meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        ${Utilities.escapeHtml(customer.address)}
                    </span>
                    ` : ''}
                </div>
            </div>
            <div class="d-flex gap-1">
                <button class="btn btn-outline btn-sm" onclick="openCustomerModal('${customer.id}')">
                    <i class="fas fa-edit"></i> تعديل
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteCustomer('${customer.id}')">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
        `;
    }

    const products = ProductManager.getByCustomerId(customerId);
    let totalPaid = 0;
    let totalRemaining = 0;
    let totalInstallmentsCount = 0;
    let paidInstallmentsCount = 0;

    products.forEach(product => {
        (product.installments || []).forEach(inst => {
            totalInstallmentsCount++;
            if (inst.status === 'paid') {
                paidInstallmentsCount++;
                totalPaid += parseFloat(inst.paidAmount || inst.amount);
            } else {
                totalRemaining += parseFloat(inst.amount) - parseFloat(inst.paidAmount || 0);
            }
        });
    });

    const totalPrice = CustomerManager.getCustomerTotalPrice(customerId);
    const overallProgress = totalInstallmentsCount > 0 ? ((paidInstallmentsCount / totalInstallmentsCount) * 100) : 0;

    const statsContainer = document.getElementById('customerDetailStats');
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="customer-stat">
                <div class="customer-stat-value text-primary">${Utilities.formatCurrency(totalPrice)}</div>
                <div class="customer-stat-label">الإجمالي</div>
            </div>
            <div class="customer-stat">
                <div class="customer-stat-value text-success">${Utilities.formatCurrency(totalPaid)}</div>
                <div class="customer-stat-label">المدفوع</div>
            </div>
            <div class="customer-stat">
                <div class="customer-stat-value text-warning">${Utilities.formatCurrency(totalRemaining)}</div>
                <div class="customer-stat-label">المتبقي</div>
            </div>
            <div class="customer-stat">
                <div class="customer-stat-value">${paidInstallmentsCount}/${totalInstallmentsCount}</div>
                <div class="customer-stat-label">الأقساط</div>
            </div>
        `;
    }

    const progressContainer = document.getElementById('customerProgress');
    if (progressContainer) {
        let progressClass = '';
        if (overallProgress >= 80) progressClass = 'success';
        else if (overallProgress >= 40) progressClass = '';
        else progressClass = 'warning';

        progressContainer.innerHTML = `
            <div class="progress-info">
                <span class="progress-text">التقدم في السداد</span>
                <span class="progress-percentage">${overallProgress.toFixed(1)}%</span>
            </div>
            <div class="progress-bar-container">
                <div class="progress-bar ${progressClass}" style="width:${overallProgress}%"></div>
            </div>
            <div class="progress-info mt-1">
                <span class="progress-text">${paidInstallmentsCount} قسط مدفوع</span>
                <span class="progress-text">${totalInstallmentsCount - paidInstallmentsCount} قسط متبقي</span>
            </div>
        `;
    }

    const productsContainer = document.getElementById('customerProducts');
    if (productsContainer) {
        if (products.length === 0) {
            productsContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-content">
                        <i class="fas fa-box-open"></i>
                        <p>لا توجد مواد مسجلة بعد</p>
                        <button class="btn btn-primary mt-2" onclick="openProductModal('${customerId}')">
                            <i class="fas fa-plus"></i> إضافة مادة
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        productsContainer.innerHTML = products.map(product => {
            const paidCount = product.installments.filter(i => i.status === 'paid').length;
            const total = product.installments.length;
            const progress = total > 0 ? ((paidCount / total) * 100) : 0;
            const nextDue = InstallmentEngine.getNextDueDate(product.id);

            let progressClass = '';
            if (progress >= 80) progressClass = 'success';
            else if (progress < 40) progressClass = 'warning';

            return `
                <div class="card mb-3">
                    <div class="card-header">
                        <h3 class="card-title">
                            <i class="fas fa-box"></i>
                            ${Utilities.escapeHtml(product.name)}
                        </h3>
                        <div class="card-actions">
                            <button class="btn btn-outline btn-sm" onclick="openProductModal('${customerId}', '${product.id}')">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-danger btn-sm" onclick="deleteProduct('${product.id}', '${customerId}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="d-flex gap-3 mb-3" style="flex-wrap:wrap;">
                            <div class="customer-stat" style="flex:1;min-width:120px;">
                                <div class="customer-stat-value text-primary">${Utilities.formatCurrency(product.totalPrice)}</div>
                                <div class="customer-stat-label">السعر الإجمالي</div>
                            </div>
                            <div class="customer-stat" style="flex:1;min-width:120px;">
                                <div class="customer-stat-value">${Utilities.formatCurrency(product.advance)}</div>
                                <div class="customer-stat-label">الدفعة المقدمة</div>
                            </div>
                            <div class="customer-stat" style="flex:1;min-width:120px;">
                                <div class="customer-stat-value text-success">${Utilities.formatCurrency(product.monthlyAmount)}</div>
                                <div class="customer-stat-label">القسط الشهري</div>
                            </div>
                            ${nextDue ? `
                            <div class="customer-stat" style="flex:1;min-width:120px;">
                                <div class="customer-stat-value text-warning">${Utilities.formatDateShort(nextDue)}</div>
                                <div class="customer-stat-label">الاستحقاق القادم</div>
                            </div>
                            ` : ''}
                        </div>
                        <div class="progress-bar-container mb-2">
                            <div class="progress-bar ${progressClass}" style="width:${progress}%"></div>
                        </div>
                        <div class="progress-info mb-3">
                            <span class="progress-text">${paidCount} من ${total} أقساط مدفوعة</span>
                            <span class="progress-percentage">${progress.toFixed(1)}%</span>
                        </div>
                        <div class="table-responsive">
                            <table class="installment-mini-table">
                                <thead>
                                    <tr>
                                        <th>رقم القسط</th>
                                        <th>المبلغ</th>
                                        <th>تاريخ الاستحقاق</th>
                                        <th>الحالة</th>
                                        <th>الإجراء</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${product.installments.map(inst => {
                                        const isOverdue = inst.status !== 'paid' && inst.dueDate < Utilities.getTodayString();
                                        let statusClass = inst.status === 'paid' ? 'paid' : (isOverdue ? 'overdue' : 'pending');
                                        let statusText = inst.status === 'paid' ? 'مدفوع' : (isOverdue ? 'متأخر' : 'مستحق');

                                        return `
                                            <tr class="${inst.status === 'paid' ? 'paid-row' : ''}">
                                                <td class="fw-semibold">${inst.number}</td>
                                                <td>${Utilities.formatCurrency(inst.amount)}</td>
                                                <td>${Utilities.formatDate(inst.dueDate)}</td>
                                                <td><span class="status-badge ${statusClass}"><i class="fas fa-circle"></i> ${statusText}</span></td>
                                                <td>
                                                    ${inst.status !== 'paid' ? `
                                                        <button class="btn btn-success btn-sm" onclick="openPaymentModal('${product.id}', ${inst.number})">
                                                            <i class="fas fa-hand-holding-dollar"></i> دفع
                                                        </button>
                                                    ` : `
                                                        <span class="text-success fw-semibold">
                                                            <i class="fas fa-check-circle"></i>
                                                            ${inst.paidDate ? Utilities.formatDateShort(inst.paidDate) : ''}
                                                        </span>
                                                    `}
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function deleteCustomer(customerId) {
    if (!AuthManager.hasPermission('manage_customers')) {
        Toast.error('خطأ', 'ليس لديك صلاحية حذف العملاء');
        return;
    }
    const customer = CustomerManager.getById(customerId);
    if (!customer) return;

    ModalManager.confirm(
        'حذف العميل',
        `هل أنت متأكد من حذف "${customer.name}"؟`,
        'سيتم حذف جميع المواد والأقساط المرتبطة بهذا العميل',
        () => {
            CustomerManager.delete(customerId);
            Toast.success('تم بنجاح', 'تم حذف العميل بنجاح');
            refreshDashboard();
            window.location.href = 'customers.html';
        }
    );
}

function deleteProduct(productId, customerId) {
    if (!AuthManager.hasPermission('manage_products')) {
        Toast.error('خطأ', 'ليس لديك صلاحية حذف المواد');
        return;
    }
    const product = ProductManager.getById(productId);
    if (!product) return;

    ModalManager.confirm(
        'حذف المادة',
        `هل أنت متأكد من حذف "${product.name}"؟`,
        'سيتم حذف جميع الأقساط المرتبطة بهذه المادة',
        () => {
            ProductManager.delete(productId);
            Toast.success('تم بنجاح', 'تم حذف المادة بنجاح');
            refreshDashboard();
            if (typeof loadCustomerDetail === 'function') loadCustomerDetail();
        }
    );
}

/* ===========================
   Customers Page Functions
   =========================== */
function loadCustomersTable() {
    const tbody = document.getElementById('customersTableBody');
    if (!tbody) return;

    const searchInput = document.getElementById('customersSearch');
    const filterSelect = document.getElementById('customersFilter');

    const query = searchInput ? searchInput.value : '';
    let customers = CustomerManager.search(query);

    if (filterSelect && filterSelect.value) {
        const now = new Date();
        customers = customers.filter(c => {
            const products = ProductManager.getByCustomerId(c.id);
            if (filterSelect.value === 'has-products') return products.length > 0;
            if (filterSelect.value === 'no-products') return products.length === 0;
            if (filterSelect.value === 'overdue') {
                return InstallmentEngine.getOverdueInstallments().some(o => o.customerId === c.id);
            }
            return true;
        });
    }

    if (customers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <div class="empty-state-content">
                        <i class="fas fa-users"></i>
                        <p>${query ? 'لا توجد نتائج للبحث' : 'لا يوجد عملاء مسجلين بعد'}</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = customers.map(customer => {
        const products = ProductManager.getByCustomerId(customer.id);
        const totalPaid = CustomerManager.getCustomerTotalPaid(customer.id);
        const totalRemaining = CustomerManager.getCustomerTotalRemaining(customer.id);
        const hasOverdue = InstallmentEngine.getOverdueInstallments().some(o => o.customerId === customer.id);
        const avatarColor = Utilities.getAvatarColor(customer.name);

        return `
            <tr>
                <td>
                    <div class="d-flex align-items-center gap-1">
                        <div class="avatar" style="background:${avatarColor};width:36px;height:36px;font-size:13px;">
                            ${Utilities.getInitials(customer.name)}
                        </div>
                        <div>
                            <div class="fw-semibold">${Utilities.escapeHtml(customer.name)}</div>
                            <div class="text-muted" style="font-size:12px;">${Utilities.escapeHtml(customer.phone)}</div>
                        </div>
                    </div>
                </td>
                <td>${products.length}</td>
                <td class="fw-bold text-success">${Utilities.formatCurrency(totalPaid)}</td>
                <td class="fw-bold text-warning">${Utilities.formatCurrency(totalRemaining)}</td>
                <td>${hasOverdue ? '<span class="status-badge overdue"><i class="fas fa-circle"></i> متأخر</span>' : '<span class="status-badge paid"><i class="fas fa-circle"></i> سليم</span>'}</td>
                <td>${Utilities.formatDate(customer.createdAt)}</td>
                <td>
                    <div class="d-flex gap-1">
                        <a href="customer.html?id=${customer.id}" class="btn btn-icon btn-sm btn-outline" title="عرض التفاصيل">
                            <i class="fas fa-eye"></i>
                        </a>
                        <button class="btn btn-icon btn-sm btn-outline" onclick="openCustomerModal('${customer.id}')" title="تعديل">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-icon btn-sm btn-danger" onclick="deleteCustomerFromTable('${customer.id}')" title="حذف">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function deleteCustomerFromTable(customerId) {
    if (!AuthManager.hasPermission('manage_customers')) {
        Toast.error('خطأ', 'ليس لديك صلاحية حذف العملاء');
        return;
    }
    const customer = CustomerManager.getById(customerId);
    if (!customer) return;

    ModalManager.confirm(
        'حذف العميل',
        `هل أنت متأكد من حذف "${customer.name}"؟`,
        'سيتم حذف جميع المواد والأقساط المرتبطة بهذا العميل',
        () => {
            CustomerManager.delete(customerId);
            Toast.success('تم بنجاح', 'تم حذف العميل بنجاح');
            loadCustomersTable();
            refreshDashboard();
        }
    );
}

/* ===========================
   Notifications Page Functions
   =========================== */
function loadNotifications() {
    const container = document.getElementById('notificationsList');
    if (!container) return;

    const overdue = InstallmentEngine.getOverdueInstallments();
    const dueToday = InstallmentEngine.getInstallmentsDueToday();
    const dueTomorrow = InstallmentEngine.getUpcomingInstallments(1).filter(
        i => Utilities.getDaysUntilDue(i.dueDate) === 1
    );
    const dueSoon = InstallmentEngine.getUpcomingInstallments(7).filter(
        i => {
            const days = Utilities.getDaysUntilDue(i.dueDate);
            return days > 2 && days <= 7;
        }
    );

    let allNotifications = [];

    overdue.forEach(inst => {
        const days = Math.abs(Utilities.getDaysUntilDue(inst.dueDate));
        allNotifications.push({
            ...inst,
            type: 'overdue',
            daysText: `متأخر ${days} ${days === 1 ? 'يوم' : 'أيام'}`,
            sortOrder: 0
        });
    });

    dueToday.forEach(inst => {
        allNotifications.push({
            ...inst,
            type: 'due-today',
            daysText: 'مستحق اليوم',
            sortOrder: 1
        });
    });

    dueTomorrow.forEach(inst => {
        allNotifications.push({
            ...inst,
            type: 'due-today',
            daysText: 'مستحق غداً',
            sortOrder: 2
        });
    });

    dueSoon.forEach(inst => {
        const days = Utilities.getDaysUntilDue(inst.dueDate);
        allNotifications.push({
            ...inst,
            type: 'upcoming',
            daysText: `مستحق بعد ${days} أيام`,
            sortOrder: 3
        });
    });

    allNotifications.sort((a, b) => a.sortOrder - b.sortOrder);

    const overdueTab = document.getElementById('overdueCount');
    const todayTab = document.getElementById('todayCount');
    const soonTab = document.getElementById('soonCount');

    if (overdueTab) overdueTab.textContent = overdue.length;
    if (todayTab) todayTab.textContent = dueToday.length;
    if (soonTab) soonTab.textContent = dueSoon.length + dueTomorrow.length;

    if (allNotifications.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-content">
                    <i class="fas fa-bell-slash"></i>
                    <p>لا توجد تنبيهات حالياً</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = allNotifications.map(inst => {
        let iconClass = 'upcoming';
        let icon = 'fas fa-clock';

        if (inst.type === 'overdue') {
            iconClass = 'overdue';
            icon = 'fas fa-exclamation-circle';
        } else if (inst.type === 'due-today') {
            iconClass = 'due-today';
            icon = 'fas fa-calendar-day';
        }

        return `
            <div class="notification-item" data-type="${inst.type}">
                <div class="notification-item-icon ${iconClass}">
                    <i class="${icon}"></i>
                </div>
                <div class="notification-item-content">
                    <span class="notification-item-title">${Utilities.escapeHtml(inst.customerName)} - ${Utilities.escapeHtml(inst.productName)}</span>
                    <span class="notification-item-detail">قسط رقم ${inst.number} - ${Utilities.formatCurrency(inst.amount)} - ${inst.daysText}</span>
                </div>
                <div class="notification-item-actions">
                    <button class="btn btn-success btn-sm" onclick="openPaymentModal('${inst.productId}', ${inst.number})">
                        <i class="fas fa-hand-holding-dollar"></i> دفع
                    </button>
                    <a href="customer.html?id=${inst.customerId}" class="btn btn-outline btn-sm">
                        <i class="fas fa-user"></i> العميل
                    </a>
                    ${inst.customerPhone ? `
                    <a href="tel:${inst.customerPhone}" class="btn btn-outline btn-sm">
                        <i class="fas fa-phone"></i> اتصال
                    </a>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function filterNotifications(type) {
    const items = document.querySelectorAll('.notification-item');
    items.forEach(item => {
        if (type === 'all') {
            item.style.display = '';
        } else {
            item.style.display = item.dataset.type === type ? '' : 'none';
        }
    });
}

/* ===========================
   Reports Page Functions
   =========================== */
function loadReports() {
    loadReportSummary();
    loadReportTable();
    loadTopCustomersReport();
    loadOverdueReport();
    loadMonthlyChartReport();
}

function loadReportSummary() {
    const stats = ReportsEngine.getOverallStats();

    const summaryContainer = document.getElementById('reportSummary');
    if (summaryContainer) {
        summaryContainer.innerHTML = `
            <div class="report-summary-card">
                <div class="report-summary-icon" style="background:var(--primary-bg);color:var(--primary);">
                    <i class="fas fa-money-bill-wave"></i>
                </div>
                <div class="report-summary-value">${Utilities.formatCurrency(stats.paidAmount)}</div>
                <div class="report-summary-label">إجمالي المحصّل</div>
            </div>
            <div class="report-summary-card">
                <div class="report-summary-icon" style="background:var(--warning-bg);color:var(--warning);">
                    <i class="fas fa-coins"></i>
                </div>
                <div class="report-summary-value">${Utilities.formatCurrency(stats.remainingAmount)}</div>
                <div class="report-summary-label">المتبقي من الأقساط</div>
            </div>
            <div class="report-summary-card">
                <div class="report-summary-icon" style="background:var(--success-bg);color:var(--success);">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="report-summary-value">${stats.paidInstallments}</div>
                <div class="report-summary-label">الأقساط المدفوعة</div>
            </div>
            <div class="report-summary-card">
                <div class="report-summary-icon" style="background:var(--danger-bg);color:var(--danger);">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="report-summary-value">${stats.overdueInstallments}</div>
                <div class="report-summary-label">الأقساط المتأخرة</div>
            </div>
            <div class="report-summary-card">
                <div class="report-summary-icon" style="background:var(--primary-bg);color:var(--primary);">
                    <i class="fas fa-percent"></i>
                </div>
                <div class="report-summary-value">%${stats.collectionRate}</div>
                <div class="report-summary-label">نسبة التحصيل</div>
            </div>
            <div class="report-summary-card">
                <div class="report-summary-icon" style="background:var(--success-bg);color:var(--success);">
                    <i class="fas fa-users"></i>
                </div>
                <div class="report-summary-value">${stats.totalCustomers}</div>
                <div class="report-summary-label">إجمالي العملاء</div>
            </div>
        `;
    }
}

function loadReportTable() {
    const tbody = document.getElementById('reportTableBody');
    if (!tbody) return;

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const report = ReportsEngine.getMonthlyReport(year, month);

    if (report.payments.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    <div class="empty-state-content">
                        <i class="fas fa-receipt"></i>
                        <p>لا توجد دفعات هذا الشهر</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = report.payments.map(inst => `
        <tr>
            <td class="fw-semibold">${Utilities.escapeHtml(inst.customerName)}</td>
            <td>${Utilities.escapeHtml(inst.productName)}</td>
            <td class="fw-bold text-success">${Utilities.formatCurrency(inst.paidAmount || inst.amount)}</td>
            <td>${Utilities.formatDate(inst.paidDate)}</td>
            <td>${Utilities.getPaymentMethodName(inst.paymentMethod)}</td>
        </tr>
    `).join('');
}

function loadTopCustomersReport() {
    const container = document.getElementById('topCustomersReport');
    if (!container) return;

    const topCustomers = ReportsEngine.getTopCustomers(10);

    if (topCustomers.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-content">
                    <i class="fas fa-trophy"></i>
                    <p>لا يوجد بيانات كافية</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="table-responsive">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>الترتيب</th>
                        <th>العميل</th>
                        <th>الهاتف</th>
                        <th>إجمالي المدفوع</th>
                    </tr>
                </thead>
                <tbody>
                    ${topCustomers.map((c, i) => `
                        <tr>
                            <td><span class="top-customer-rank ${i < 3 ? 'rank-' + (i + 1) : 'rank-other'}" style="width:28px;height:28px;font-size:12px;">${i + 1}</span></td>
                            <td class="fw-semibold">${Utilities.escapeHtml(c.name)}</td>
                            <td>${Utilities.escapeHtml(c.phone)}</td>
                            <td class="fw-bold text-success">${Utilities.formatCurrency(c.totalPaid)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function loadOverdueReport() {
    const container = document.getElementById('overdueReport');
    if (!container) return;

    const overdue = InstallmentEngine.getOverdueInstallments();

    if (overdue.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-content">
                    <i class="fas fa-check-circle text-success"></i>
                    <p>لا توجد أقساط متأخرة - ممتاز!</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="table-responsive">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>العميل</th>
                        <th>المادة</th>
                        <th>رقم القسط</th>
                        <th>المبلغ</th>
                        <th>تاريخ الاستحقاق</th>
                        <th>الأيام المتأخرة</th>
                    </tr>
                </thead>
                <tbody>
                    ${overdue.map(inst => {
                        const days = Math.abs(Utilities.getDaysUntilDue(inst.dueDate));
                        return `
                            <tr>
                                <td class="fw-semibold">${Utilities.escapeHtml(inst.customerName)}</td>
                                <td>${Utilities.escapeHtml(inst.productName)}</td>
                                <td>${inst.number}</td>
                                <td class="fw-bold">${Utilities.formatCurrency(inst.amount)}</td>
                                <td>${Utilities.formatDate(inst.dueDate)}</td>
                                <td><span class="status-badge overdue"><i class="fas fa-clock"></i> ${days} يوم</span></td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function loadMonthlyChartReport() {
    const now = new Date();
    const data = [];
    for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const report = ReportsEngine.getMonthlyReport(date.getFullYear(), date.getMonth() + 1);
        data.push({
            label: Utilities.getMonthName(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`),
            value: report.collected,
            color: '#2563EB'
        });
    }

    ChartUtils.drawBarChart('reportChart', data, { width: 800, height: 280 });
}

/* ===========================
   Settings Page Functions
   =========================== */
function loadSettings() {
    const settings = StorageManager.get('app_settings') || {
        darkMode: false,
        primaryColor: '#2563EB'
    };

    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.checked = settings.darkMode;
    }

    if (settings.darkMode) {
        document.body.classList.add('dark-mode');
    }

    if (settings.primaryColor) {
        document.documentElement.style.setProperty('--primary', settings.primaryColor);
        document.querySelectorAll('.color-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.color === settings.primaryColor);
        });
    }
}

function saveSettings(key, value) {
    const settings = StorageManager.get('app_settings') || {};
    settings[key] = value;
    StorageManager.set('app_settings', settings);
}

function backupData() {
    const data = StorageManager.exportAll();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `installment-backup-${Utilities.getTodayString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    Toast.success('تم بنجاح', 'تم إنشاء النسخة الاحتياطية');
}

function restoreData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const success = StorageManager.importAll(event.target.result);
            if (success) {
                Toast.success('تم بنجاح', 'تم استعادة البيانات بنجاح');
                setTimeout(() => location.reload(), 1000);
            } else {
                Toast.error('خطأ', 'فشل في استعادة البيانات');
            }
        };
        reader.readAsText(file);
    };
    input.click();
}

function clearAllData() {
    ModalManager.confirm(
        'مسح جميع البيانات',
        'هل أنت متأكد من مسح جميع البيانات؟',
        'لا يمكن التراجع عن هذا الإجراء - سيتم حذف جميع العملاء والأقساط',
        () => {
            var settings = StorageManager.get('app_settings') || {};
            var users = StorageManager.get('auth_users');
            var session = StorageManager.get('auth_session');
            StorageManager.clear();
            StorageManager.set('app_settings', settings);
            if (users) StorageManager.set('auth_users', users);
            if (session) StorageManager.set('auth_session', session);
            Toast.success('تم بنجاح', 'تم مسح جميع البيانات');
            setTimeout(() => location.reload(), 1000);
        }
    );
}

/* ===========================
   Global Search
   =========================== */
function initGlobalSearch() {
    const searchInput = document.getElementById('globalSearch');
    if (!searchInput) return;

    const searchBox = searchInput.closest('.search-box');
    let dropdown = document.getElementById('searchDropdown');
    if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.id = 'searchDropdown';
        dropdown.className = 'search-dropdown';
        searchBox.style.position = 'relative';
        searchBox.appendChild(dropdown);
    }

    function showResults(results, query) {
        if (results.length === 0) {
            dropdown.innerHTML = `
                <div class="search-dropdown-empty">
                    <i class="fas fa-search"></i>
                    <p>لا توجد نتائج لـ "${Utilities.escapeHtml(query)}"</p>
                    <button class="btn btn-primary btn-sm" onclick="addCustomerFromSearch('${Utilities.escapeHtml(query)}')">
                        <i class="fas fa-plus"></i> إضافة عميل جديد
                    </button>
                </div>
            `;
            dropdown.classList.add('active');
            return;
        }

        dropdown.innerHTML = `
            <div class="search-dropdown-header">
                <span>${results.length} نتيجة</span>
            </div>
            ${results.map(customer => {
                const avatarColor = Utilities.getAvatarColor(customer.name);
                const products = ProductManager.getByCustomerId(customer.id);
                const totalRemaining = CustomerManager.getCustomerTotalRemaining(customer.id);
                return `
                    <a href="customer.html?id=${customer.id}" class="search-dropdown-item">
                        <div class="search-dropdown-avatar" style="background:${avatarColor};">
                            ${Utilities.getInitials(customer.name)}
                        </div>
                        <div class="search-dropdown-info">
                            <span class="search-dropdown-name">${Utilities.escapeHtml(customer.name)}</span>
                            <span class="search-dropdown-detail">
                                <i class="fas fa-phone"></i> ${Utilities.escapeHtml(customer.phone || 'بدون هاتف')}
                            </span>
                        </div>
                        <div class="search-dropdown-meta">
                            <span class="search-dropdown-products">${products.length} مادة</span>
                            ${totalRemaining > 0 ? `<span class="search-dropdown-remaining">${Utilities.formatCurrency(totalRemaining)}</span>` : ''}
                        </div>
                    </a>
                `;
            }).join('')}
        `;
        dropdown.classList.add('active');
    }

    function hideDropdown() {
        setTimeout(() => {
            dropdown.classList.remove('active');
        }, 200);
    }

    searchInput.addEventListener('input', Utilities.debounce((e) => {
        const query = e.target.value.trim();
        if (query.length < 2) {
            dropdown.classList.remove('active');
            return;
        }
        const customers = CustomerManager.search(query);
        showResults(customers, query);
    }, 300));

    searchInput.addEventListener('focus', () => {
        const query = searchInput.value.trim();
        if (query.length >= 2) {
            const customers = CustomerManager.search(query);
            showResults(customers, query);
        }
    });

    searchInput.addEventListener('blur', hideDropdown);

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            dropdown.classList.remove('active');
            searchInput.blur();
        }
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query.length < 1) return;
            const customers = CustomerManager.search(query);
            if (customers.length === 1) {
                window.location.href = `customer.html?id=${customers[0].id}`;
            } else if (customers.length > 1) {
                showResults(customers, query);
            } else {
                addCustomerFromSearch(query);
            }
        }
    });
}

function addCustomerFromSearch(name) {
    window.location.href = `customers.html?add=1&name=${encodeURIComponent(name)}`;
}

/* ===========================
   Ripple Effect Init
   =========================== */
function initRipple() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn, .quick-action-btn');
        if (btn) {
            createRipple(e);
        }
    });
}

/* ===========================
   Sidebar Toggle
   =========================== */
function initSidebar() {
    const menuToggle = document.getElementById('menuToggleBtn');
    const sidebar = document.getElementById('sidebar');
    const sidebarClose = document.getElementById('sidebarCloseBtn');
    const mainContent = document.getElementById('mainContent');

    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('active');
        });
    }

    if (sidebarClose) {
        sidebarClose.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
        });
    }

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    });
}

/* ===========================
   Dark Mode Toggle
   =========================== */
function initDarkMode() {
    const themeToggle = document.getElementById('themeToggleBtn');
    if (!themeToggle) return;

    const settings = StorageManager.get('app_settings') || {};
    if (settings.darkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        saveSettings('darkMode', isDark);
    });
}

/* ===========================
   Date Display
   =========================== */
function updateCurrentDate() {
    const dateEl = document.getElementById('currentDate');
    if (dateEl) {
        dateEl.textContent = Utilities.getTodayFormatted();
    }
}

/* ===========================
   Event Delegation
   =========================== */
function initEventDelegation() {
    document.addEventListener('click', (e) => {
        const quickPayBtn = e.target.closest('.quick-pay-btn');
        if (quickPayBtn) {
            e.preventDefault();
            const productId = quickPayBtn.dataset.productId;
            const installment = parseInt(quickPayBtn.dataset.installment);
            openPaymentModal(productId, installment);
            return;
        }

        const topCustomerCard = e.target.closest('.top-customer-card');
        if (topCustomerCard) {
            const customerId = topCustomerCard.dataset.customerId;
            if (customerId) {
                window.location.href = `customer.html?id=${customerId}`;
            }
            return;
        }

        const upcomingItem = e.target.closest('.upcoming-item');
        if (upcomingItem && !e.target.closest('button')) {
            const customerId = upcomingItem.dataset.customerId;
            if (customerId) {
                window.location.href = `customer.html?id=${customerId}`;
            }
            return;
        }
    });
}

/* ===========================
   Modal Overlay Click to Close
   =========================== */
function initModalOverlayClose() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            ModalManager.closeAll();
        }
    });
}

/* ===========================
   Notification Filters (Notifications Page)
   =========================== */
function initNotificationFilters() {
    const filterBtns = document.querySelectorAll('.tab-btn[data-filter]');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterNotifications(btn.dataset.filter);
        });
    });
}

/* ===========================
   Settings Event Handlers
   =========================== */
function initSettingsHandlers() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', (e) => {
            const isDark = e.target.checked;
            document.body.classList.toggle('dark-mode', isDark);
            saveSettings('darkMode', isDark);

            const themeToggle = document.getElementById('themeToggleBtn');
            if (themeToggle) {
                themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            }
        });
    }

    document.querySelectorAll('.color-option').forEach(opt => {
        opt.addEventListener('click', () => {
            const color = opt.dataset.color;
            document.documentElement.style.setProperty('--primary', color);
            document.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            saveSettings('primaryColor', color);
        });
    });

    const backupBtn = document.getElementById('backupBtn');
    if (backupBtn) backupBtn.addEventListener('click', backupData);

    const restoreBtn = document.getElementById('restoreBtn');
    if (restoreBtn) restoreBtn.addEventListener('click', restoreData);

    const clearBtn = document.getElementById('clearDataBtn');
    if (clearBtn) clearBtn.addEventListener('click', clearAllData);
}

/* ===========================
   Monthly Overview Period Change
   =========================== */
function initMonthlyOverviewPeriod() {
    const select = document.getElementById('monthlyOverviewPeriod');
    if (select) {
        select.addEventListener('change', () => {
            updateMonthlyChart();
        });
    }
}

/* ===========================
   Quick Action Buttons (Dashboard)
   =========================== */
function initQuickActions() {
    const quickAddCustomer = document.getElementById('quickAddCustomer');
    if (quickAddCustomer) {
        quickAddCustomer.addEventListener('click', () => {
            openCustomerModal();
        });
    }

    const quickAddPayment = document.getElementById('quickAddPayment');
    if (quickAddPayment) {
        quickAddPayment.addEventListener('click', () => {
            const overdue = InstallmentEngine.getOverdueInstallments();
            const upcoming = InstallmentEngine.getUpcomingInstallments(7);
            const all = [...overdue, ...upcoming];

            if (all.length > 0) {
                openPaymentModal(all[0].productId, all[0].number);
            } else {
                Toast.info('معلومة', 'لا توجد أقساط مستحقة حالياً');
            }
        });
    }

    const quickViewOverdue = document.getElementById('quickViewOverdue');
    if (quickViewOverdue) {
        quickViewOverdue.addEventListener('click', () => {
            window.location.href = 'notifications.html';
        });
    }

    const quickGenerateReport = document.getElementById('quickGenerateReport');
    if (quickGenerateReport) {
        quickGenerateReport.addEventListener('click', () => {
            window.location.href = 'reports.html';
        });
    }

    const quickBackup = document.getElementById('quickBackup');
    if (quickBackup) {
        quickBackup.addEventListener('click', backupData);
    }

    const quickNotifications = document.getElementById('quickNotifications');
    if (quickNotifications) {
        quickNotifications.addEventListener('click', () => {
            window.location.href = 'notifications.html';
        });
    }

    const addNewCustomerBtn = document.getElementById('addNewCustomerBtn');
    if (addNewCustomerBtn) {
        addNewCustomerBtn.addEventListener('click', () => {
            openCustomerModal();
        });
    }
}

/* ===========================
   Customers Page Init
   =========================== */
function initCustomersPage() {
    const addBtn = document.getElementById('addCustomerBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            openCustomerModal();
        });
    }

    const searchInput = document.getElementById('customersSearch');
    if (searchInput) {
        searchInput.addEventListener('input', Utilities.debounce(() => {
            loadCustomersTable();
        }, 300));
    }

    const filterSelect = document.getElementById('customersFilter');
    if (filterSelect) {
        filterSelect.addEventListener('change', () => {
            loadCustomersTable();
        });
    }

    loadCustomersTable();
}

/* ===========================
   Customer Detail Page Init
   =========================== */
function initCustomerDetailPage() {
    loadCustomerDetail();
}

/* ===========================
   Notifications Page Init
   =========================== */
function initNotificationsPage() {
    loadNotifications();
    initNotificationFilters();
}

/* ===========================
   Reports Page Init
   =========================== */
function initReportsPage() {
    loadReports();
}

/* ===========================
   Settings Page Init
   =========================== */
function initSettingsPage() {
    loadSettings();
    initSettingsHandlers();
}

/* ===========================
   Page Detection and Init
   =========================== */
function detectPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop().split('\\').pop() || 'index.html';

    if (filename === 'login.html') {
        return 'login';
    } else if (filename === '' || filename === 'index.html') {
        return 'dashboard';
    } else if (filename === 'customers.html') {
        return 'customers';
    } else if (filename === 'customer.html') {
        return 'customer-detail';
    } else if (filename === 'notifications.html') {
        return 'notifications';
    } else if (filename === 'reports.html') {
        return 'reports';
    } else if (filename === 'settings.html') {
        return 'settings';
    }

    return 'dashboard';
}

/* ===========================
   App Initialization
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
    const page = detectPage();

    if (page !== 'login') {
        if (!AuthManager.requireAuth()) return;
    }

    try {
        generateSampleData();
    } catch (e) {
        console.error('Sample data error:', e);
    }

    try {
        initSidebar();
        initDarkMode();
        initRipple();
        initEventDelegation();
        initModalOverlayClose();
        initGlobalSearch();
        updateCurrentDate();

        handleCustomerForm();
        handleProductForm();
        handlePaymentForm();
    } catch (e) {
        console.error('Init error:', e);
    }

    try {
        AuthManager.applyPermissions();
    } catch (e) {
        console.error('Permission error:', e);
    }

    try {
        switch (page) {
            case 'dashboard':
                refreshDashboard();
                initQuickActions();
                initMonthlyOverviewPeriod();
                break;

            case 'customers':
                initCustomersPage();
                break;

            case 'customer-detail':
                initCustomerDetailPage();
                break;

            case 'notifications':
                initNotificationsPage();
                break;

            case 'reports':
                initReportsPage();
                break;

            case 'settings':
                initSettingsPage();
                break;
        }
    } catch (e) {
        console.error('Page init error:', e);
    }
});