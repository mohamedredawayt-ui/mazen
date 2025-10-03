# 🚀 Live Dashboard - لوحة التحكم الحية

لوحة تحكم حديثة مبنية بأحدث التقنيات مع تحديثات مباشرة (Real-time)

## 📋 المحتويات

- [التقنيات المستخدمة](#التقنيات-المستخدمة)
- [البدء السريع](#البدء-السريع)
- [التثبيت](#التثبيت)
- [النشر](#النشر)
- [الميزات](#الميزات)

## 🛠️ التقنيات المستخدمة

### الواجهة الأمامية (Frontend)
- **React.js 18** - مكتبة JavaScript لبناء واجهات المستخدم
- **Tailwind CSS** - إطار عمل CSS حديث
- **React Router** - للتنقل بين الصفحات
- **Axios** - للتعامل مع API

### الواجهة الخلفية (Backend)
- **Node.js** - بيئة تشغيل JavaScript
- **Express.js** - إطار عمل خادم ويب
- **MySQL** - قاعدة بيانات SQL
- **mysql2** - مكتبة MySQL لـ Node.js

### النشر (Deployment)
- **Vercel** - لنشر الواجهة الأمامية
- **Hostinger** - استضافة PHP/MySQL
- **Render** - لنشر الخادم (اختياري)

## 🚀 البدء السريع

### المتطلبات الأساسية

- Node.js (الإصدار 16 أو أحدث)
- npm أو yarn
- MongoDB (محلي أو Atlas)

## 📦 التثبيت

### 1. استنساخ المشروع

\`\`\`bash
git clone https://github.com/yourusername/live-dashboard.git
cd live-dashboard
\`\`\`

### 2. إعداد الواجهة الأمامية

\`\`\`bash
cd dashboard-client
npm install
\`\`\`

أنشئ ملف \`.env\` في مجلد \`dashboard-client\`:

\`\`\`env
REACT_APP_API_URL=http://localhost:5000
\`\`\`

### 3. إعداد الخادم

\`\`\`bash
cd dashboard-server
npm install
\`\`\`

أنشئ ملف \`.env\` في مجلد \`dashboard-server\`:

\`\`\`env
MONGO_URI=mongodb://localhost:27017/dashboard
# أو استخدم MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dashboard

PORT=5000
NODE_ENV=development
\`\`\`

### 4. تشغيل المشروع

**تشغيل الخادم:**
\`\`\`bash
cd dashboard-server
npm start
# أو للتطوير مع التحديث التلقائي:
npm run dev
\`\`\`

**تشغيل الواجهة الأمامية:**
\`\`\`bash
cd dashboard-client
npm start
\`\`\`

الآن افتح المتصفح على [http://localhost:3000](http://localhost:3000)

## 🌐 النشر على الإنترنت

### نشر الواجهة الأمامية على Vercel

1. قم بإنشاء حساب على [Vercel](https://vercel.com)
2. اربط مستودع GitHub الخاص بك
3. اختر مجلد \`dashboard-client\`
4. أضف متغيرات البيئة:
   - \`REACT_APP_API_URL\` = رابط الخادم على Render

5. انقر على "Deploy"

### نشر الخادم على Render

1. قم بإنشاء حساب على [Render](https://render.com)
2. انقر على "New +" واختر "Web Service"
3. اربط مستودع GitHub
4. اختر مجلد \`dashboard-server\`
5. أضف متغيرات البيئة:
   - \`MONGO_URI\` = رابط MongoDB Atlas
   - \`PORT\` = 5000
   - \`NODE_ENV\` = production

6. انقر على "Create Web Service"

### إعداد MongoDB Atlas

1. قم بإنشاء حساب على [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. أنشئ Cluster جديد (مجاني)
3. أنشئ مستخدم قاعدة بيانات
4. اسمح بالوصول من أي عنوان IP (0.0.0.0/0)
5. انسخ Connection String واستبدل \`<password>\` بكلمة المرور

## ✨ الميزات

### ✅ لوحة التحكم الرئيسية
- إحصائيات مباشرة محدثة تلقائياً
- بطاقات إحصائيات جميلة مع أيقونات
- النشاط الأخير
- الإحصائيات السريعة مع أشرطة التقدم

### ✅ إدارة المنتجات
- عرض جميع المنتجات في جدول منظم
- إضافة منتج جديد
- تعديل معلومات المنتج
- حذف المنتج
- تصنيف المخزون بالألوان (أخضر/أصفر/أحمر)

### ✅ واجهة مستخدم حديثة
- تصميم responsive يعمل على جميع الأجهزة
- ألوان متدرجة جميلة
- رسوم متحركة سلسة
- أيقونات Emoji معبرة

### ✅ API قوي
- RESTful API كامل
- معالجة أخطاء محسنة
- Validation للبيانات
- CORS مفعل

## 📁 هيكل المشروع

\`\`\`
live-dashboard/
│
├── dashboard-client/          # الواجهة الأمامية (React)
│   ├── public/
│   ├── src/
│   │   ├── components/       # مكونات React
│   │   │   ├── Dashboard.js
│   │   │   ├── Products.js
│   │   │   ├── Sidebar.js
│   │   │   └── Header.js
│   │   ├── api.js           # اتصال API
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
│
├── dashboard-server/          # الخادم (Node.js)
│   ├── models/               # نماذج البيانات
│   │   └── Product.js
│   ├── routes/               # مسارات API
│   │   ├── productRoutes.js
│   │   └── statsRoutes.js
│   ├── server.js            # نقطة الدخول
│   └── package.json
│
└── README.md
\`\`\`

## 🔌 نقاط نهاية API

### المنتجات

- \`GET /api/products\` - الحصول على جميع المنتجات
- \`GET /api/products/:id\` - الحصول على منتج واحد
- \`POST /api/products\` - إضافة منتج جديد
- \`PUT /api/products/:id\` - تحديث منتج
- \`DELETE /api/products/:id\` - حذف منتج

### الإحصائيات

- \`GET /api/stats\` - الحصول على إحصائيات لوحة التحكم

## 🤝 المساهمة

نرحب بجميع المساهمات! إذا كان لديك اقتراحات أو تحسينات:

1. Fork المشروع
2. أنشئ فرع للميزة الجديدة (\`git checkout -b feature/AmazingFeature\`)
3. Commit التغييرات (\`git commit -m 'Add some AmazingFeature'\`)
4. Push إلى الفرع (\`git push origin feature/AmazingFeature\`)
5. افتح Pull Request

## 📝 الترخيص

هذا المشروع مرخص تحت MIT License

## 📞 التواصل

إذا كان لديك أي استفسارات، لا تتردد في التواصل!

---

صنع بـ ❤️ باستخدام React و Node.js

