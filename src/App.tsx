import React, { useState, useEffect } from "react";
import ReminderEditor from "./components/ReminderEditor";
import SettingsPanel from "./components/SettingsPanel";
import type { AppSettings, ReminderContent } from "./types";
import { isInRestPeriod } from "./utils/time";
import {
  isPermissionGranted,
  requestPermission,
  sendNotification,
} from "@tauri-apps/plugin-notification";
import {
  saveReminderContent,
  loadReminderContent,
  saveSettings,
  loadSettings,
} from "./utils/storage";
import "./App.css";

let intervalId: any = null;
/**
 * 主应用组件
 */
const App: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>({
    reminderInterval: 30,
    restStartTime: 22,
    restStartMinute: 0,
    restEndTime: 7,
    restEndMinute: 0,
  });
  const [reminderContent, setReminderContent] = useState<ReminderContent>({
    text: "挺直背板！",
  });
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [countdown, setCountdown] = useState<number>(0);

  // 发送通知
  const triggerNotification = async (newContent: ReminderContent) => {
    try {
      // 检查是否在休息时间段内
      if (isInRestPeriod(settings)) {
        console.log("当前处于休息时间段，跳过提醒");
        return;
      }

      let permissionGranted = await isPermissionGranted();
      if (!permissionGranted) {
        const permission = await requestPermission();
        permissionGranted = permission === "granted";
      }
      if (permissionGranted) {
        // 发送系统通知
        await sendNotification({
          title: "挺背提醒",
          body: newContent.text,
        });
        console.log("通知发送成功:", newContent);
      }
    } catch (error) {
      window.alert("发送通知失败，请检查权限设置");
      console.error("发送通知失败:", error);
    }
  };

  // 处理提醒逻辑

  const endInterval = () => {
    clearInterval(intervalId);
    intervalId = null;
  };

  const startInterval = (
    newSettings: AppSettings = settings,
    newContent: ReminderContent = reminderContent,
  ) => {
    if (intervalId) {
      endInterval();
    }
    // 立即检查是否需要发送通知
    // triggerNotification();

    // 初始化倒计时（转换为秒）
    setCountdown(newSettings.reminderInterval * 60);

    // 设置定时器，每秒更新倒计时
    intervalId = setInterval(() => {
      setCountdown((prevCountdown) => {
        if (prevCountdown <= 1) {
          // 倒计时结束，发送通知
          triggerNotification(newContent);
          // 重新开始倒计时
          return newSettings.reminderInterval * 60;
        }
        // 倒计时减1
        return prevCountdown - 1;
      });
    }, 1000);
  };

  // 处理设置变化
  const handleSettingsChange = (newSettings: AppSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
    startInterval(newSettings);
  };

  // 处理提醒内容变化
  const handleContentChange = (newContent: ReminderContent) => {
    setReminderContent(newContent);
    saveReminderContent(newContent);
    startInterval(settings);
  };

  // 切换提醒状态
  const toggleReminder = () => {
    setIsRunning(!isRunning);
  };

  // 加载保存的设置和提醒内容
  useEffect(() => {
    const loadData = async () => {
      // 加载设置
      const savedSettings = await loadSettings();
      setSettings(savedSettings);

      // 加载提醒内容
      const savedContent = await loadReminderContent();
      setReminderContent(savedContent);

      // 启动定时器
      startInterval(savedSettings, savedContent);
    };

    loadData();
  }, []);

  // 立即发送提醒测试
  const testNotification = async () => {
    try {
      await triggerNotification(reminderContent);
      console.log("测试提醒发送成功");
    } catch (error) {
      console.error("测试提醒发送失败:", error);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>挺背提醒</h1>
          {isRunning && (
            <div className="countdown-display">
              下次提醒: {Math.floor(countdown / 60)}分{countdown % 60}秒
            </div>
          )}
        </div>
        <div className="header-buttons">
          <button
            className={`toggle-button ${isRunning ? "running" : "paused"}`}
            onClick={toggleReminder}
          >
            {isRunning ? "暂停提醒" : "开始提醒"}
          </button>
          <button className="test-button" onClick={testNotification}>
            测试提醒
          </button>
        </div>
      </header>

      <main className="app-main">
        <ReminderEditor
          content={reminderContent.text}
          onContentChange={handleContentChange}
        />
        <SettingsPanel
          settings={settings}
          onSettingsChange={handleSettingsChange}
        />
      </main>

      <footer className="app-footer">
        <p>© 2026 挺背提醒 - 使用 React + Tauri 构建</p>
      </footer>
    </div>
  );
};

export default App;
