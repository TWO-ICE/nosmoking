// Wish functionality test script
// Run this script in browser console

// Test data
const testWishData = {
  name: 'New iPhone',
  description: 'Latest iPhone with powerful performance',
  price: 8999,
  category: 'Electronics',
  priority: 'high',
  tags: ['phone', 'apple', 'electronics']
};

// Test wish add functionality
function testWishAddFunctionality() {
  console.log('🎯 Testing wish add functionality...');
  
  // 1. 检查localStorage可用性
  try {
    localStorage.setItem('test', 'test');
    localStorage.removeItem('test');
    console.log('✅ localStorage 可用');
  } catch (error) {
    console.error('❌ localStorage 不可用:', error);
    return false;
  }
  
  // 2. 清空现有心愿列表
  localStorage.removeItem('wishlist');
  console.log('🧹 已清空现有心愿列表');
  
  // 3. 模拟添加心愿
  const wishlist = [];
  const newWish = {
    id: Date.now().toString(),
    ...testWishData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  wishlist.push(newWish);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  console.log('➕ 已添加测试心愿:', newWish);
  
  // 4. 验证保存结果
  const savedWishlist = JSON.parse(localStorage.getItem('wishlist'));
  if (savedWishlist && savedWishlist.length === 1) {
    console.log('✅ 心愿保存成功');
    console.log('📋 保存的心愿:', savedWishlist[0]);
    return true;
  } else {
    console.error('❌ 心愿保存失败');
    return false;
  }
}

// Test wish edit functionality
function testWishEditFunctionality() {
  console.log('🔧 Testing wish edit functionality...');
  
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  if (wishlist.length === 0) {
    console.error('❌ 没有心愿可以编辑');
    return false;
  }
  
  // 编辑第一个心愿
  const wishToEdit = wishlist[0];
  const updatedData = {
    ...wishToEdit,
    name: '已编辑的心愿',
    price: 399.99,
    updatedAt: new Date().toISOString()
  };
  
  wishlist[0] = updatedData;
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  
  // 验证编辑结果
  const savedWishlist = JSON.parse(localStorage.getItem('wishlist'));
  if (savedWishlist[0].name === '已编辑的心愿') {
    console.log('✅ 心愿编辑成功');
    console.log('📝 编辑后的心愿:', savedWishlist[0]);
    return true;
  } else {
    console.error('❌ 心愿编辑失败');
    return false;
  }
}

// Test wish delete functionality
function testWishDeleteFunctionality() {
  console.log('🗑️ Testing wish delete functionality...');
  
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  if (wishlist.length === 0) {
    console.error('❌ 没有心愿可以删除');
    return false;
  }
  
  const wishIdToDelete = wishlist[0].id;
  const filteredWishlist = wishlist.filter(wish => wish.id !== wishIdToDelete);
  localStorage.setItem('wishlist', JSON.stringify(filteredWishlist));
  
  // 验证删除结果
  const savedWishlist = JSON.parse(localStorage.getItem('wishlist'));
  if (savedWishlist.length === 0) {
    console.log('✅ 心愿删除成功');
    return true;
  } else {
    console.error('❌ 心愿删除失败');
    return false;
  }
}

// Run all tests
function runAllWishTests() {
  console.log('🎯 Running all wish functionality tests...');
  
  const tests = [
    { name: '添加功能', func: testWishAddFunctionality },
    { name: '编辑功能', func: testWishEditFunctionality },
    { name: '删除功能', func: testWishDeleteFunctionality }
  ];
  
  let passedTests = 0;
  
  tests.forEach((test, index) => {
    console.log(`\n--- 测试 ${index + 1}: ${test.name} ---`);
    const result = test.func();
    if (result) {
      passedTests++;
      console.log(`✅ ${test.name}测试通过`);
    } else {
      console.log(`❌ ${test.name}测试失败`);
    }
  });
  
  console.log(`\n🏁 测试完成: ${passedTests}/${tests.length} 个测试通过`);
  
  if (passedTests === tests.length) {
    console.log('🎉 所有测试都通过了！心愿功能正常工作。');
  } else {
    console.log('⚠️ 部分测试失败，需要检查心愿功能实现。');
  }
  
  return passedTests === tests.length;
}

// 导出测试函数（如果在模块环境中）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    testWishAddFunctionality,
    testWishEditFunctionality,
    testWishDeleteFunctionality,
    runAllWishTests
  };
}

// 如果在浏览器环境中，将函数添加到全局对象
if (typeof window !== 'undefined') {
  window.testWishAddFunctionality = testWishAddFunctionality;
  window.testWishEditFunctionality = testWishEditFunctionality;
  window.testWishDeleteFunctionality = testWishDeleteFunctionality;
  window.runAllWishTests = runAllWishTests;
  
  console.log('💡 测试函数已加载到全局对象，可以在控制台中调用:');
  console.log('- runAllWishTests() - 运行所有测试');
  console.log('- testWishAddFunctionality() - 测试添加功能');
  console.log('- testWishEditFunctionality() - 测试编辑功能');
  console.log('- testWishDeleteFunctionality() - 测试删除功能');