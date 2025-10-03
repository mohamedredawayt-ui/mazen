# Dashboard Server - الواجهة الخلفية

الخادم الخلفي للوحة التحكم مبني باستخدام Node.js و Express.js و MongoDB

## 🚀 التشغيل المحلي

\`\`\`bash
npm install
npm start
\`\`\`

أو للتطوير مع التحديث التلقائي:

\`\`\`bash
npm run dev
\`\`\`

يعمل على [http://localhost:5000](http://localhost:5000)

## 🔧 الإعداد

أنشئ ملف \`.env\`:

\`\`\`env
MONGO_URI=mongodb://localhost:27017/dashboard
PORT=5000
NODE_ENV=development
\`\`\`

## 🌐 النشر على Render

1. ادفع الكود إلى GitHub
2. اذهب إلى [Render](https://render.com)
3. انقر على "New +" > "Web Service"
4. اختر المستودع
5. اختر مجلد \`dashboard-server\`
6. أضف متغيرات البيئة:
   - \`MONGO_URI\`
   - \`PORT\` = 5000
   - \`NODE_ENV\` = production

## 📡 نقاط النهاية

### Products API

- \`GET /api/products\` - Get all products
- \`GET /api/products/:id\` - Get single product
- \`POST /api/products\` - Create product
- \`PUT /api/products/:id\` - Update product
- \`DELETE /api/products/:id\` - Delete product

### Stats API

- \`GET /api/stats\` - Get dashboard statistics

## 📦 النماذج

- **Product**: اسم، سعر، مخزون، فئة، وصف، صورة

