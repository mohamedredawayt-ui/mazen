# ⚡ أوامر سريعة للنشر

نسخ/لصق مباشر!

---

## 📦 الخطوة 1: رفع على GitHub

\`\`\`bash
cd "C:\Users\user\Downloads\ياقةت"
git init
git add .
git commit -m "Initial commit - Live Dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dashboard-live.git
git push -u origin main
\`\`\`

**⚠️ غير `YOUR_USERNAME` باسم المستخدم في GitHub**

---

## 🌐 الخطوة 2: Render - Environment Variables

انسخ هذه القيم وألصقها في Render:

\`\`\`
DB_HOST=احصل_عليه_من_Hostinger
DB_USER=u538967905_dyjdh
DB_PASSWORD=As135790AAA
DB_NAME=u538967905_safa
DB_PORT=3306
PORT=5000
NODE_ENV=production
\`\`\`

**إعدادات Render:**
- Root Directory: `dashboard-server`
- Build Command: `npm install`
- Start Command: `npm start`

---

## 🚀 الخطوة 3: Vercel - Environment Variable

\`\`\`
REACT_APP_API_URL=https://dashboard-api-xxxx.onrender.com
\`\`\`

**⚠️ غير `xxxx` برابط Render الخاص بك**

**إعدادات Vercel:**
- Root Directory: `dashboard-client`
- Framework: Create React App
- Build Command: `npm run build`
- Output Directory: `build`

---

## 🔄 التحديثات المستقبلية

\`\`\`bash
cd "C:\Users\user\Downloads\ياقةت"
git add .
git commit -m "وصف التحديث"
git push origin main
\`\`\`

**Done! ✅ التحديث تلقائي على Render و Vercel**

---

## 🧪 اختبار API

\`\`\`
# Root
https://dashboard-api-xxxx.onrender.com

# Stats
https://dashboard-api-xxxx.onrender.com/api/stats

# Bookings
https://dashboard-api-xxxx.onrender.com/api/bookings/hourly

# Workers
https://dashboard-api-xxxx.onrender.com/api/workers
\`\`\`

---

## 🔍 Hostinger - Remote MySQL

1. Hostinger Panel → Databases
2. اختر قاعدة البيانات
3. Remote MySQL
4. Add IP: `0.0.0.0`
5. انسخ Remote Host (ليس localhost!)

---

## 📝 ملاحظات مهمة

✅ **Root Directory مهم جداً!**
- Render: `dashboard-server`
- Vercel: `dashboard-client`

✅ **DB_HOST ليس localhost!**
- استخدم Remote Host من Hostinger

✅ **رابط API بدون / في النهاية**
- ✅ صحيح: `https://....onrender.com`
- ❌ خطأ: `https://....onrender.com/`

---

**حظ سعيد! 🚀**

