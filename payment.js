// Спочатку визначаємо функцію sendEmailViaAppsScript глобально (для доступу з консолі)
// Це має бути на початку файлу, щоб функція була доступна одразу
(function() {
    'use strict';
    
    // Визначаємо функцію відправки email
    window.sendEmailViaAppsScript = async function sendEmailViaAppsScript(email, courseName, courseLink) {
        const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzhplauCw3blBSkb0spIFMeYWAq-Rkw9k_sEWuZw2FPp9913-G3_pc04y3qFwmrUu2F/exec';
        
        // Перевірка вхідних даних
        if (!email || !courseName || !courseLink) {
            console.error('❌ Помилка: відсутні обов\'язкові дані для відправки email', { email, courseName, courseLink });
            return false;
        }
        
        console.log('🔄 Відправка email через Google Apps Script...');
        console.log('📋 Дані:', { email, courseName, courseLink });
        console.log('🔗 URL:', APPS_SCRIPT_URL);
        
        // СПОСІБ 1: Створення форми та відправка через iframe (найнадійніший)
        try {
            console.log('📤 Спробуємо через форму в iframe...');
            
            // Створюємо iframe для відправки форми (незамітно для користувача)
            const iframe = document.createElement('iframe');
            iframe.name = 'hidden_iframe_' + Date.now();
            iframe.style.display = 'none';
            iframe.style.width = '0';
            iframe.style.height = '0';
            iframe.style.border = 'none';
            document.body.appendChild(iframe);
            
            // Створюємо форму на сторінці (не в iframe)
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = APPS_SCRIPT_URL;
            form.target = iframe.name;
            form.style.display = 'none';
            
            // Додаємо поля форми
            const emailInput = document.createElement('input');
            emailInput.type = 'hidden';
            emailInput.name = 'email';
            emailInput.value = email;
            
            const courseNameInput = document.createElement('input');
            courseNameInput.type = 'hidden';
            courseNameInput.name = 'courseName';
            courseNameInput.value = courseName;
            
            const courseLinkInput = document.createElement('input');
            courseLinkInput.type = 'hidden';
            courseLinkInput.name = 'courseLink';
            courseLinkInput.value = courseLink;
            
            form.appendChild(emailInput);
            form.appendChild(courseNameInput);
            form.appendChild(courseLinkInput);
            
            document.body.appendChild(form);
            
            console.log('📋 Дані форми:', { email, courseName, courseLink });
            
            // Відправляємо форму
            form.submit();
            
            console.log('✅ Форма відправлена через iframe');
            
            // Видаляємо форму та iframe через 5 секунд
            setTimeout(() => {
                if (form.parentNode) {
                    document.body.removeChild(form);
                }
                if (iframe.parentNode) {
                    document.body.removeChild(iframe);
                }
            }, 5000);
            
            // СПОСІБ 2: Резервна відправка через fetch з FormData
            setTimeout(async () => {
                try {
                    console.log('📤 Резервна відправка через fetch з FormData...');
                    const formData = new FormData();
                    formData.append('email', email);
                    formData.append('courseName', courseName);
                    formData.append('courseLink', courseLink);
                    
                    await fetch(APPS_SCRIPT_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        body: formData
                    });
                    console.log('✅ Резервний запит через fetch відправлено');
                } catch (err) {
                    console.log('ℹ️ Резервний запит через fetch не відправлено:', err);
                }
            }, 1000);
            
            // СПОСІБ 3: Резервна відправка через URL параметри (GET)
            setTimeout(() => {
                try {
                    console.log('📤 Резервна відправка через URL параметри...');
                    const params = new URLSearchParams({
                        email: email,
                        courseName: courseName,
                        courseLink: courseLink
                    });
                    
                    const urlWithParams = APPS_SCRIPT_URL + '?' + params.toString();
                    const img = document.createElement('img');
                    img.src = urlWithParams;
                    img.style.display = 'none';
                    img.onerror = () => console.log('ℹ️ Резервний запит через URL не відправлено');
                    document.body.appendChild(img);
                    
                    setTimeout(() => {
                        if (img.parentNode) {
                            document.body.removeChild(img);
                        }
                    }, 2000);
                    
                    console.log('✅ Резервний запит через URL відправлено');
                } catch (urlErr) {
                    console.log('ℹ️ Резервний запит через URL не відправлено:', urlErr);
                }
            }, 2000);
            
            console.log('📧 Email має прийти на:', email);
            console.log('💡 Перевірте пошту та папку "Спам" через 1-2 хвилини');
            console.log('💡 Перевірте логи в Google Apps Script для підтвердження');
            
            return true;
            
        } catch (error) {
            console.error('❌ Помилка відправки email:', error);
            console.error('Деталі помилки:', {
                message: error.message,
                stack: error.stack,
                email: email,
                courseName: courseName,
                courseLink: courseLink
            });
            
            // Останній спосіб - через URL параметри (GET запит)
            try {
                console.log('🔄 Спробуємо через URL параметри...');
                const params = new URLSearchParams({
                    email: email,
                    courseName: courseName,
                    courseLink: courseLink
                });
                
                const urlWithParams = APPS_SCRIPT_URL + '?' + params.toString();
                const img = document.createElement('img');
                img.src = urlWithParams;
                img.style.display = 'none';
                document.body.appendChild(img);
                
                setTimeout(() => {
                    if (img.parentNode) {
                        document.body.removeChild(img);
                    }
                }, 2000);
                
                console.log('✅ Запит відправлено через URL параметри');
                return true;
            } catch (urlError) {
                console.error('❌ Помилка відправки через URL:', urlError);
                return false;
            }
        }
    };
})();

