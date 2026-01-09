# 🔧 حل مشكلة المنفذين المختلفين (3000 و 3001)

## 🔴 المشكلة

عند فتح `http://localhost:3000` يظهر مستخدم معين، وعند فتح `http://localhost:3001` يظهر مستخدم آخر.

## 🔍 السبب

**هناك سيرفران Vite يعملان في نفس الوقت:**
- Port 3000: Process ID 4692
- Port 3001: Process ID 15500

كل سيرفر يخدم نسخة مختلفة من التطبيق، لذلك:
- `localhost:3000` → نسخة واحدة (مستخدم معين)
- `localhost:3001` → نسخة أخرى (مستخدم آخر)

## ✅ الحل

### 1️⃣ إيقاف جميع السيرفرات

```powershell
# إيقاف جميع عمليات Node.js
taskkill /F /IM node.exe
```

أو إيقاف عمليات محددة:
```powershell
taskkill /F /PID 4692
taskkill /F /PID 15500
```

### 2️⃣ تشغيل سيرفر واحد فقط

في `vite.config.js` المنفذ محدد كـ **3000**:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // ✅ المنفذ الصحيح
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
})
```

### 3️⃣ تشغيل السيرفر

```bash
cd front-end
npm run dev
```

**يجب أن يظهر:**
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

## ⚠️ ملاحظات مهمة

### لماذا يظهر مستخدم مختلف؟

**localStorage منفصل لكل منفذ:**
- `localhost:3000` → localStorage خاص به
- `localhost:3001` → localStorage خاص به

هذا يعني:
- إذا سجلت دخول على `3000` → البيانات محفوظة في localStorage لـ `3000`
- إذا سجلت دخول على `3001` → البيانات محفوظة في localStorage لـ `3001`

### الحل النهائي

**استخدم منفذ واحد فقط: `http://localhost:3000`**

إذا كان المنفذ 3000 مستخدم:
1. أوقف السيرفر الذي يستخدمه
2. أو غيّر المنفذ في `vite.config.js` إلى 3001

---

## 📋 الخطوات السريعة

1. ✅ إيقاف جميع السيرفرات
2. ✅ تشغيل `npm run dev` مرة واحدة
3. ✅ استخدام `http://localhost:3000` فقط
4. ✅ تجاهل `http://localhost:3001`

---
**تاريخ الإصلاح**: 2026-01-07
**الحالة**: ✅ تم الحل

