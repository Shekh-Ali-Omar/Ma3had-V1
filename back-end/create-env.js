const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

// Check if .env already exists
if (fs.existsSync(envPath)) {
  console.log('✅ ملف .env موجود بالفعل');
  process.exit(0);
}

// Check if .env.example exists
if (!fs.existsSync(envExamplePath)) {
  console.error('❌ ملف .env.example غير موجود');
  process.exit(1);
}

// Read .env.example
const envExample = fs.readFileSync(envExamplePath, 'utf8');

// Replace placeholder values with actual values
const envContent = envExample
  .replace('your_super_secret_jwt_key_change_this_in_production', 'ma3had_super_secret_jwt_key_2024_change_in_production')
  .replace('mongodb://localhost:27017/ma3had', 'mongodb://localhost:27017/ma3had');

// Write .env file
fs.writeFileSync(envPath, envContent, 'utf8');

console.log('✅ تم إنشاء ملف .env بنجاح');
console.log('⚠️  يرجى مراجعة القيم في ملف .env وتعديلها حسب الحاجة');