// Конфігурація WayForPay
const WAYFORPAY_CONFIG = {
    merchantAccount: 'igor54553_github_io1', // Merchant login
    merchantSecretKey: 'da1ee57610f45f7fd1674a3e051a3aee73cf8b9a', // Merchant secret key
    merchantPassword: '9a060d2670831e4fb319a72fbf6c67c0', // Merchant password
    merchantDomainName: window.location.hostname,
    returnUrl: window.location.origin + '/success.html',
    failureUrl: window.location.origin + '/failure.html',
    serviceUrl: 'https://your-app-script-url.apps.googleusercontent.com/wayforpay-callback' // URL вашого Google Apps Script
};

// Посилання на курси
const COURSE_LINKS = {
    basic: 'https://www.instagram.com/', // Тестове посилання для базового курсу
    premium: 'https://your-course-platform.com/premium-course' // Замініть на реальне посилання
};

// Поточний вибраний курс
let currentCourse = null;

// Відкриття модального вікна оплати
function openPaymentModal(courseType, courseName, coursePrice, wayForPayUrl = null) {
    // Посилання на WayForPay кнопки для курсів
    const defaultWayForPayUrls = {
        basic: 'https://secure.wayforpay.com/button/b58de65b60395',
        premium: 'https://secure.wayforpay.com/button/bfa934ae8c60a'
    };
    
    currentCourse = {
        type: courseType,
        name: courseName,
        price: coursePrice,
        wayForPayUrl: wayForPayUrl || (defaultWayForPayUrls[courseType] || null)
    };
    
    document.getElementById('courseTitle').textContent = courseName;
    document.getElementById('coursePrice').textContent = coursePrice + ' грн';
    document.getElementById('paymentModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Фокус на поле email
    setTimeout(() => {
        document.getElementById('email').focus();
    }, 300);
}

// Закриття модального вікна оплати
function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
    document.body.style.overflow = '';
    document.getElementById('paymentForm').reset();
    const wayForPayContainer = document.getElementById('wayForPayButtonContainer');
    if (wayForPayContainer) {
        wayForPayContainer.style.display = 'none';
    }
    currentCourse = null;
}

// Обробка кліку на кнопку WayForPay
function handleWayForPayClick(event) {
    event.preventDefault();
    
    if (!currentCourse) {
        showError('Помилка: курс не вибрано');
        return;
    }
    
    // Отримуємо email з форми
    const emailInput = document.getElementById('email');
    const email = emailInput ? emailInput.value.trim() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Перевіряємо email
    if (!email || !emailRegex.test(email)) {
        showError('Будь ласка, спочатку введіть коректний email адрес');
        if (emailInput) emailInput.focus();
        return;
    }
    
    // Перевіряємо наявність посилання WayForPay
    if (!currentCourse.wayForPayUrl) {
        showError('Помилка: посилання на оплату не знайдено');
        return;
    }
    
    // Зберігаємо email в localStorage перед переходом на WayForPay
    localStorage.setItem('paymentData', JSON.stringify({
        email: email,
        courseType: currentCourse.type,
        courseName: currentCourse.name,
        price: currentCourse.price,
        wayForPayUrl: currentCourse.wayForPayUrl
    }));
    
    // Закриваємо модальне вікно
    closePaymentModal();
    
    // Відкриваємо WayForPay в новій вкладці
    window.open(currentCourse.wayForPayUrl, '_blank');
}

