import type { UserData, UserSettings, Goal } from '../types/user';
import type { AppSettings } from '../types';
import { KV_KEYS } from '../types';

// Cloudflare KV 存储接口
interface CloudflareKV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  delete(key: string): Promise<void>;
}

// 模拟 Cloudflare KV 存储（开发环境使用 localStorage）
class MockCloudflareKV implements CloudflareKV {
  async get(key: string): Promise<string | null> {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error('Failed to get data from localStorage:', error);
      return null;
    }
  }

  async put(key: string, value: string): Promise<void> {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
      throw error;
    }
  }

  async delete(key: string): Promise<void> {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Failed to delete data from localStorage:', error);
      throw error;
    }
  }
}

// 获取 KV 存储实例
const getKVInstance = (): CloudflareKV => {
  // 在生产环境中，这里应该返回真实的 Cloudflare KV 实例
  // 目前使用 localStorage 作为模拟
  return new MockCloudflareKV();
};

const kv = getKVInstance();

/**
 * 保存用户数据
 * @param userData 用户数据
 */
export const saveUserData = async (userData: UserData): Promise<void> => {
  try {
    const dataString = JSON.stringify(userData);
    await kv.put(KV_KEYS.USER_DATA, dataString);
  } catch (error) {
    console.error('Failed to save user data:', error);
    throw new Error('保存用户数据失败');
  }
};

/**
 * 获取用户数据
 * @returns 用户数据或 null
 */
export const getUserData = async (): Promise<UserData | null> => {
  try {
    const dataString = await kv.get(KV_KEYS.USER_DATA);
    if (!dataString) {
      return null;
    }
    const rawData = JSON.parse(dataString);
    
    // 数据迁移：兼容旧格式
    if (rawData.startTime && !rawData.quitTime) {
      return {
        quitTime: new Date(rawData.startTime).toISOString(),
        settings: {
          pricePerPack: rawData.cigarettePrice || 20,
          cigarettesPerDay: rawData.dailyConsumption || 20,
          cigarettesPerPack: rawData.cigarettesPerPack || 20,
          timerStyle: 'classic'
        },
        goal: rawData.goalItem ? {
          name: rawData.goalItem.name,
          price: rawData.goalItem.price,
          createdAt: new Date()
        } : undefined
      };
    }
    
    // 确保现有数据包含计时器样式字段
    if (rawData.settings && !rawData.settings.timerStyle) {
      rawData.settings.timerStyle = 'classic';
    }
    
    return rawData as UserData;
  } catch (error) {
    console.error('Failed to get user data:', error);
    return null;
  }
};

/**
 * 保存应用设置
 * @param settings 应用设置
 */
export const saveAppSettings = async (settings: AppSettings): Promise<void> => {
  try {
    const settingsString = JSON.stringify(settings);
    await kv.put(KV_KEYS.APP_SETTINGS, settingsString);
  } catch (error) {
    console.error('Failed to save app settings:', error);
    throw new Error('保存应用设置失败');
  }
};

/**
 * 获取应用设置
 * @returns 应用设置或默认设置
 */
export const getAppSettings = async (): Promise<AppSettings> => {
  try {
    const settingsString = await kv.get(KV_KEYS.APP_SETTINGS);
    if (!settingsString) {
      return getDefaultAppSettings();
    }
    return JSON.parse(settingsString) as AppSettings;
  } catch (error) {
    console.error('Failed to get app settings:', error);
    return getDefaultAppSettings();
  }
};

/**
 * 获取默认应用设置
 * @returns 默认应用设置
 */
export const getDefaultAppSettings = (): AppSettings => {
  return {
    theme: 'dark',
    language: 'zh',
    animationEnabled: true,
    soundEnabled: false
  };
};

/**
 * 清除用户数据
 */
export const clearUserData = async (): Promise<void> => {
  try {
    await kv.delete(KV_KEYS.USER_DATA);
  } catch (error) {
    console.error('Failed to clear user data:', error);
    throw new Error('清除用户数据失败');
  }
};

/**
 * 清除所有数据
 */
export const clearAllData = async (): Promise<void> => {
  try {
    await kv.delete(KV_KEYS.USER_DATA);
    await kv.delete(KV_KEYS.APP_SETTINGS);
  } catch (error) {
    console.error('Failed to clear all data:', error);
    throw new Error('清除数据失败');
  }
};

/**
 * 检查是否有用户数据
 * @returns 是否存在用户数据
 */
export const hasUserData = async (): Promise<boolean> => {
  try {
    const userData = await getUserData();
    return userData !== null;
  } catch (error) {
    console.error('Failed to check user data:', error);
    return false;
  }
};

/**
 * 更新用户数据的部分字段
 * @param updates 要更新的字段
 */
export const updateUserData = async (updates: Partial<UserData>): Promise<void> => {
  try {
    const currentData = await getUserData();
    if (!currentData) {
      throw new Error('用户数据不存在');
    }
    
    const updatedData = { ...currentData, ...updates };
    await saveUserData(updatedData);
  } catch (error) {
    console.error('Failed to update user data:', error);
    throw new Error('更新用户数据失败');
  }
};

/**
 * 更新应用设置的部分字段
 * @param updates 要更新的字段
 */
export const updateAppSettings = async (updates: Partial<AppSettings>): Promise<void> => {
  try {
    const currentSettings = await getAppSettings();
    const updatedSettings = { ...currentSettings, ...updates };
    await saveAppSettings(updatedSettings);
  } catch (error) {
    console.error('Failed to update app settings:', error);
    throw new Error('更新应用设置失败');
  }
};

/**
 * 导出用户数据
 * @returns 用户数据的 JSON 字符串
 */
export const exportUserData = async (): Promise<string> => {
  try {
    const userData = await getUserData();
    const appSettings = await getAppSettings();
    
    const exportData = {
      userData,
      appSettings,
      exportDate: new Date().toISOString()
    };
    
    return JSON.stringify(exportData, null, 2);
  } catch (error) {
    console.error('Failed to export user data:', error);
    throw new Error('导出数据失败');
  }
};

/**
 * 导入用户数据
 * @param dataString 要导入的数据 JSON 字符串
 */
export const importUserData = async (dataString: string): Promise<void> => {
  try {
    const importData = JSON.parse(dataString);
    
    if (importData.userData) {
      await saveUserData(importData.userData);
    }
    
    if (importData.appSettings) {
      await saveAppSettings(importData.appSettings);
    }
  } catch (error) {
    console.error('Failed to import user data:', error);
    throw new Error('导入数据失败');
  }
};