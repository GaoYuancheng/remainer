// 应用设置类型
export interface AppSettings {
  // 提醒间隔（分钟）
  reminderInterval: number;
  // 休息开始时间（小时，0-23）
  restStartTime: number;
  // 休息开始时间（分钟，0-59）
  restStartMinute: number;
  // 休息结束时间（小时，0-23）
  restEndTime: number;
  // 休息结束时间（分钟，0-59）
  restEndMinute: number;
}

// 提醒内容类型
export interface ReminderContent {
  // 提醒文本
  text: string;
}

// 应用状态类型
export interface AppState {
  // 应用设置
  settings: AppSettings;
  // 提醒内容
  reminderContent: ReminderContent;
  // 是否正在运行
  isRunning: boolean;
}
