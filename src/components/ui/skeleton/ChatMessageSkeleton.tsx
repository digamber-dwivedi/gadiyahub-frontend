import React from "react";

interface ChatMessageSkeletonProps {
  align?: "left" | "right";
}

const ChatMessageSkeleton: React.FC<ChatMessageSkeletonProps> = ({
  align = "left",
}) => {
  const isLeft = align === "left";
  return (
    <div
      className={`flex items-center gap-2 my-2 animate-pulse ${isLeft ? "justify-start" : "justify-end"}`}
    >
      {isLeft && <div className="w-8 h-8 bg-gray-300 rounded-full"></div>}

      <div className={`flex flex-col ${isLeft ? "items-start" : "items-end"}`}>
        <div className="h-4 bg-gray-300 rounded w-40 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-24"></div>
      </div>
    </div>
  );
};

export default ChatMessageSkeleton;
