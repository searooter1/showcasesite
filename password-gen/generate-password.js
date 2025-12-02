const bcrypt = require('bcryptjs');

console.log('Admin (admin123): ', bcrypt.hashSync('admin123', 10));
