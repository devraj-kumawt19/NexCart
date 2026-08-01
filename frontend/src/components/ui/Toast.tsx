import { toast as baseToast, ToastOptions } from 'react-toastify';

export const toast = {
  success: (message: string, options?: ToastOptions) => {
    baseToast.success(message, {
      ...options,
      className: 'bg-base-alabaster text-base-ink border border-green-100 text-xs font-sans font-medium tracking-wider uppercase rounded-sm shadow-md',
      progressClassName: 'bg-green-600',
    });
  },
  error: (message: string, options?: ToastOptions) => {
    baseToast.error(message, {
      ...options,
      className: 'bg-base-alabaster text-base-ink border border-red-100 text-xs font-sans font-medium tracking-wider uppercase rounded-sm shadow-md',
      progressClassName: 'bg-red-600',
    });
  },
  info: (message: string, options?: ToastOptions) => {
    baseToast.info(message, {
      ...options,
      className: 'bg-base-alabaster text-base-ink border border-base-ink/10 text-xs font-sans font-medium tracking-wider uppercase rounded-sm shadow-md',
      progressClassName: 'bg-focal-accent',
    });
  },
};
export default toast;
