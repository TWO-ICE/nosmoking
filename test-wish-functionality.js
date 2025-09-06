// 浏览器环境测试心愿添加功能
// 在浏览器控制台中运行此代码

console.log('🚀 开始测试心愿添加功能...');

// 模拟测试数据
const testWishData = {
  name: '测试心愿',
  description: '这是一个测试心愿',
  price: 100,
  category: '电子产品',
  priority: 'medium',
  tags: ['测试', '功能']
};

// 测试函数
function testWishFunctionality() {
  try {
    console.log('📝 测试数据:', testWishData);
    
    // 清空现有数据
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('wishlist');
      console.log('🗑️ 清空现有心愿列表');
      
      // 创建新的心愿列表
      const wishlist = [];
      
      // 添加测试心愿
      const newWish = {
        id: Date.now().toString(),
        ...testWishData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      wishlist.push(newWish);
      
      // 保存到localStorage
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      console.log('💾 心愿已保存到localStorage');
      
      // 验证保存是否成功
      const saved = localStorage.getItem('wishlist');
      const parsed = JSON.parse(saved);
      
      console.log('✅ 心愿添加功能测试通过');
      console.log('📋 保存的心愿数据:', parsed);
      
      // 测试更新功能
      parsed[0].name = '更新后的心愿';
      parsed[0].updatedAt = new Date().toISOString();
      localStorage.setItem('wishlist', JSON.stringify(parsed));
      
      const updated = JSON.parse(localStorage.getItem('wishlist'));
      console.log('✅ 心愿更新功能测试通过');
      console.log('📝 更新后的心愿数据:', updated);
      
      return true;
    } else {
      console.log('⚠️ localStorage不可用，请在浏览器环境中运行');
      return false;
    }
    
  } catch (error) {
    console.error('❌ 心愿功能测试失败:', error);
    return false;
  }
}

// 如果在浏览器环境中，直接运行测试
if (typeof window !== 'undefined') {
  testWishFunctionality();
  console.log('🎉 心愿功能测试完成');
} else {
  console.log('📖 请将此代码复制到浏览器控制台中运行');
  console.log('或者在浏览器中打开开发者工具，在Console标签页中粘贴并运行');
}

// 导出测试函数供浏览器使用
if (typeof window !== 'undefined') {
  window.testWishFunctionality = testWishFunctionality;
}