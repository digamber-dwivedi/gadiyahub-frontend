export type ApiResponse<T> = {
  message: string[];
  succeeded: boolean;
  data: T;
  exception: any;
  code: number;
};

export type createConnectionParams = {
  vehicleId: string;
  sellerId: string;
  vehicleName: string;
  vehiclePicUrl: string;
  rcNumber: string;
};

export type getMessagesParams = {
  page?: number;
  pageSize?: number;
  connectionId: string;
};
export type getMessagesItem = {
  id: string;
  createdDate: string;
  chatConnectionId: string;
  senderId: string;
  receiverId: string;
  message: string;
  isActive: boolean;
  isRead: boolean;
};
