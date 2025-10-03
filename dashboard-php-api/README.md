# 🐘 PHP API for Dashboard - جاهز للنشر على Hostinger

هذا بديل PHP كامل لـ Node.js backend!

---

## 📁 الملفات

\`\`\`
dashboard-php-api/
├── config/
│   └── database.php         # إعدادات قاعدة البيانات
├── api/
│   ├── bookings.php        # API الحجوزات
│   ├── workers.php         # API العاملات
│   ├── stats.php           # API الإحصائيات
│   └── visitors.php        # API الزوار
├── .htaccess              # URL Rewriting
├── index.php              # Entry Point
└── README.md              # هذا الملف
\`\`\`

---

## 🚀 خطوات النشر على Hostinger

### 1️⃣ تعديل إعدادات قاعدة البيانات

افتح `config/database.php` وعدّل:

\`\`\`php
define('DB_HOST', 'localhost');
define('DB_USER', 'u538967905_dyjdh');
define('DB_PASS', 'As135790AAA');
define('DB_NAME', 'u538967905_safa');
\`\`\`

### 2️⃣ رفع الملفات

**الطريقة الأولى: File Manager**
1. ادخل لوحة تحكم Hostinger
2. افتح **File Manager**
3. اذهب إلى `public_html/`
4. أنشئ مجلد `api/`
5. ارفع جميع ملفات `dashboard-php-api/` داخل `api/`

**الطريقة الثانية: FTP**
1. استخدم FileZilla أو أي FTP client
2. اتصل باستخدام بيانات FTP من Hostinger
3. ارفع الملفات إلى `public_html/api/`

**البنية النهائية:**
\`\`\`
public_html/
├── api/
│   ├── config/
│   │   └── database.php
│   ├── api/
│   │   ├── bookings.php
│   │   ├── workers.php
│   │   ├── stats.php
│   │   └── visitors.php
│   ├── .htaccess
│   └── index.php
└── (ملفات React هنا)
\`\`\`

### 3️⃣ اختبار API

افتح المتصفح:
\`\`\`
https://yourdomain.com/api/
\`\`\`

يجب أن ترى:
\`\`\`json
{
  "message": "🚀 Live Dashboard API is Running (PHP)",
  "version": "2.0.0",
  "database": "MySQL"
}
\`\`\`

### 4️⃣ تحديث Frontend

في `dashboard-client/.env`:
\`\`\`env
REACT_APP_API_URL=https://yourdomain.com/api
\`\`\`

ثم ابنِ المشروع وارفع `build/` إلى `public_html/`

---

## 🔌 API Endpoints

جميع الـ Endpoints نفسها:

### Bookings:
- `GET /api/bookings.php` - Get all bookings
- `GET /api/bookings.php?id=1` - Get single booking
- `PUT /api/bookings.php?id=1` - Update booking
- `DELETE /api/bookings.php?id=1` - Delete booking
- `GET /api/bookings.php?status=pending` - Get by status

### Workers:
- `GET /api/workers.php` - Get all workers
- `GET /api/workers.php?id=1` - Get single worker
- `POST /api/workers.php` - Create worker
- `PUT /api/workers.php?id=1` - Update worker
- `DELETE /api/workers.php?id=1` - Delete worker

### Stats:
- `GET /api/stats.php` - Get all statistics

### Visitors:
- `GET /api/visitors.php` - Get all visitors
- `GET /api/visitors.php?stats=true` - Get visitor stats

---

## ✅ المميزات

- ✅ نفس الوظائف بالضبط كـ Node.js
- ✅ CORS مفعل
- ✅ PDO (آمن من SQL Injection)
- ✅ Error Handling محسّن
- ✅ JSON Response دائماً
- ✅ يعمل مع Frontend React بدون تغيير

---

## 🐛 استكشاف الأخطاء

### المشكلة: 500 Internal Server Error

**الحل:**
1. تحقق من صلاحيات الملفات (644 للملفات، 755 للمجلدات)
2. تأكد من `.htaccess` موجود
3. تحقق من إعدادات قاعدة البيانات في `config/database.php`

### المشكلة: CORS Error

**الحل:**
تأكد من `.htaccess` يحتوي على:
\`\`\`apache
Header always set Access-Control-Allow-Origin "*"
\`\`\`

### المشكلة: API لا يستجيب

**الحل:**
1. تأكد من mod_rewrite مفعل في Hostinger
2. تحقق من مسار الملفات صحيح
3. افتح API مباشرة في المتصفح للتأكد

---

## 📊 مقارنة PHP vs Node.js

| الميزة | PHP | Node.js |
|-------|-----|---------|
| التوافق مع Hostinger | ✅ نعم | ❌ لا (معظم الخطط) |
| السرعة | ممتاز | ممتاز |
| سهولة النشر | سهل جداً | متوسط |
| التكلفة | مجاني (مع الاستضافة) | مجاني (Render) |

---

## 🎯 الخلاصة

**PHP API جاهز 100% للنشر على Hostinger!**

**الخطوات:**
1. ✅ عدّل `config/database.php`
2. ✅ ارفع الملفات إلى `public_html/api/`
3. ✅ عدّل `.env` في Frontend
4. ✅ ابنِ وارفع Frontend
5. ✅ جاهز!

---

**بالتوفيق! 🚀**

