import React from "react";
import type { AppSettings } from "../types";

interface SettingsPanelProps {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
}

/**
 * 设置面板组件
 */
const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onSettingsChange,
}) => {
  // 处理提醒间隔变化
  const handleIntervalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newInterval = parseInt(e.target.value, 10);
    if (!newInterval) return;
    const newSettings = { ...settings, reminderInterval: newInterval };
    onSettingsChange(newSettings);
  };

  // 处理休息开始时间变化
  const handleRestStartChange = (field: "hours" | "minutes", value: number) => {
    const newSettings = {
      ...settings,
      [field === "hours" ? "restStartTime" : "restStartMinute"]: value,
    };
    onSettingsChange(newSettings);
  };

  // 处理休息结束时间变化
  const handleRestEndChange = (field: "hours" | "minutes", value: number) => {
    const newSettings = {
      ...settings,
      [field === "hours" ? "restEndTime" : "restEndMinute"]: value,
    };
    onSettingsChange(newSettings);
  };

  return (
    <div className="settings-panel">
      <h2>设置</h2>

      <div className="setting-item">
        <label>提醒间隔：</label>
        <div className="input-group">
          <input
            type="number"
            min="1"
            max="120"
            step="1"
            value={settings.reminderInterval}
            onChange={handleIntervalChange}
            className="interval-input"
          />
          <span className="input-suffix">分钟</span>
        </div>
      </div>

      <div className="setting-item">
        <label>休息开始时间：</label>
        <div className="time-input">
          <select
            value={settings.restStartTime}
            onChange={(e) =>
              handleRestStartChange("hours", parseInt(e.target.value, 10))
            }
          >
            {Array.from({ length: 24 }, (_, i) => i).map((hour) => (
              <option key={hour} value={hour}>
                {hour.toString().padStart(2, "0")}
              </option>
            ))}
          </select>
          <span>:</span>
          <select
            value={settings.restStartMinute}
            onChange={(e) =>
              handleRestStartChange("minutes", parseInt(e.target.value, 10))
            }
          >
            {Array.from({ length: 60 }, (_, i) => i)
              .filter((min) => min % 5 === 0)
              .map((minute) => (
                <option key={minute} value={minute}>
                  {minute.toString().padStart(2, "0")}
                </option>
              ))}
          </select>
        </div>
      </div>

      <div className="setting-item">
        <label>休息结束时间：</label>
        <div className="time-input">
          <select
            value={settings.restEndTime}
            onChange={(e) =>
              handleRestEndChange("hours", parseInt(e.target.value, 10))
            }
          >
            {Array.from({ length: 24 }, (_, i) => i).map((hour) => (
              <option key={hour} value={hour}>
                {hour.toString().padStart(2, "0")}
              </option>
            ))}
          </select>
          <span>:</span>
          <select
            value={settings.restEndMinute}
            onChange={(e) =>
              handleRestEndChange("minutes", parseInt(e.target.value, 10))
            }
          >
            {Array.from({ length: 60 }, (_, i) => i)
              .filter((min) => min % 5 === 0)
              .map((minute) => (
                <option key={minute} value={minute}>
                  {minute.toString().padStart(2, "0")}
                </option>
              ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
