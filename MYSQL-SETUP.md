# 🗄️ دليل إعداد لوحة التحكم مع MySQL

تم تحويل المشروع ليعمل مع قاعدة البيانات الموجودة لديك!

---

## 📋 ما الذي تغير؟

✅ **تم استبدال MongoDB بـ MySQL**
- استخدام مكتبة `mysql2` بدلاً من `mongoose`
- الاتصال بقاعدة البيانات الموجودة لديك
- API جديد يتعامل مع جداول MySQL

✅ **صفحات جديدة في لوحة التحكم:**
- 📊 **لوحة التحكم الرئيسية**: إحصائيات شاملة
- 📅 **الحجوزات**: عرض وإدارة حجوزات بالساعة
- 👷 **العاملات**: إدارة العاملات والمنزلية
- 👥 **الزوار**: تحليل زوار الموقع

---

## 🚀 خطوات التشغيل

### 1️⃣ إعداد الخادم (Backend)

#### أ. تثبيت المكتبات:

\`\`\`bash
cd dashboard-server
npm install
\`\`\`

#### ب. إعداد ملف .env:

أنشئ ملف `.env` في مجلد `dashboard-server`:

\`\`\`env
# إعدادات قاعدة البيانات المحلية (للتطوير)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=u538967905_asfsr
DB_PORT=3306

# إعدادات Hostinger (للنشر)
# DB_HOST=localhost
# DB_USER=u538967905_dyjdh
# DB_PASSWORD=As135790AAA
# DB_NAME=u538967905_safa
# DB_PORT=3306

PORT=5000
NODE_ENV=development
\`\`\`

#### ج. تشغيل الخادم:

\`\`\`bash
npm start
\`\`\`

✅ يجب أن ترى: **"✅ MySQL Connected Successfully"**

---

### 2️⃣ إعداد الواجهة الأمامية (Frontend)

#### أ. تثبيت المكتبات:

\`\`\`bash
cd dashboard-client
npm install
\`\`\`

#### ب. إعداد ملف .env:

أنشئ ملف `.env` في مجلد `dashboard-client`:

\`\`\`env
REACT_APP_API_URL=http://localhost:5000
\`\`\`

#### ج. تشغيل الواجهة:

\`\`\`bash
npm start
\`\`\`

✅ سيفتح المتصفح على: **http://localhost:3000**

---

## 📊 الجداول المستخدمة

### 1. `hourly_bookings` - الحجوزات بالساعة
- معلومات الحجز الكاملة
- حالة الحجز (معلق/معتمد/مرفوض)
- معلومات الدفع
- تاريخ ووقت الحجز

### 2. `workers` - العاملات
- معلومات العاملة
- الجنسية والخبرة
- الراتب والتقييم
- المهارات واللغات

### 3. `visitors` - الزوار
- IP Address
- الدولة والمدينة
- المتصفح والجهاز
- الصفحات المزارة

### 4. `monthly_contracts` - العقود الشهرية
- معلومات العقد
- تاريخ البدء والمدة
- المبلغ الإجمالي

---

## 🔌 API Endpoints

### الحجوزات (Bookings):

\`\`\`
GET    /api/bookings/hourly          - جميع الحجوزات
GET    /api/bookings/hourly/:id      - حجز واحد
PUT    /api/bookings/hourly/:id/status - تحديث حالة الحجز
DELETE /api/bookings/hourly/:id      - حذف حجز
GET    /api/bookings/status/:status  - حجوزات حسب الحالة
GET    /api/bookings/monthly         - العقود الشهرية
\`\`\`

### العاملات (Workers):

\`\`\`
GET    /api/workers         - جميع العاملات
GET    /api/workers/:id     - عاملة واحدة
POST   /api/workers         - إضافة عاملة
PUT    /api/workers/:id     - تعديل عاملة
DELETE /api/workers/:id     - حذف عاملة
\`\`\`

### الإحصائيات (Stats):

\`\`\`
GET    /api/stats           - إحصائيات شاملة
GET    /api/stats/range     - إحصائيات بفترة زمنية
\`\`\`

### الزوار (Visitors):

\`\`\`
GET    /api/visitors        - جميع الزوار
GET    /api/visitors/stats  - إحصائيات الزوار
\`\`\`

---

## 🔧 اختبار API مباشرة

### باستخدام المتصفح:

افتح: `http://localhost:5000`

يجب أن ترى:

