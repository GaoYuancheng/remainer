import type { AppSettings } from '../types';

/**
 * 检查当前时间是否在休息时间段内
 * @param settings 应用设置
 * @returns 是否在休息时间段内
 */
export const isInRestPeriod = (settings: AppSettings): boolean => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  
  // 计算当前时间的总分钟数
  const currentTotalMinutes = currentHour * 60 + currentMinute;
  
  // 计算休息开始时间的总分钟数
  const restStartTotalMinutes = settings.restStartTime * 60 + settings.restStartMinute;
  
  // 计算休息结束时间的总分钟数
  const restEndTotalMinutes = settings.restEndTime * 60 + settings.restEndMinute;
  
  // 处理跨天的情况
  if (restStartTotalMinutes < restEndTotalMinutes) {
    // 休息时间在同一天内
    return currentTotalMinutes >= restStartTotalMinutes && currentTotalMinutes < restEndTotalMinutes;
  } else {
    // 休息时间跨天
    return currentTotalMinutes >= restStartTotalMinutes || currentTotalMinutes < restEndTotalMinutes;
  }
};

/**
 * 格式化时间为HH:MM格式
 * @param hours 小时
 * @param minutes 分钟
 * @returns 格式化后的时间字符串
 */
export const formatTime = (hours: number, minutes: number): string => {
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};
