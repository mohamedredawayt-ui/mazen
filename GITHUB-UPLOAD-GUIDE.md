# 📦 دليل رفع المشروع على GitHub - للمبتدئين

شرح مفصل خطوة بخطوة! 🎯

---

## 🎯 الطريقة الأولى: باستخدام Git (الأسهل)

### الخطوة 1️⃣: تثبيت Git (إذا لم يكن مثبت)

#### تحقق إذا كان Git مثبت:

افتح **PowerShell** أو **CMD** واكتب:
\`\`\`bash
git --version
\`\`\`

**إذا ظهر رقم الإصدار:** ✅ Git مثبت، انتقل للخطوة 2

**إذا ظهر خطأ:** ❌ يجب تثبيت Git

#### تثبيت Git:

1. اذهب إلى: https://git-scm.com/download/win
2. حمّل **64-bit Git for Windows Setup**
3. شغّل الملف
4. اضغط **Next** → **Next** → **Install**
5. بعد التثبيت، افتح PowerShell جديد
6. جرب `git --version` مرة أخرى

---

### الخطوة 2️⃣: إنشاء حساب GitHub

1. اذهب إلى: https://github.com
2. اضغط **Sign up**
3. املأ المعلومات:
   - Email
   - Password (قوي)
   - Username (اختر اسم مناسب)
4. أكمل التحقق
5. افتح بريدك الإلكتروني وفعّل الحساب

✅ **الآن لديك حساب GitHub!**

---

### الخطوة 3️⃣: إعداد Git على جهازك

افتح **PowerShell** أو **CMD** واكتب:

\`\`\`bash
# ضع معلوماتك
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
\`\`\`

**مثال:**
\`\`\`bash
git config --global user.name "Ahmed Ali"
git config --global user.email "ahmed@example.com"
\`\`\`

---

### الخطوة 4️⃣: إنشاء Repository على GitHub

1. ادخل GitHub: https://github.com
2. اضغط على **"+"** أعلى اليمين
3. اختر **"New repository"**
4. املأ المعلومات:

| الحقل | القيمة |
|------|--------|
| **Repository name** | `dashboard-live` |
| **Description** | `Live Dashboard with React & Node.js` |
| **Public/Private** | اختر (Public أفضل للنشر) |
| ❌ **لا تفعل** | "Add a README file" |
| ❌ **لا تفعل** | ".gitignore" |
| ❌ **لا تفعل** | "Choose a license" |

5. اضغط **"Create repository"**

✅ **Repository جاهز!**

**ستظهر صفحة فيها أوامر - احفظها مفتوحة!**

---

### الخطوة 5️⃣: رفع المشروع من جهازك

#### أ. افتح PowerShell في مجلد المشروع:

**الطريقة الأولى:**
1. افتح Windows Explorer
2. اذهب إلى: `C:\Users\user\Downloads\ياقةت`
3. في شريط العنوان، اكتب: `powershell` واضغط Enter

**الطريقة الثانية:**
1. اضغط `Windows + X`
2. اختر **Windows PowerShell**
3. اكتب:
\`\`\`bash
cd "C:\Users\user\Downloads\ياقةت"
\`\`\`

#### ب. تنفيذ الأوامر:

**انسخ والصق هذه الأوامر واحد تلو الآخر:**

\`\`\`bash
# 1. ابدأ Git في المجلد
git init
\`\`\`
يجب أن ترى: `Initialized empty Git repository`

\`\`\`bash
# 2. أضف جميع الملفات
git add .
\`\`\`
قد يأخذ بضع ثواني (عادي)

\`\`\`bash
# 3. Commit الأول
git commit -m "Initial commit - Live Dashboard"
\`\`\`
ستظهر قائمة بالملفات

\`\`\`bash
# 4. حدد الفرع الرئيسي
git branch -M main
\`\`\`

\`\`\`bash
# 5. ربط مع GitHub
git remote add origin https://github.com/YOUR_USERNAME/dashboard-live.git
\`\`\`

**⚠️ مهم:** غير `YOUR_USERNAME` باسم المستخدم في GitHub!

**مثال:**
\`\`\`bash
git remote add origin https://github.com/ahmed123/dashboard-live.git
\`\`\`

\`\`\`bash
# 6. ارفع الكود
git push -u origin main
\`\`\`

---

### الخطوة 6️⃣: تسجيل الدخول (أول مرة فقط)

عند تنفيذ `git push`، سيطلب منك:

#### خيار أ: نافذة تسجيل دخول
- قد تفتح نافذة متصفح
- سجل دخول بحساب GitHub
- اسمح بالوصول

#### خيار ب: Username & Password في Terminal

**⚠️ مهم:** GitHub لا يقبل كلمة المرور العادية!

تحتاج **Personal Access Token**:

##### كيف تحصل على Token؟

1. اذهب إلى GitHub
2. اضغط على صورتك (أعلى اليمين)
3. **Settings**
4. من القائمة اليسرى: **Developer settings** (آخر خيار)
5. **Personal access tokens** → **Tokens (classic)**
6. **Generate new token** → **Generate new token (classic)**
7. املأ:
   - **Note**: `Dashboard Upload`
   - **Expiration**: `90 days` (أو اختر)
   - ✅ فعّل: **repo** (أول خيار)
8. اضغط **Generate token**
9. **انسخ Token فوراً!** (لن تراه مرة أخرى)

**استخدامه:**
\`\`\`
Username: اسم_المستخدم_في_GitHub
Password: الصق_الـToken_هنا
\`\`\`

---

### الخطوة 7️⃣: التأكد من النجاح

#### في Terminal:
يجب أن ترى:
\`\`\`
Writing objects: 100% ...
Delta compression ...
...
To https://github.com/YOUR_USERNAME/dashboard-live.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
\`\`\`

✅ **نجح!**

#### على GitHub:
1. افتح: https://github.com/YOUR_USERNAME/dashboard-live
2. يجب أن ترى جميع ملفاتك!

---

## 🎯 الطريقة الثانية: GitHub Desktop (بدون أوامر)

### إذا لا تريد استخدام Terminal:

#### الخطوة 1: تثبيت GitHub Desktop

1. اذهب إلى: https://desktop.github.com
2. حمّل البرنامج
3. ثبّته
4. افتحه وسجل دخول بحساب GitHub

#### الخطوة 2: إضافة المشروع

1. من GitHub Desktop:
2. **File** → **Add local repository**
3. اختر مجلد: `C:\Users\user\Downloads\ياقةت`
4. اضغط **Add repository**

#### الخطوة 3: Publish على GitHub

1. اضغط **Publish repository**
2. املأ:
   - Name: `dashboard-live`
   - Description: `Live Dashboard`
   - ❌ Keep this code private (إذا تريد Public)
3. اضغط **Publish repository**

✅ **تم! المشروع على GitHub!**

---

## 🔄 التحديثات المستقبلية

### عندما تعدل الكود:

#### باستخدام Git (Terminal):

\`\`\`bash
# في مجلد المشروع
cd "C:\Users\user\Downloads\ياقةت"

# أضف التعديلات
git add .

# Commit
git commit -m "وصف التعديل"

# ارفع
git push origin main
\`\`\`

#### باستخدام GitHub Desktop:

1. افتح GitHub Desktop
2. ستظهر التغييرات تلقائياً
3. اكتب وصف في "Summary"
4. اضغط **Commit to main**
5. اضغط **Push origin**

✅ **تم التحديث!**

---

## ⚠️ مشاكل شائعة وحلولها

### المشكلة 1: `git: command not found`

**الحل:** 
- Git غير مثبت
- ثبّت Git من: https://git-scm.com
- أعد تشغيل PowerShell

### المشكلة 2: `Permission denied`

**الحل:**
- استخدم Personal Access Token بدلاً من كلمة المرور
- أو استخدم GitHub Desktop

### المشكلة 3: `fatal: remote origin already exists`

**الحل:**
\`\`\`bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/dashboard-live.git
\`\`\`

### المشكلة 4: المجلد يحتوي على اسم عربي

**لا مشكلة!** Git يدعم Unicode
- فقط استخدم علامات التنصيص في الأوامر
- مثل: `cd "C:\Users\user\Downloads\ياقةت"`

### المشكلة 5: الملفات كبيرة جداً

**الحل:**
- GitHub يسمح بملفات حتى 100MB
- إذا كان `node_modules/` كبير، لا تقلق - موجود في `.gitignore`

---

## 📝 ملاحظات مهمة

### ✅ ملفات يجب رفعها:
- ✅ `dashboard-client/` (بدون `node_modules/`)
- ✅ `dashboard-server/` (بدون `node_modules/`)
- ✅ جميع ملفات `.md`
- ✅ `package.json`

### ❌ ملفات لا تُرفع (تلقائياً):
- ❌ `node_modules/` (في `.gitignore`)
- ❌ `.env` (في `.gitignore`)
- ❌ `build/` (في `.gitignore`)

**لا تقلق:** ملف `.gitignore` موجود ويمنع رفع هذه الملفات!

---

## 🎯 Checklist النجاح

قبل المتابعة، تأكد من:

- ☐ Git مثبت (`git --version` يعمل)
- ☐ حساب GitHub جاهز
- ☐ Repository منشأ على GitHub
- ☐ الأوامر نفذت بدون أخطاء
- ☐ فتحت GitHub ورأيت الملفات
- ☐ جميع المجلدات موجودة:
  - ☐ `dashboard-client/`
  - ☐ `dashboard-server/`
  - ☐ `dashboard-php-api/`
  - ☐ ملفات `.md`

---

## 🚀 الخطوة التالية

بعد رفع الكود على GitHub:

### ✅ الآن يمكنك:
1. نشر على **Render** (Backend)
2. نشر على **Vercel** (Frontend)

### 📚 اقرأ:
- **`STEP-BY-STEP-DEPLOYMENT.md`** ← للمتابعة

---

## 💡 نصائح إضافية

### Git Commands شائعة:

\`\`\`bash
# معرفة حالة الملفات
git status

# رؤية السجل
git log

# رؤية التغييرات
git diff

# إلغاء تغييرات
git restore .

# حذف ملف من Git
git rm filename
\`\`\`

### حفظ Token:

لتجنب إدخال Token كل مرة:

\`\`\`bash
git config --global credential.helper wincred
\`\`\`

سيحفظ Token تلقائياً بعد أول استخدام!

---

## 🎉 تهانينا!

**مشروعك الآن على GitHub!** 🎊

### روابط مهمة:

- **Repository**: `https://github.com/YOUR_USERNAME/dashboard-live`
- **Git Cheat Sheet**: https://education.github.com/git-cheat-sheet-education.pdf
- **GitHub Docs**: https://docs.github.com

---

**جاهز للخطوة التالية؟** 
**افتح `STEP-BY-STEP-DEPLOYMENT.md` للمتابعة! 🚀**

