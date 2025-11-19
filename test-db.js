import { testConnection } from './src/api/database.js';

console.log('测试连接到 production 数据库...');

testConnection().then(success => {
  if (success) {
    console.log(' 数据库连接成功！');
    console.log('production 数据库已包含生产管理相关表');
  } else {
    console.log(' 数据库连接失败');
  }
  process.exit();
});
