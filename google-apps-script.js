/**
 * Google Apps Script для відправки email з посиланням на курс
 * 
 * ІНСТРУКЦІЯ З ВСТАНОВЛЕННЯ:
 * 
 * 1. Відкрийте https://script.google.com/
 * 2. Створіть новий проект
 * 3. Скопіюйте весь цей код у редактор
 * 4. Замініть YOUR_EMAIL@gmail.com на ваш email
 * 5. Збережіть проект (Ctrl+S)
 * 6. Натисніть "Розгорнути" > "Нове розгортання"
 * 7. Виберіть тип "Веб-додаток"
 * 8. Встановіть:
 *    - Виконання від імені: Мені
 *    - Хто має доступ: Усі
 * 9. Натисніть "Розгорнути"
 * 10. Скопіюйте URL веб-додатку та вставте його в payment.js (APPS_SCRIPT_URL)
 * 
 * ДЛЯ ОБРОБКИ CALLBACK ВІД WAYFORPAY:
 * 11. Створіть окрему функцію doPost для обробки callback від WayForPay
 * 12. Додайте URL цієї функції в serviceUrl у payment.js
 */

// Email відправника (ваш email)
// ВАЖЛИВО: Замініть на ваш реальний Gmail адрес
// Цей email буде використовуватися для відправки листів
const SENDER_EMAIL = 'YOUR_EMAIL@gmail.com';

