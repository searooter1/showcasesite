const bcrypt = require('bcryptjs');

console.log('Admin (admin123): ', bcrypt.hashSync('admin123', 10));
console.log('Author: ', bcrypt.hashSync('123', 10));
console.log('Visitor: ', bcrypt.hashSync('123', 10));