"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

import chatService, { Message } from "@/shared/utils/chatService";
import { useLazyGetMessages } from "@/redux/services/chat";
import { formatDateGroup } from "@/shared/utils/dateUtils";
import { CardLazyImageUsed, ChatBubble } from "@/components/comman";
import { ChatMessageSkeleton } from "@/components/ui";
import { RiSendPlaneFill } from "react-icons/ri";

const Chat: React.FC = () => {
  const chatBoxRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageText, setMessageText] = useState<string>("");
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [userId, setUserId] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [getMessages, { data, isFetching }] = useLazyGetMessages();
  const [chatData, setChatData] = useState<{
    connectionId: string;
    buyerName: string;
    profilePicUrl: string;
  } | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("chatData");
    if (stored) {
      setChatData(JSON.parse(stored));
    }
  }, []);

  const connectionId = chatData?.connectionId;
  const buyerName = chatData?.buyerName;
  const profilePicUrl = chatData?.profilePicUrl;

  const scrollToBottom = () => {
    setTimeout(() => {
      chatBoxRef.current?.scrollTo({
        top: chatBoxRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 100);
  };

  const handleSend = async () => {
    if (
      !messageText.trim() ||
      isSending ||
      !connectionId ||
      !isConnected ||
      !userId
    )
      return;

    const tempMessage: Message = {
      messageText: messageText.trim(),
      senderId: userId,
      createdDate: Date.now(),
      connectionId,
    };

    setMessages((prev) => [...prev, tempMessage]);
    setIsSending(true);
    scrollToBottom();

    try {
      await chatService.sendMessage(connectionId, messageText.trim());
    } catch (error) {
      console.error("❌ Failed to send:", error);
    }

    setMessageText("");
    setIsSending(false);
  };

  const handleIncomingMessage = useCallback((incoming: Message | Message[]) => {
    const newMessages = Array.isArray(incoming) ? incoming : [incoming];

    setMessages((prev) => {
      const unique = newMessages.filter(
        (msg) =>
          !prev.some(
            (m) =>
              m.messageText === msg.messageText &&
              m.senderId === msg.senderId &&
              m.createdDate === msg.createdDate,
          ),
      );
      return [...prev, ...unique];
    });

    scrollToBottom();
  }, []);

  const loadOlderMessages = async () => {
    if (!connectionId || isFetching || !hasMore) return;

    const prevScrollHeight = chatBoxRef.current?.scrollHeight || 0;
    await getMessages({ connectionId, page, pageSize: 30 })
      .unwrap()
      .then((res: { succeeded: any; data: any[] }) => {
        if (res.succeeded && res.data.length > 0) {
          const formatted: Message[] = res.data.map(
            (item: {
              message: any;
              senderId: any;
              createdDate: string | number | Date;
            }) => ({
              messageText: item.message,
              senderId: item.senderId,
              createdDate: item.createdDate
                ? new Date(item.createdDate).getTime()
                : Date.now(),
              connectionId,
            }),
          );

          setMessages((prev) =>
            [...formatted, ...prev].sort(
              (a, b) => (a.createdDate ?? 0) - (b.createdDate ?? 0),
            ),
          );

          setPage((prev) => prev + 1);

          setTimeout(() => {
            const newScrollHeight = chatBoxRef.current?.scrollHeight || 0;
            if (chatBoxRef.current) {
              chatBoxRef.current.scrollTop = newScrollHeight - prevScrollHeight;
            }
          }, 100);
        } else {
          setHasMore(false); // No more data
        }
      });
  };

  const handleScroll = () => {
    if (chatBoxRef.current?.scrollTop === 0 && hasMore) {
      loadOlderMessages();
    }
  };

  // useEffect(() => {
  //   const init = async () => {
  //     const session = await getSession();
  //     const sessionUserId = session?.user?.userId as string;
  //     const token = session?.user?.accessToken as string;

  //     setUserId(sessionUserId);
  //     chatService.setMessageCallback(handleIncomingMessage);
  //     const connected = await chatService.startConnection(sessionUserId, token);
  //     setIsConnected(connected);
  //   };

  //   if (connectionId) {
  //     init();
  //   }

  //   return () => {
  //     chatService.disconnect();
  //   };
  // }, [connectionId, handleIncomingMessage]);

  useEffect(() => {
    if (connectionId) {
      // Initial Load
      getMessages({ connectionId, page: 1, pageSize: 30 });
    }
  }, [connectionId]);

  useEffect(() => {
    if (data?.succeeded && Array.isArray(data.data) && page === 1) {
      const formatted: Message[] = data?.data?.map(
        (item: {
          message: any;
          senderId: any;
          createdDate: string | number | Date;
        }) => ({
          messageText: item.message,
          senderId: item.senderId,
          createdDate: item.createdDate
            ? new Date(item.createdDate).getTime()
            : Date.now(),
          connectionId,
        }),
      );

      setMessages(
        formatted.sort((a, b) => (a.createdDate ?? 0) - (b.createdDate ?? 0)),
      );

      setTimeout(() => scrollToBottom(), 100);
    }
  }, [data]);

  // Group messages by date
  const grouped: { [date: string]: Message[] } = {};
  messages.forEach((msg) => {
    const group = formatDateGroup(msg.createdDate ?? Date.now());
    if (!grouped[group]) grouped[group] = [];
    grouped[group].push(msg);
  });

  // Helper to check time gap for grouping
  const isWithinTimeGap = (time1: number, time2: number, gapMinutes = 2) => {
    const diff = Math.abs(time1 - time2);
    return diff <= gapMinutes * 60 * 1000;
  };

  if (!chatData) {
    return <div className="text-center mt-10">No chat data found</div>;
  }

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <div className="p-0 text-primary text-lg font-semibold rounded-t-lg flex gap-2 border-b border-[#f4f4f4] pb-2">
        <div className="w-8 h-8 rounded-full object-cover">
          <CardLazyImageUsed
            src={profilePicUrl || "/avatar.png"}
            alt="avatar"
            className="w-8 h-8 rounded-full object-cover"
          />
        </div>
        {buyerName || "Name"}
      </div>

      <div className=" bg-[url('/assets/ic_account/bg-chat.png')] bg-[#f4f4f4] bg-cover bg-center bg-no-repeat rounded-xl">
        {/* Chat Messages */}
        <div
          className="flex-1 overflow-y-auto no-scrollbar p-4 h-[63vh]"
          ref={chatBoxRef}
          onScroll={handleScroll}
        >
          {Object.entries(grouped).map(([date, messages]) => (
            <div key={date}>
              <div className="text-center text-sm text-gray-500 my-2">
                {date}
              </div>
              {messages.map((msg, idx) => {
                const prev = messages[idx - 1];
                const next = messages[idx + 1];
                const isFirst =
                  !prev ||
                  prev.senderId !== msg.senderId ||
                  !isWithinTimeGap(prev.createdDate ?? 0, msg.createdDate ?? 0);
                const isLast =
                  !next ||
                  next.senderId !== msg.senderId ||
                  !isWithinTimeGap(next.createdDate ?? 0, msg.createdDate ?? 0);
                const position =
                  isFirst && isLast
                    ? "single"
                    : isFirst
                      ? "first"
                      : isLast
                        ? "last"
                        : "middle";
                const showAvatar = isLast && msg.senderId !== userId;
                return (
                  <ChatBubble
                    key={idx}
                    message={msg.messageText || ""}
                    isSender={msg.senderId === userId}
                    avatar={
                      showAvatar ? profilePicUrl || "/avatar.png" : undefined
                    }
                    time={new Date(msg.createdDate || 0).toLocaleTimeString(
                      [],
                      {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      },
                    )}
                    position={position}
                  />
                );
              })}
            </div>
          ))}
          {isFetching && (
            <>
              {[...Array(8)].map((_, idx) => (
                <ChatMessageSkeleton
                  key={idx}
                  align={idx % 2 === 0 ? "left" : "right"}
                />
              ))}
            </>
          )}
        </div>
        {/* Message Input */}
        <div className="flex gap-2 items-center p-2 m-2 bg-white border border-[#f4f4f4] shadow rounded-full">
          <input
            type="text"
            className="flex-1 border-0 outline-0 rounded-full px-2 py-1"
            placeholder="Message..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            aria-label="Send message"
            className="px-3 text-white h-[-webkit-fill-available] text-xl bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center cursor-pointer"
            onClick={handleSend}
            disabled={isSending || !messageText.trim()}
          >
            <RiSendPlaneFill />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
