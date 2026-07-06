"use client"; 
import * as signalR from "@microsoft/signalr";

export type Message = {
  messageText?: string;
  message?: string;
  senderId: string;
  createdDate?: number;
  connectionId?: string;
};

class ChatService {
  private connection: signalR.HubConnection | null = null;
  private messageCallback: ((msg: Message | Message[]) => void) | null = null;

  isConnected(): boolean {
    return (
      !!this.connection &&
      this.connection.state === signalR.HubConnectionState.Connected
    );
  }

  async startConnection(userId: string, token: string): Promise<boolean> {
    if (!token) {
      console.error("❌ No JWT token provided");
      return false;
    }

    if (this.isConnected()) {
      console.log("🔁 Already connected");
      return true;
    }

    this.connection = new signalR.HubConnectionBuilder()
      .withUrl("https://api.gadiyadekhe.com/api/chat/vehicleChatHub", {
        accessTokenFactory: () => token,
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    this.connection.on("ReceiveMessage", (msg: Message) => {
      if (this.messageCallback) {
        const normalizedMsg: Message = {
          ...msg,
          messageText: msg.messageText || msg.message,
          createdDate: msg.createdDate
            ? new Date(msg.createdDate).getTime()
            : Date.now(),
        };
        this.messageCallback(normalizedMsg);
      }
    });

    this.connection.on(
      "ReceiveOfflineMessages",
      (offlineMessages: Message[]) => {
        if (this.messageCallback) {
          const normalized = offlineMessages.map((msg) => ({
            ...msg,
            messageText: msg.messageText || msg.message,
            createdDate: msg.createdDate
              ? new Date(msg.createdDate).getTime()
              : Date.now(),
          }));
          this.messageCallback(normalized);
        }
      }
    );

    try {
      await this.connection.start();
      console.log("✅ SignalR connected");
      return true;
    } catch (err) {
      console.error("🚨 SignalR connection failed:", err);
      setTimeout(() => this.startConnection(userId, token), 5000);
      return false;
    }
  }

  setMessageCallback(callback: (msg: Message | Message[]) => void): void {
    this.messageCallback = callback;
  }

  async sendMessage(connectionId: string, messageText: string): Promise<void> {
    if (!this.isConnected()) {
      console.warn("📡 Not connected. Cannot send message.");
      return;
    }

    try {
      await this.connection!.invoke("SendMessage", connectionId, messageText);
    } catch (err: any) {
      console.error("🚨 Error sending message:", err?.message || err);
    }
  }

  async disconnect(): Promise<void> {
    if (this.connection && this.connection.stop) {
      await this.connection.stop();
      console.log("🛑 Disconnected from SignalR");
    }
  }
}

const chatService = new ChatService();
export default chatService;
