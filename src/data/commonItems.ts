import type { CommonItem } from '../types';

// 100个常见物品数据
export const commonItems: CommonItem[] = [
  // 食物饮料类
  { id: '1', name: '星巴克咖啡', price: 35, category: '饮料' },
  { id: '2', name: '麦当劳套餐', price: 45, category: '食物' },
  { id: '3', name: '肯德基全家桶', price: 89, category: '食物' },
  { id: '4', name: '哈根达斯冰淇淋', price: 68, category: '食物' },
  { id: '5', name: '喜茶奶茶', price: 28, category: '饮料' },
  { id: '6', name: '必胜客披萨', price: 128, category: '食物' },
  { id: '7', name: '瑞幸咖啡', price: 25, category: '饮料' },
  { id: '8', name: '德克士汉堡', price: 32, category: '食物' },
  { id: '9', name: '蜜雪冰城奶茶', price: 12, category: '饮料' },
  { id: '10', name: '海底捞火锅', price: 180, category: '食物' },
  
  // 日用品类
  { id: '11', name: '牙刷', price: 15, category: '日用品' },
  { id: '12', name: '洗发水', price: 45, category: '日用品' },
  { id: '13', name: '毛巾', price: 25, category: '日用品' },
  { id: '14', name: '香皂', price: 8, category: '日用品' },
  { id: '15', name: '卫生纸', price: 35, category: '日用品' },
  { id: '16', name: '洗衣液', price: 28, category: '日用品' },
  { id: '17', name: '牙膏', price: 18, category: '日用品' },
  { id: '18', name: '沐浴露', price: 32, category: '日用品' },
  { id: '19', name: '面膜', price: 58, category: '日用品' },
  { id: '20', name: '护手霜', price: 22, category: '日用品' },
  
  // 服装配饰类
  { id: '21', name: 'T恤', price: 89, category: '服装' },
  { id: '22', name: '牛仔裤', price: 199, category: '服装' },
  { id: '23', name: '运动鞋', price: 399, category: '服装' },
  { id: '24', name: '帽子', price: 68, category: '配饰' },
  { id: '25', name: '围巾', price: 128, category: '配饰' },
  { id: '26', name: '手套', price: 45, category: '配饰' },
  { id: '27', name: '袜子', price: 25, category: '服装' },
  { id: '28', name: '内衣', price: 89, category: '服装' },
  { id: '29', name: '皮带', price: 158, category: '配饰' },
  { id: '30', name: '手表', price: 599, category: '配饰' },
  
  // 数码产品类
  { id: '31', name: '充电宝', price: 99, category: '数码' },
  { id: '32', name: '数据线', price: 29, category: '数码' },
  { id: '33', name: '蓝牙耳机', price: 199, category: '数码' },
  { id: '34', name: '手机壳', price: 39, category: '数码' },
  { id: '35', name: '键盘', price: 299, category: '数码' },
  { id: '36', name: '鼠标', price: 129, category: '数码' },
  { id: '37', name: 'U盘', price: 59, category: '数码' },
  { id: '38', name: '移动硬盘', price: 399, category: '数码' },
  { id: '39', name: '音响', price: 299, category: '数码' },
  { id: '40', name: '摄像头', price: 199, category: '数码' },
  
  // 书籍文具类
  { id: '41', name: '笔记本', price: 15, category: '文具' },
  { id: '42', name: '钢笔', price: 89, category: '文具' },
  { id: '43', name: '马克笔', price: 35, category: '文具' },
  { id: '44', name: '书籍', price: 45, category: '书籍' },
  { id: '45', name: '文件夹', price: 12, category: '文具' },
  { id: '46', name: '订书机', price: 25, category: '文具' },
  { id: '47', name: '胶带', price: 8, category: '文具' },
  { id: '48', name: '剪刀', price: 18, category: '文具' },
  { id: '49', name: '尺子', price: 5, category: '文具' },
  { id: '50', name: '橡皮', price: 3, category: '文具' },
  
  // 运动健身类
  { id: '51', name: '瑜伽垫', price: 89, category: '运动' },
  { id: '52', name: '哑铃', price: 199, category: '运动' },
  { id: '53', name: '跳绳', price: 35, category: '运动' },
  { id: '54', name: '运动水杯', price: 45, category: '运动' },
  { id: '55', name: '护腕', price: 28, category: '运动' },
  { id: '56', name: '运动毛巾', price: 32, category: '运动' },
  { id: '57', name: '健身手套', price: 58, category: '运动' },
  { id: '58', name: '弹力带', price: 39, category: '运动' },
  { id: '59', name: '泡沫轴', price: 128, category: '运动' },
  { id: '60', name: '计步器', price: 99, category: '运动' },
  
  // 家居用品类
  { id: '61', name: '台灯', price: 129, category: '家居' },
  { id: '62', name: '花瓶', price: 89, category: '家居' },
  { id: '63', name: '相框', price: 35, category: '家居' },
  { id: '64', name: '抱枕', price: 68, category: '家居' },
  { id: '65', name: '地毯', price: 199, category: '家居' },
  { id: '66', name: '窗帘', price: 158, category: '家居' },
  { id: '67', name: '收纳盒', price: 45, category: '家居' },
  { id: '68', name: '垃圾桶', price: 39, category: '家居' },
  { id: '69', name: '衣架', price: 25, category: '家居' },
  { id: '70', name: '闹钟', price: 59, category: '家居' },
  
  // 美妆护肤类
  { id: '71', name: '口红', price: 199, category: '美妆' },
  { id: '72', name: '粉底液', price: 299, category: '美妆' },
  { id: '73', name: '眼影盘', price: 159, category: '美妆' },
  { id: '74', name: '睫毛膏', price: 89, category: '美妆' },
  { id: '75', name: '面霜', price: 258, category: '护肤' },
  { id: '76', name: '精华液', price: 399, category: '护肤' },
  { id: '77', name: '防晒霜', price: 128, category: '护肤' },
  { id: '78', name: '卸妆水', price: 89, category: '护肤' },
  { id: '79', name: '爽肤水', price: 158, category: '护肤' },
  { id: '80', name: '唇膏', price: 45, category: '美妆' },
  
  // 零食小食类
  { id: '81', name: '薯片', price: 12, category: '零食' },
  { id: '82', name: '巧克力', price: 25, category: '零食' },
  { id: '83', name: '饼干', price: 18, category: '零食' },
  { id: '84', name: '坚果', price: 35, category: '零食' },
  { id: '85', name: '果干', price: 28, category: '零食' },
  { id: '86', name: '糖果', price: 15, category: '零食' },
  { id: '87', name: '口香糖', price: 8, category: '零食' },
  { id: '88', name: '爆米花', price: 22, category: '零食' },
  { id: '89', name: '牛肉干', price: 45, category: '零食' },
  { id: '90', name: '酸奶', price: 12, category: '零食' },
  
  // 高价值物品类
  { id: '91', name: 'AirPods', price: 1299, category: '数码' },
  { id: '92', name: 'iPad', price: 2999, category: '数码' },
  { id: '93', name: 'MacBook', price: 8999, category: '数码' },
  { id: '94', name: 'iPhone', price: 5999, category: '数码' },
  { id: '95', name: 'RTX 4090显卡', price: 12999, category: '数码' },
  { id: '96', name: 'RTX 5090显卡', price: 15999, category: '数码' },
  { id: '97', name: '游戏主机', price: 3999, category: '数码' },
  { id: '98', name: '高端显示器', price: 4999, category: '数码' },
  { id: '99', name: '机械键盘', price: 899, category: '数码' },
  { id: '100', name: '专业相机', price: 8999, category: '数码' }
];

// 根据分类获取物品
export const getItemsByCategory = (category: string): CommonItem[] => {
  return commonItems.filter(item => item.category === category);
};

// 获取随机物品
export const getRandomItems = (count: number = 4): CommonItem[] => {
  const shuffled = [...commonItems].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// 根据价格范围获取物品
export const getItemsByPriceRange = (minPrice: number, maxPrice: number): CommonItem[] => {
  return commonItems.filter(item => item.price >= minPrice && item.price <= maxPrice);
};

// 获取所有分类
export const getAllCategories = (): string[] => {
  return [...new Set(commonItems.map(item => item.category))];
};

// 获取分类图标
export const getCategoryIcon = (category: string): string => {
  const iconMap: Record<string, string> = {
    '食物': '🍔',
    '饮料': '☕',
    '日用品': '🧴',
    '服装': '👕',
    '配饰': '👒',
    '数码': '📱',
    '文具': '✏️',
    '书籍': '📚',
    '运动': '🏃',
    '家居': '🏠',
    '美妆': '💄',
    '护肤': '🧴',
    '零食': '🍿'
  };
  return iconMap[category] || '📦';
};