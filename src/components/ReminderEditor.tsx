import React from "react";
import type { ReminderContent } from "../types";

interface ReminderEditorProps {
  content: string;
  onContentChange: (content: ReminderContent) => void;
}

/**
 * 提醒内容编辑器组件
 */
const ReminderEditor: React.FC<ReminderEditorProps> = ({
  content,
  onContentChange,
}) => {
  // 处理内容变化
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    const newContent: ReminderContent = { text: newText };
    onContentChange(newContent);
  };

  return (
    <div className="reminder-editor">
      <h2>提醒内容</h2>
      <textarea
        value={content}
        onChange={handleContentChange}
        placeholder="请输入提醒内容..."
        rows={5}
        className="reminder-textarea"
      />
    </div>
  );
};

export default ReminderEditor;
