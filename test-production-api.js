console.log('🔍 调试模式启动 - test-production-api.js');

// 设置超时监控
const startTime = Date.now();
const checkInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    console.log(`⏰ 脚本已运行 ${elapsed} 秒...`);
}, 3000);

import { productionLineService } from './src/api/productionLine.js';

console.log('测试生产管理 API - 查看数据库结构...\n');

console.log('🔄 步骤1: 开始调用 debugTables()...');
productionLineService.debugTables().then(result => {
    console.log('✅ debugTables() 调用成功');
    console.log(' 数据库表结构:');
    console.log(JSON.stringify(result.data, null, 2));
    
    console.log('🔄 步骤2: 开始调用 getTableSamples()...');
    return productionLineService.getTableSamples();
}).then(samplesResult => {
    console.log('✅ getTableSamples() 调用成功');
    console.log('\n 表数据示例:');
    console.log(JSON.stringify(samplesResult.data, null, 2));
    console.log('🎉 所有测试完成');
    
    console.log('🛑 手动退出进程...');
    clearInterval(checkInterval);
    process.exit(0);
}).catch(error => {
    console.error('❌ 测试失败:', error);
    clearInterval(checkInterval);
    process.exit(1);
});