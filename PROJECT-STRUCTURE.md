# 🏗️ هيكل المشروع - Project Structure

شرح تفصيلي لبنية المشروع وملفاته

---

## 📁 الهيكل الكامل

\`\`\`
live-dashboard/
│
├── 📱 dashboard-client/              # الواجهة الأمامية (React)
│   ├── public/
│   │   └── index.html               # صفحة HTML الأساسية
│   │
│   ├── src/
│   │   ├── components/              # مكونات React
│   │   │   ├── Dashboard.js         # الصفحة الرئيسية
│   │   │   ├── Products.js          # صفحة المنتجات
│   │   │   ├── Sidebar.js           # القائمة الجانبية
│   │   │   └── Header.js            # الترويسة
│   │   │
│   │   ├── api.js                   # اتصال API
│   │   ├── App.js                   # المكون الرئيسي
│   │   ├── index.js                 # نقطة الدخول
│   │   └── index.css                # الأنماط الرئيسية
│   │
│   ├── package.json                 # Dependencies للواجهة
│   ├── tailwind.config.js           # إعدادات Tailwind
│   ├── postcss.config.js            # إعدادات PostCSS
│   ├── vercel.json                  # إعدادات نشر Vercel
│   ├── .env                         # متغيرات البيئة (تنشئه أنت)
│   ├── .gitignore                   # ملفات محظورة من Git
│   └── README.md                    # وثائق الواجهة
│
├── 🔧 dashboard-server/              # الخادم (Node.js)
│   ├── models/
│   │   └── Product.js               # نموذج المنتج (MongoDB)
│   │
│   ├── routes/
│   │   ├── productRoutes.js         # مسارات المنتجات
│   │   └── statsRoutes.js           # مسارات الإحصائيات
│   │
│   ├── server.js                    # نقطة الدخول للخادم
│   ├── package.json                 # Dependencies للخادم
│   ├── .env                         # متغيرات البيئة (تنشئه أنت)
│   ├── .gitignore                   # ملفات محظورة من Git
│   └── README.md                    # وثائق الخادم
│
├── 📚 الوثائق/
│   ├── README.md                    # الوثائق الرئيسية
│   ├── START-HERE.md                # دليل المبتدئين
│   ├── QUICKSTART.md                # البدء السريع
│   ├── INSTRUCTIONS.md              # تعليمات شاملة
│   ├── DEPLOYMENT.md                # دليل النشر
│   ├── PROJECT-STRUCTURE.md         # هذا الملف
│   └── LICENSE                      # رخصة MIT
│
├── package.json                     # Scripts رئيسية
├── .gitignore                       # ملفات محظورة من Git
└── node_modules/                    # المكتبات (يُنشأ بعد npm install)
\`\`\`

---

## 📂 تفصيل الملفات المهمة

### الواجهة الأمامية (dashboard-client/)

#### 🎨 src/components/

| الملف | الوصف | الوظيفة |
|------|-------|---------|
| \`Dashboard.js\` | الصفحة الرئيسية | عرض الإحصائيات، البطاقات، النشاط الأخير |
| \`Products.js\` | صفحة المنتجات | جدول المنتجات، إضافة/حذف/تعديل |
| \`Sidebar.js\` | القائمة الجانبية | التنقل بين الصفحات |
| \`Header.js\` | الترويسة | الساعة، الإشعارات، معلومات المستخدم |

#### 📡 src/api.js

\`\`\`javascript
// اتصال API مع الخادم
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

export const getProducts = () => ...
export const createProduct = (data) => ...
export const deleteProduct = (id) => ...
\`\`\`

#### 🎨 src/index.css

- استيراد Tailwind CSS
- أنماط مخصصة
- تنسيق scrollbar

#### ⚙️ tailwind.config.js

\`\`\`javascript
// إعدادات Tailwind
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: { ... }  // ألوان مخصصة
    }
  }
}
\`\`\`

---

### الخادم (dashboard-server/)

#### 🗄️ models/Product.js

\`\`\`javascript
// نموذج المنتج في MongoDB
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number,
  category: String,
  // ...
});
\`\`\`

#### 🛣️ routes/

| الملف | المسارات | الوظيفة |
|------|---------|---------|
| \`productRoutes.js\` | \`/api/products\` | GET, POST, PUT, DELETE للمنتجات |
| \`statsRoutes.js\` | \`/api/stats\` | GET للإحصائيات |

#### ⚙️ server.js

\`\`\`javascript
// نقطة الدخول للخادم
const express = require('express');
const mongoose = require('mongoose');

// إعداد Express
const app = express();

// الاتصال بـ MongoDB
mongoose.connect(process.env.MONGO_URI);

// المسارات
app.use('/api/products', productRoutes);
app.use('/api/stats', statsRoutes);

// تشغيل الخادم
app.listen(PORT);
\`\`\`

---

## 🔐 ملفات .env (تنشئها بنفسك)

### dashboard-server/.env

\`\`\`env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dashboard
PORT=5000
NODE_ENV=development
\`\`\`

### dashboard-client/.env

\`\`\`env
REACT_APP_API_URL=http://localhost:5000
\`\`\`

**⚠️ مهم:** هذه الملفات لا تُرفع على GitHub (محظورة في .gitignore)

---

## 📦 ملفات package.json

### الرئيسي (live-dashboard/package.json)

\`\`\`json
{
  "scripts": {
    "install-all": "تثبيت كل شيء مرة واحدة",
    "dev": "تشغيل الخادم والواجهة معاً",
    "server": "تشغيل الخادم فقط",
    "client": "تشغيل الواجهة فقط"
  }
}
\`\`\`

### dashboard-client/package.json

\`\`\`json
{
  "dependencies": {
    "react": "الواجهة الأمامية",
    "axios": "اتصال API",
    "react-router-dom": "التنقل",
    "tailwindcss": "التنسيق"
  }
}
\`\`\`

### dashboard-server/package.json

\`\`\`json
{
  "dependencies": {
    "express": "خادم ويب",
    "mongoose": "MongoDB",
    "cors": "السماح بطلبات API",
    "dotenv": "متغيرات البيئة"
  }
}
\`\`\`

---

## 🔄 تدفق البيانات (Data Flow)

\`\`\`
المستخدم
   ↓
[React Components] (dashboard-client/src/components/)
   ↓
[api.js] (dashboard-client/src/api.js)
   ↓
[HTTP Request] (Axios)
   ↓
[Express Routes] (dashboard-server/routes/)
   ↓
[MongoDB Models] (dashboard-server/models/)
   ↓
[MongoDB Database] (Atlas أو محلي)
   ↓
[Response]
   ↓
[React State]
   ↓
[UI Update]
\`\`\`

---

## 🛠️ كيف تضيف ميزة جديدة؟

### مثال: إضافة صفحة "Orders" (الطلبات)

#### 1. أنشئ Model في الخادم

\`\`\`javascript
// dashboard-server/models/Order.js
const orderSchema = new mongoose.Schema({
  orderNumber: String,
  customer: String,
  total: Number,
  status: String,
});
module.exports = mongoose.model('Order', orderSchema);
\`\`\`

#### 2. أنشئ Routes

\`\`\`javascript
// dashboard-server/routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.get('/', async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

module.exports = router;
\`\`\`

#### 3. أضف Routes في server.js

\`\`\`javascript
const orderRoutes = require('./routes/orderRoutes');
app.use('/api/orders', orderRoutes);
\`\`\`

#### 4. أضف API في الواجهة

\`\`\`javascript
// dashboard-client/src/api.js
export const getOrders = () => api.get('/api/orders');
\`\`\`

#### 5. أنشئ Component

\`\`\`javascript
// dashboard-client/src/components/Orders.js
import { getOrders } from '../api';

function Orders() {
  // ...
}
\`\`\`

#### 6. أضف Route

\`\`\`javascript
// dashboard-client/src/App.js
<Route path="/orders" element={<Orders />} />
\`\`\`

#### 7. أضف رابط في Sidebar

\`\`\`javascript
// dashboard-client/src/components/Sidebar.js
{ path: '/orders', icon: '📋', label: 'الطلبات' }
\`\`\`

---

## 📊 حجم الملفات (تقريبي)

| المجلد/الملف | الحجم |
|-------------|-------|
| \`node_modules/\` | ~400 MB (لا يُرفع على Git) |
| \`dashboard-client/\` | ~2 MB (بدون node_modules) |
| \`dashboard-server/\` | ~50 KB (بدون node_modules) |
| الوثائق | ~100 KB |
| **المجموع** (بدون node_modules) | ~2.2 MB |

---

## 🔍 أين أجد ماذا؟

| أريد... | الملف/المجلد |
|---------|-------------|
| تغيير الألوان | \`dashboard-client/tailwind.config.js\` |
| تعديل القائمة الجانبية | \`dashboard-client/src/components/Sidebar.js\` |
| إضافة نموذج بيانات | \`dashboard-server/models/\` |
| تعديل API | \`dashboard-server/routes/\` |
| تغيير رابط API | \`dashboard-client/.env\` |
| إضافة صفحة جديدة | \`dashboard-client/src/components/\` |

---

## 🎯 الخلاصة

- **الواجهة الأمامية (React)**: كل ما يراه المستخدم
- **الخادم (Node.js)**: معالجة البيانات و API
- **قاعدة البيانات (MongoDB)**: تخزين البيانات
- **Tailwind CSS**: التنسيق والألوان
- **Axios**: الاتصال بين الواجهة والخادم

كل جزء له دور محدد، ويعملون معاً لإنشاء لوحة تحكم كاملة!

---

**هل تريد معرفة المزيد؟** اقرأ ملفات الوثائق الأخرى! 📚

