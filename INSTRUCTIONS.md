# 📚 تعليمات التشغيل والاستخدام

دليل سريع لتشغيل واستخدام لوحة التحكم الحية

---

## ⚡ التشغيل السريع (للتطوير المحلي)

### الطريقة الأولى: باستخدام MongoDB محلي

#### 1. تثبيت MongoDB محلياً

- **Windows**: [تحميل MongoDB](https://www.mongodb.com/try/download/community)
- **Mac**: \`brew install mongodb-community\`
- **Linux**: \`sudo apt-get install mongodb\`

#### 2. تشغيل MongoDB

\`\`\`bash
# افتح Terminal جديد واكتب:
mongod
\`\`\`

#### 3. تشغيل الخادم

\`\`\`bash
# Terminal 1
cd dashboard-server
npm install
# أنشئ ملف .env وأضف:
# MONGO_URI=mongodb://localhost:27017/dashboard
# PORT=5000
npm start
\`\`\`

#### 4. تشغيل الواجهة الأمامية

\`\`\`bash
# Terminal 2
cd dashboard-client
npm install
# أنشئ ملف .env وأضف:
# REACT_APP_API_URL=http://localhost:5000
npm start
\`\`\`

✅ افتح المتصفح على: \`http://localhost:3000\`

---

### الطريقة الثانية: باستخدام MongoDB Atlas (بدون تثبيت MongoDB)

#### 1. أنشئ حساب MongoDB Atlas مجاني

- اتبع التعليمات في \`DEPLOYMENT.md\` - الخطوة 2

#### 2. احصل على Connection String

#### 3. تشغيل الخادم

\`\`\`bash
cd dashboard-server
npm install
# في ملف .env:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dashboard
npm start
\`\`\`

#### 4. تشغيل الواجهة الأمامية

\`\`\`bash
cd dashboard-client
npm install
npm start
\`\`\`

---

## 🎨 كيفية استخدام لوحة التحكم

### 1. الصفحة الرئيسية (Dashboard)

- **عرض الإحصائيات**: إجمالي المنتجات، الإيرادات، الطلبات، المستخدمون
- **النشاط الأخير**: آخر العمليات التي حدثت
- **الإحصائيات السريعة**: معدل التحويل، رضا العملاء، متوسط الطلب
- **تحديث تلقائي**: البيانات تتحدث كل 5 ثواني تلقائياً

### 2. صفحة المنتجات (Products)

#### إضافة منتج جديد:
1. انقر على زر "إضافة منتج جديد"
2. املأ البيانات:
   - اسم المنتج
   - السعر
   - المخزون
   - الفئة
3. انقر "إضافة"

#### عرض المنتجات:
- جدول منظم يعرض جميع المنتجات
- ألوان مختلفة للمخزون:
  - 🟢 أخضر: مخزون جيد (أكثر من 20)
  - 🟡 أصفر: مخزون متوسط (10-20)
  - 🔴 أحمر: مخزون منخفض (أقل من 10)

#### حذف منتج:
1. انقر على زر "حذف" بجانب المنتج
2. أكد عملية الحذف

---

## 🔧 التخصيص والتعديل

### تغيير الألوان

افتح \`dashboard-client/tailwind.config.js\` وعدل:

\`\`\`javascript
colors: {
  primary: {
    500: '#0ea5e9', // غير هذا اللون
  }
}
\`\`\`

### إضافة صفحة جديدة

1. أنشئ مكون جديد في \`dashboard-client/src/components/\`
2. أضف المسار في \`App.js\`:

\`\`\`javascript
<Route path="/new-page" element={<NewPage />} />
\`\`\`

3. أضف رابط في \`Sidebar.js\`

### إضافة نموذج بيانات جديد

1. أنشئ Model في \`dashboard-server/models/\`
2. أنشئ Routes في \`dashboard-server/routes/\`
3. أضف Routes في \`server.js\`

---

## 📊 API Endpoints (للمطورين)

### Products

\`\`\`javascript
// Get all products
GET /api/products

// Get single product
GET /api/products/:id

// Create product
POST /api/products
Body: { name, price, stock, category }

// Update product
PUT /api/products/:id
Body: { name, price, stock, category }

// Delete product
DELETE /api/products/:id
\`\`\`

### Stats

\`\`\`javascript
// Get dashboard stats
GET /api/stats
\`\`\`

### مثال استخدام مع JavaScript:

\`\`\`javascript
// Get products
fetch('http://localhost:5000/api/products')
  .then(res => res.json())
  .then(data => console.log(data));

// Add product
fetch('http://localhost:5000/api/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Product Name',
    price: 100,
    stock: 50,
    category: 'Electronics'
  })
})
.then(res => res.json())
.then(data => console.log(data));
\`\`\`

---

## 🐛 حل المشاكل الشائعة

### المشكلة: \`npm start\` لا يعمل

**الحل**: تأكد من تثبيت Node.js:
\`\`\`bash
node --version  # يجب أن يكون 16 أو أحدث
npm --version
\`\`\`

### المشكلة: Cannot connect to MongoDB

**الحل**: 
- تأكد من تشغيل MongoDB: \`mongod\`
- أو استخدم MongoDB Atlas
- تحقق من \`MONGO_URI\` في ملف \`.env\`

### المشكلة: Port already in use

**الحل**: 
\`\`\`bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill
\`\`\`

### المشكلة: API not found (404)

**الحل**:
- تأكد من تشغيل الخادم على port 5000
- تحقق من \`REACT_APP_API_URL\` في \`.env\`
- أعد تشغيل الواجهة الأمامية بعد تغيير \`.env\`

---

## 📦 الأوامر المفيدة

### تنظيف الـ cache:
\`\`\`bash
# حذف node_modules وإعادة التثبيت
rm -rf node_modules
npm install

# تنظيف cache
npm cache clean --force
\`\`\`

### بناء للإنتاج:
\`\`\`bash
cd dashboard-client
npm run build
# الملفات في مجلد build/
\`\`\`

### اختبار البناء محلياً:
\`\`\`bash
npm install -g serve
serve -s build
\`\`\`

---

## 🚀 النشر على الإنترنت

راجع ملف \`DEPLOYMENT.md\` للحصول على دليل كامل خطوة بخطوة

---

## 💡 نصائح مفيدة

1. **استخدم \`npm run dev\` للتطوير**: يعيد تشغيل الخادم تلقائياً عند التعديل
2. **افتح Developer Console (F12)**: لمشاهدة الأخطاء
3. **استخدم Postman**: لاختبار API بسهولة
4. **اقرأ Logs**: في Terminal لمعرفة ما يحدث

---

**بالتوفيق! 🎉**

