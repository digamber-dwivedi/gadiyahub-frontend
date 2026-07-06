// utils/rtkHandlers.ts
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import type { FormikHelpers } from "formik";

/* ============================
   TYPES
============================ */
type MutationFn<TArg, TResult> = (arg: TArg) =>
  | {
      unwrap?: () => Promise<TResult>;
    }
  | Promise<TResult>;

interface RtkMutationOptions<TArg, TResult> {
  mutation: MutationFn<TArg, TResult>;
  arg?: TArg;
  onSuccess?: (data: TResult) => void;
  onError?: (err: any) => void;
  successMessage?: string | null;
  errorMessage?: string;
}

/* ============================
   BASIC RTK MUTATION
============================ */
export const rtkMutation = async <TArg = any, TResult = any>({
  mutation,
  arg,
  onSuccess = () => {},
  onError = () => {},
  successMessage = null,
  errorMessage = "Something went wrong!",
}: RtkMutationOptions<TArg, TResult>): Promise<TResult> => {
  try {
    const m: any = mutation(arg as TArg);
    const result: TResult = m?.unwrap ? await m.unwrap() : await m;

    if (successMessage) {
      toast.success(successMessage);
    }

    onSuccess(result);
    return result;
  } catch (err: any) {
    const msg = err?.data?.message || err?.error || errorMessage;

    if (errorMessage) {
      toast.error(msg);
    }

    onError(err);
    throw err;
  }
};

/* ============================
   FORMIK FRIENDLY WRAPPER
============================ */
interface RtkFormikMutationOptions<TArg, TResult> {
  mutation: MutationFn<TArg, TResult>;
  arg: TArg;
  formik: Pick<FormikHelpers<any>, "setSubmitting" | "setErrors" | "resetForm">;
  onSuccess?: (data: TResult) => void;
  resetOnSuccess?: boolean;
  successMessage?: string | null;
  errorMessage?: string;
  errorField?: string;
}

export const rtkFormikMutation = async <TArg = any, TResult = any>({
  mutation,
  arg,
  formik,
  onSuccess = () => {},
  resetOnSuccess = false,
  successMessage = null,
  errorMessage = "Something went wrong!",
  errorField = "submit",
}: RtkFormikMutationOptions<TArg, TResult>): Promise<TResult> => {
  const { setSubmitting, setErrors, resetForm } = formik;

  try {
    const res = await rtkMutation<TArg, TResult>({
      mutation,
      arg,
      successMessage,
      errorMessage,
      onSuccess: (data) => {
        if (resetOnSuccess) resetForm();
        onSuccess(data);
      },
      onError: (err) => {
        const msg = err?.data?.message || err?.error || errorMessage;
        if (setErrors && errorField) {
          setErrors({ [errorField]: msg } as any);
        }
      },
    });

    return res;
  } finally {
    setSubmitting(false);
  }
};

/* ============================
   DELETE WITH CONFIRM
============================ */
interface DeleteConfirmOptions<TArg, TResult> {
  mutation: MutationFn<TArg, TResult>;
  arg: TArg;
  entityName?: string;
  successMessage?: string;
  errorMessage?: string;
  onSuccess?: (data: TResult) => void;
  onError?: (err: any) => void;
}

export const rtkDeleteWithConfirm = async <TArg = any, TResult = any>({
  mutation,
  arg,
  entityName = "item",
  successMessage,
  errorMessage = "Something went wrong!",
  onSuccess = () => {},
  onError = () => {},
}: DeleteConfirmOptions<TArg, TResult>) => {
  const result = await Swal.fire({
    title: `Delete ${entityName}?`,
    text: `Are you sure you want to delete this ${entityName}?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete",
    cancelButtonText: "Cancel",
    reverseButtons: true,
  });

  if (!result.isConfirmed) {
    await Swal.fire({
      title: "Cancelled",
      text: `Your ${entityName} is safe 🙂`,
      icon: "info",
      timer: 1500,
      showConfirmButton: false,
    });

    return { cancelled: true };
  }

  return rtkMutation<TArg, TResult>({
    mutation,
    arg,
    successMessage: successMessage ?? `${entityName} deleted successfully.`,
    errorMessage,
    onSuccess,
    onError,
  });
};