// Обробка відправки форми оплати
async function handlePaymentSubmit(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        showError('Будь ласка, введіть коректний email адрес');
        return;
    }
    
    if (!currentCourse) {
        showError('Помилка: курс не вибрано');
        return;
    }
    
    // Показуємо індикатор завантаження
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Обробка...';
    
    try {
        // Якщо є посилання на WayForPay кнопку (для базового або преміум курсу)
        if (currentCourse.wayForPayUrl && (currentCourse.type === 'basic' || currentCourse.type === 'premium')) {
            // Перевіряємо, чи посилання валідне
            if (!currentCourse.wayForPayUrl || currentCourse.wayForPayUrl === '') {
                showError('Помилка: посилання на оплату не знайдено');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                return;
            }
            
            // Зберігаємо email в localStorage перед переходом на WayForPay
            localStorage.setItem('paymentData', JSON.stringify({
                email: email,
                courseType: currentCourse.type,
                courseName: currentCourse.name,
                price: currentCourse.price,
                wayForPayUrl: currentCourse.wayForPayUrl
            }));
            
            // Відкриваємо WayForPay в новій вкладці
            window.open(currentCourse.wayForPayUrl, '_blank');
            
            return;
        }
        
        // Стандартна обробка для інших курсів (якщо потрібно)
        // Перевіряємо, чи налаштований merchantAccount
        if (!WAYFORPAY_CONFIG.merchantAccount || WAYFORPAY_CONFIG.merchantAccount === 'YOUR_MERCHANT_ACCOUNT' || WAYFORPAY_CONFIG.merchantAccount === '') {
            showError('Помилка: merchant account не налаштовано. Будь ласка, зверніться до адміністратора.');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            return;
        }
        
        // Створюємо унікальний orderReference
        const orderReference = 'ORDER_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        // Підготовка даних для WayForPay
        const orderDate = Math.floor(Date.now() / 1000);
        const amount = currentCourse.price;
        
        // Створюємо підпис для WayForPay
        const merchantSignature = createWayForPaySignature({
            merchantAccount: WAYFORPAY_CONFIG.merchantAccount,
            merchantDomainName: WAYFORPAY_CONFIG.merchantDomainName,
            orderReference: orderReference,
            orderDate: orderDate,
            amount: amount,
            currency: 'UAH',
            productName: currentCourse.name,
            productCount: 1,
            productPrice: amount
        });
        
        // Зберігаємо дані в localStorage для подальшої обробки
        localStorage.setItem('paymentData', JSON.stringify({
            email: email,
            courseType: currentCourse.type,
            courseName: currentCourse.name,
            orderReference: orderReference,
            amount: amount
        }));
        
        // Створюємо форму для WayForPay
        const wayForPayForm = document.createElement('form');
        wayForPayForm.method = 'POST';
        wayForPayForm.action = 'https://secure.wayforpay.com/pay';
        wayForPayForm.style.display = 'none';
        
        const fields = {
            merchantAccount: WAYFORPAY_CONFIG.merchantAccount,
            merchantDomainName: WAYFORPAY_CONFIG.merchantDomainName,
            orderReference: orderReference,
            orderDate: orderDate,
            amount: amount,
            currency: 'UAH',
            productName: currentCourse.name,
            productCount: 1,
            productPrice: amount,
            merchantSignature: merchantSignature,
            returnUrl: WAYFORPAY_CONFIG.returnUrl,
            serviceUrl: WAYFORPAY_CONFIG.serviceUrl,
            clientEmail: email,
            language: 'UA'
        };
        
        for (const [key, value] of Object.entries(fields)) {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = value;
            wayForPayForm.appendChild(input);
        }
        
        document.body.appendChild(wayForPayForm);
        wayForPayForm.submit();
        
    } catch (error) {
        console.error('Помилка при обробці оплати:', error);
        showError('Сталася помилка. Спробуйте ще раз.');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

// Створення підпису для WayForPay
function createWayForPaySignature(data) {
    const signatureString = [
        data.merchantAccount,
        data.merchantDomainName,
        data.orderReference,
        data.orderDate,
        data.amount,
        data.currency,
        data.productName,
        data.productCount,
        data.productPrice
    ].join(';');
    
    // Використовуємо CryptoJS для створення HMAC-MD5 (WayForPay використовує MD5)
    if (typeof CryptoJS !== 'undefined' && CryptoJS.HmacMD5) {
        return CryptoJS.HmacMD5(signatureString, WAYFORPAY_CONFIG.merchantSecretKey).toString();
    } else {
        // Fallback - якщо CryptoJS не завантажено
        console.error('CryptoJS не завантажено. Будь ласка, перезавантажте сторінку.');
        throw new Error('CryptoJS library is required for payment processing');
    }
}

// Показ помилки
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'payment-error';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    const form = document.getElementById('paymentForm');
    form.insertBefore(errorDiv, form.firstChild);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Відкриття модального вікна успіху
function openSuccessModal(courseLink) {
    if (courseLink) {
        document.getElementById('courseLink').href = courseLink;
        document.getElementById('courseLinkContainer').style.display = 'block';
    }
    document.getElementById('successModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Закриття модального вікна успіху
function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Обробка повернення з WayForPay
function handlePaymentReturn() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderStatus = urlParams.get('orderStatus');
    const orderReference = urlParams.get('orderReference');
    
    if (orderStatus === 'approved' || orderStatus === 'Approved') {
        // Отримуємо дані з localStorage
        const paymentData = JSON.parse(localStorage.getItem('paymentData') || '{}');
        
        if (paymentData.courseType && paymentData.email) {
            const courseLink = COURSE_LINKS[paymentData.courseType] || paymentData.courseLink;
            
            // Відправляємо дані на Google Apps Script для відправки email
            sendEmailViaAppsScript(paymentData.email, paymentData.courseName, courseLink);
            
            // Показуємо модальне вікно успіху
            openSuccessModal(courseLink);
            
            // Очищаємо localStorage
            localStorage.removeItem('paymentData');
        }
    }
}

// Функція для перевірки успішної оплати через WayForPay кнопку
// Викликається вручну або через інтервал перевірки
function checkPaymentStatus() {
    // Перевіряємо, чи є збережені дані про оплату
    const paymentData = JSON.parse(localStorage.getItem('paymentData') || '{}');
    
    if (paymentData.email && paymentData.courseType) {
        // Якщо користувач повернувся на сайт після оплати
        // (можна додати перевірку через URL параметри або інший механізм)
        const urlParams = new URLSearchParams(window.location.search);
        const paymentSuccess = urlParams.get('payment') === 'success';
        
        if (paymentSuccess) {
            const courseLink = COURSE_LINKS[paymentData.courseType] || paymentData.courseLink;
            
            // Відправляємо email
            sendEmailViaAppsScript(paymentData.email, paymentData.courseName, courseLink);
            
            // Показуємо модальне вікно успіху
            openSuccessModal(courseLink);
            
            // Очищаємо localStorage
            localStorage.removeItem('paymentData');
        }
    }
}

// Функція sendEmailViaAppsScript вже визначена на початку файлу через IIFE
// Вона доступна глобально через window.sendEmailViaAppsScript

// Перевірка при завантаженні сторінки
window.addEventListener('DOMContentLoaded', () => {
    // Якщо це сторінка успіху, обробляємо повернення
    if (window.location.pathname.includes('success.html') || window.location.search.includes('orderStatus')) {
        handlePaymentReturn();
    }
    
    // Перевіряємо статус оплати для WayForPay кнопки
    checkPaymentStatus();
    
    // Перевіряємо статус оплати кожні 5 секунд (якщо користувач залишився на сторінці)
    // Це може бути корисним, якщо WayForPay перенаправляє назад на сайт
    setInterval(() => {
        checkPaymentStatus();
    }, 5000);
});

// Закриття модальних вікон по ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePaymentModal();
        closeSuccessModal();
    }
});

// Функція sendEmailViaAppsScript доступна глобально через window.sendEmailViaAppsScript
