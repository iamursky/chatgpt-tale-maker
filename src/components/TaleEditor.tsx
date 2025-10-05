"use client";

import type { FC } from "react";

type TTaleEditorProps = {
  value: string;
  readOnly: boolean;
  onChange: (value: string) => void;
};

export const TaleEditor: FC<TTaleEditorProps> = ({
  value,
  readOnly,
  onChange,
}) => {
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value.replace(/\n/g, " "));
  };

  return (
    <textarea
      rows={10}
      maxLength={1000}
      placeholder="Enter the beginning of the tale and click Get AI Suggestions..."
      value={value}
      readOnly={readOnly}
      onChange={handleTextareaChange}
      className="textarea textarea-lg w-full h-full"
    />
  );
};