// Шаблон email
const EMAIL_TEMPLATE = {
  subject: 'Доступ до курсу - Навчальний Центр',
  body: (courseName, courseLink) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5;">
      <div style="background: linear-gradient(135deg, #FF7F50 0%, #FF8C42 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 28px;">Вітаємо!</h1>
      </div>
      
      <div style="background: #fff; padding: 40px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
          Дякуємо за оплату курсу <strong>${courseName}</strong>!
        </p>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
          Ваш доступ до курсу активовано. Перейдіть за посиланням нижче, щоб почати навчання:
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${courseLink}" 
             style="display: inline-block; padding: 15px 40px; background: linear-gradient(135deg, #FF7F50 0%, #FF8C42 100%); 
                    color: #fff; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;
                    box-shadow: 0 4px 15px rgba(255, 127, 80, 0.4);">
            Перейти до курсу
          </a>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 14px; line-height: 1.6;">
            <strong>Посилання на курс:</strong><br>
            <a href="${courseLink}" style="color: #FF7F50; word-break: break-all;">${courseLink}</a>
          </p>
        </div>
        
        <p style="color: #666; font-size: 14px; line-height: 1.6; margin-top: 30px;">
          Якщо у вас виникли питання, звертайтеся до нашої служби підтримки.
        </p>
      </div>
      
      <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
        <p>© 2025 Навчальний Центр. Всі права захищені.</p>
      </div>
    </div>
  `
};

/**
 * Головна функція для обробки POST запитів від сайту
 * Ця функція викликається автоматично при POST запиті від сайту
 */
function doPost(e) {
  try {
    // Перевірка наявності параметра e
    if (!e) {
      Logger.log('Помилка: параметр e відсутній');
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Немає даних у запиті'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Логуємо вхідний запит для відлагодження
    Logger.log('=== ПОЧАТОК ОБРОБКИ ЗАПИТУ ===');
    Logger.log('Повна структура e: ' + JSON.stringify(e));
    Logger.log('e.postData: ' + JSON.stringify(e.postData));
    Logger.log('e.parameter: ' + JSON.stringify(e.parameter));
    
    // Отримуємо дані з запиту
    let data = {};
    
    // Спочатку перевіряємо параметри (для форм та GET запитів)
    if (e.parameter && Object.keys(e.parameter).length > 0) {
      Logger.log('📥 Дані отримані через e.parameter');
      data = e.parameter;
    }
    // Потім перевіряємо postData (для POST запитів)
    else if (e.postData) {
      Logger.log('📥 Дані отримані через e.postData');
      Logger.log('Тип контенту: ' + (e.postData.type || 'не вказано'));
      Logger.log('Вміст: ' + e.postData.contents);
      
      const contentType = e.postData.type || '';
      
      if (contentType.includes('application/json')) {
        // Дані прийшли як JSON в тілі запиту
        try {
          data = JSON.parse(e.postData.contents);
          Logger.log('✅ JSON успішно розпарсено');
        } catch (parseError) {
          Logger.log('❌ Помилка парсингу JSON: ' + parseError.toString());
          // Спробуємо використати параметри як резервний варіант
          data = e.parameter || {};
        }
      } else if (contentType.includes('multipart/form-data') || contentType.includes('application/x-www-form-urlencoded')) {
        // Дані прийшли як FormData або URL-encoded
        Logger.log('📋 Формат: FormData або URL-encoded');
        data = e.parameter || {};
      } else {
        // Спробуємо розпарсити як JSON
        try {
          data = JSON.parse(e.postData.contents);
          Logger.log('✅ JSON розпарсено (автоматично)');
        } catch (parseError) {
          Logger.log('❌ Не вдалося розпарсити як JSON, використовуємо параметри');
          data = e.parameter || {};
        }
      }
    } else {
      Logger.log('❌ Помилка: немає даних у запиті');
      Logger.log('Доступні ключі в e: ' + JSON.stringify(Object.keys(e)));
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Немає даних у запиті'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    Logger.log('📋 Отримані дані: ' + JSON.stringify(data));
    
    const { email, courseName, courseLink } = data;
    
    // Валідація email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      Logger.log('Помилка: невалідний email - ' + email);
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Невалідний email адрес'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Валідація даних
    if (!courseName || !courseLink) {
      Logger.log('Помилка: відсутні обов\'язкові дані');
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Відсутні обов\'язкові дані: courseName або courseLink'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Перевірка, чи посилання не порожнє (приймаємо будь-яке посилання)
    if (courseLink.trim() === '') {
      Logger.log('Помилка: порожнє посилання');
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Посилання на курс не може бути порожнім'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    Logger.log('Відправка email на: ' + email + ', курс: ' + courseName);
    
    // Відправка email
    sendCourseEmail(email, courseName, courseLink);
    
    Logger.log('Email успішно відправлено на: ' + email);
    
    // Повертаємо успішну відповідь
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Email відправлено успішно на ' + email
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('Помилка обробки запиту: ' + error.toString());
    Logger.log('Stack trace: ' + error.stack);
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Функція для відправки email з посиланням на курс
 * @param {string} email - Email адреса отримувача
 * @param {string} courseName - Назва курсу
 * @param {string} courseLink - Посилання на курс
 */
function sendCourseEmail(email, courseName, courseLink) {
  try {
    // Валідація вхідних даних
    if (!email || !courseName || !courseLink) {
      throw new Error('Відсутні обов\'язкові параметри для відправки email');
    }
    
    const subject = EMAIL_TEMPLATE.subject;
    const htmlBody = EMAIL_TEMPLATE.body(courseName, courseLink);
    
    // Відправка email через Gmail API
    MailApp.sendEmail({
      to: email,
      subject: subject,
      htmlBody: htmlBody,
      name: 'Навчальний Центр'
    });
    
    Logger.log('✅ Email успішно відправлено на: ' + email);
    Logger.log('   Курс: ' + courseName);
    Logger.log('   Посилання: ' + courseLink);
    
    return true;
    
  } catch (error) {
    Logger.log('❌ Помилка відправки email: ' + error.toString());
    Logger.log('   Email: ' + email);
    Logger.log('   Курс: ' + courseName);
    Logger.log('   Stack trace: ' + error.stack);
    throw error;
  }
}

/**
 * Функція для обробки callback від WayForPay
 * Додайте цей URL в serviceUrl у payment.js
 */
function doPostWayForPay(e) {
  try {
    // Отримуємо дані від WayForPay
    const data = e.parameter;
    
    // Логуємо дані для відлагодження
    Logger.log('WayForPay callback: ' + JSON.stringify(data));
    
    // Перевіряємо статус оплати
    if (data.orderStatus === 'Approved') {
      // Отримуємо дані з orderReference (ми зберігали там email та courseType)
      const orderReference = data.orderReference;
      
      // Тут можна додати логіку для отримання даних з бази даних
      // або зберігати дані в Google Sheets
      
      // Відправляємо email (якщо маємо дані)
      // sendCourseEmail(email, courseName, courseLink);
    }
    
    // Повертаємо відповідь для WayForPay
    return ContentService.createTextOutput('OK').setMimeType(ContentService.MimeType.TEXT);
    
  } catch (error) {
    Logger.log('Помилка обробки WayForPay callback: ' + error.toString());
    return ContentService.createTextOutput('ERROR').setMimeType(ContentService.MimeType.TEXT);
  }
}

/**
 * Тестова функція для перевірки відправки email
 * Використовуйте цю функцію для тестування перед розгортанням
 */
function testEmail() {
  try {
    sendCourseEmail(
      'test@example.com', // Замініть на ваш тестовий email
      'Тестовий курс',
      'https://your-course-platform.com/test-course'
    );
    Logger.log('Тестовий email відправлено успішно!');
  } catch (error) {
    Logger.log('Помилка тестового email: ' + error.toString());
  }
}

/**
 * Функція для обробки GET запитів (опціонально)
 * Може бути корисною для перевірки статусу скрипта
 */
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'active',
    message: 'Google Apps Script працює',
    timestamp: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}













