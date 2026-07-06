import { toast } from "react-hot-toast";

const showToast = {
  success: (msg: string) => toast.success(msg),
  error: (msg: string) => toast.error(msg),
  info: (msg: string) => toast(msg),
  warning: (msg: string) =>
    toast(msg, {
      icon: "⚠️",
    }),
};

export default showToast;
