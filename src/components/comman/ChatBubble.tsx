import React from "react";
import { CardLazyImageUsed } from ".";

interface ChatBubbleProps {
  message: string;
  isSender: boolean;
  avatar?: string;
  time: string;
  position: "single" | "first" | "middle" | "last";
  hasGap?: boolean; // New prop for time gap spacing
}

const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  isSender,
  avatar,
  time,
  position,
  hasGap = false,
}) => {
  // Border radius styles based on position in group
  const bubbleShape =
    position === "single"
      ? "rounded-2xl"
      : position === "first"
        ? isSender
          ? "rounded-t-2xl rounded-bl-2xl rounded-br-none"
          : "rounded-t-2xl rounded-br-2xl rounded-bl-none"
        : position === "middle"
          ? isSender
            ? "rounded-2xl rounded-br-none rounded-tr-none"
            : "rounded-2xl rounded-bl-none rounded-tl-none"
          : position === "last"
            ? isSender
              ? "rounded-b-2xl rounded-t-2xl rounded-br-2xl rounded-tr-none"
              : "rounded-b-2xl rounded-t-2xl rounded-tl-none"
            : "";

  return (
    <div
      className={`flex items-end ${
        isSender ? "justify-end" : "justify-start"
      } gap-2 ${hasGap ? "!mb-4" : "mb-1"}`}
    >
      {/* Left side avatar or placeholder */}
      {!isSender &&
        (avatar ? (
          <div className="w-8 h-8 rounded-full object-cover self-end">
            <CardLazyImageUsed
              src={avatar}
              alt="avatar"
              className="w-8 h-8 rounded-full object-cover self-end"
            />
          </div>
        ) : (
          <div className="w-8 h-8" /> // Placeholder for alignment
        ))}

      {/* Message bubble */}
      <div className="max-w-xs">
        <div
          className={`relative flex items-end gap-[10px] px-4 py-[6px] text-base break-words ${
            isSender ? "bg-primary text-white" : "bg-[#D7E3ED] text-primary"
          } ${bubbleShape}`}
        >
          <p>{message}</p>
          <p
            className={`text-[10px] ${
              isSender ? "text-white opacity-70" : "text-gray-500"
            }`}
          >
            {time}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
