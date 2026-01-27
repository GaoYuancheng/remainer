import type { AppSettings, ReminderContent } from "../types";

// 存储键名
const SETTINGS_KEY = "reminder_settings";
const CONTENT_KEY = "reminder_content";

/**
 * 保存设置到本地存储
 * @param settings 应用设置
 */
export const saveSettings = async (settings: AppSettings): Promise<void> => {
  try {
    // 使用localStorage存储设置
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error("保存设置失败:", error);
  }
};

/**
 * 从本地存储加载设置
 * @returns 应用设置
 */
export const loadSettings = async (): Promise<AppSettings> => {
  try {
    // 从localStorage加载设置
    const storedSettings = localStorage.getItem(SETTINGS_KEY);
    if (storedSettings) {
      return JSON.parse(storedSettings);
    }
  } catch (error) {
    console.error("加载设置失败:", error);
  }
  // 返回默认设置
  return {
    reminderInterval: 30,
    restStartTime: 22,
    restStartMinute: 0,
    restEndTime: 7,
    restEndMinute: 0,
  };
};

/**
 * 保存提醒内容到本地存储
 * @param content 提醒内容
 */
export const saveReminderContent = async (
  content: ReminderContent,
): Promise<void> => {
  try {
    // 使用localStorage存储提醒内容
    localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
  } catch (error) {
    console.error("保存提醒内容失败:", error);
  }
};

/**
 * 从本地存储加载提醒内容
 * @returns 提醒内容
 */
export const loadReminderContent = async (): Promise<ReminderContent> => {
  try {
    // 从localStorage加载提醒内容
    const storedContent = localStorage.getItem(CONTENT_KEY);
    if (storedContent) {
      return JSON.parse(storedContent);
    }
  } catch (error) {
    console.error("加载提醒内容失败:", error);
  }
  // 返回默认提醒内容
  return {
    text: "该休息了！",
  };
};