\`\`\`json
{
  "message": "🚀 Live Dashboard API is Running",
  "version": "2.0.0",
  "database": "MySQL",
  "endpoints": {
    "bookings": "/api/bookings",
    "workers": "/api/workers",
    "stats": "/api/stats",
    "visitors": "/api/visitors"
  }
}
\`\`\`

### باستخدام Postman أو cURL:

\`\`\`bash
# جميع الحجوزات
curl http://localhost:5000/api/bookings/hourly

# الإحصائيات
curl http://localhost:5000/api/stats

# العاملات
curl http://localhost:5000/api/workers
\`\`\`

---

## 🌐 النشر على Hostinger

### 1. رفع ملفات الخادم:

- ارفع جميع ملفات `dashboard-server/` إلى السيرفر
- عدل ملف `.env` واستخدم معلومات قاعدة البيانات الصحيحة:

\`\`\`env
DB_HOST=localhost
DB_USER=u538967905_dyjdh
DB_PASSWORD=As135790AAA
DB_NAME=u538967905_safa
DB_PORT=3306
PORT=5000
NODE_ENV=production
\`\`\`

### 2. تثبيت المكتبات على السيرفر:

\`\`\`bash
cd dashboard-server
npm install --production
\`\`\`

### 3. تشغيل الخادم:

\`\`\`bash
node server.js
# أو استخدم PM2 للتشغيل المستمر:
pm2 start server.js --name "dashboard-api"
\`\`\`

### 4. نشر الواجهة الأمامية:

- ابني المشروع:
  \`\`\`bash
  cd dashboard-client
  npm run build
  \`\`\`

- ارفع محتويات مجلد `build/` إلى السيرفر
- أو انشرها على Vercel (مجاناً)

---

## ⚠️ استكشاف الأخطاء

### المشكلة: Cannot connect to MySQL

**الحل:**
1. تأكد من أن MySQL يعمل
2. تحقق من معلومات الاتصال في `.env`
3. تأكد من أن المستخدم لديه صلاحيات على قاعدة البيانات

\`\`\`bash
# اختبار الاتصال
mysql -u root -p
USE u538967905_asfsr;
SHOW TABLES;
\`\`\`

### المشكلة: Access denied for user

**الحل:**
- تحقق من اسم المستخدم وكلمة المرور
- امنح الصلاحيات:

\`\`\`sql
GRANT ALL PRIVILEGES ON u538967905_asfsr.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
\`\`\`

### المشكلة: API لا يستجيب

**الحل:**
1. تأكد من أن الخادم يعمل (port 5000)
2. تحقق من `REACT_APP_API_URL` في `.env` للواجهة
3. تأكد من أن CORS مفعل في الخادم

---

## 📊 ميزات لوحة التحكم

### 📅 صفحة الحجوزات:
- عرض جميع الحجوزات في جدول منظم
- فلترة حسب الحالة (معلق/معتمد/مرفوض)
- عرض التفاصيل الكاملة
- اعتماد أو رفض الحجوزات
- حذف الحجوزات
- معلومات الدفع والOTP

### 👷 صفحة العاملات:
- عرض العاملات في بطاقات جميلة
- إضافة عاملة جديدة
- تعديل بيانات العاملة
- حذف عاملة
- معلومات الخبرة والمهارات

### 👥 صفحة الزوار:
- إحصائيات شاملة للزوار
- تحليل حسب الدولة
- تحليل حسب المتصفح
- تحليل حسب نوع الجهاز
- أكثر الصفحات زيارة

### 📊 لوحة التحكم الرئيسية:
- إجمالي الحجوزات
- الإيرادات الكلية
- الحجوزات المعلقة
- العاملات النشطات
- آخر الحجوزات
- أكثر المناطق حجزاً
- الحجوزات حسب الجنسية

---

## 🎨 التخصيص

### تغيير الألوان:

عدل `dashboard-client/tailwind.config.js`:

\`\`\`javascript
colors: {
  primary: {
    500: '#0ea5e9', // اللون الأساسي
  }
}
\`\`\`

### إضافة صفحة جديدة:

1. أنشئ مكون في `dashboard-client/src/components/`
2. أضف المسار في `App.js`
3. أضف رابط في `Sidebar.js`

---

## 📞 الدعم

إذا واجهت أي مشاكل:

1. تحقق من Logs في Terminal
2. تحقق من Console في المتصفح (F12)
3. تأكد من أن قاعدة البيانات متصلة
4. تحقق من ملفات `.env`

---

## 🎁 الخلاصة

الآن لديك لوحة تحكم كاملة تعمل مع قاعدة البيانات MySQL الموجودة!

**التقنيات:**
- ✅ React 18 + Tailwind CSS
- ✅ Node.js + Express
- ✅ MySQL + mysql2
- ✅ RESTful API
- ✅ جاهز للنشر على Hostinger

**بالتوفيق! 🚀**

