import React, { forwardRef } from 'react';
import { Alert, AlertTitle } from '@mui/material';
import { SnackbarProvider, useSnackbar } from 'notistack';

interface ToastProps {
  children: React.ReactNode;
}

const AlertComponent = forwardRef<HTMLDivElement, any>((props, ref) => {
  const { persist, anchorOrigin, autoHideDuration, onClose, transitionDuration, transitionOrigin, disableWindowBlurListener, ...rest } = props;
  return <Alert ref={ref} {...rest} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)' }} />;
});

const SuccessAlert = forwardRef<HTMLDivElement, any>((props, ref) => {
  const { persist, anchorOrigin, autoHideDuration, onClose, transitionDuration, transitionOrigin, disableWindowBlurListener, ...rest } = props;
  return <Alert ref={ref} {...rest} severity="success" sx={{ borderRadius: 2 }} />;
});

const ErrorAlert = forwardRef<HTMLDivElement, any>((props, ref) => {
  const { persist, anchorOrigin, autoHideDuration, onClose, transitionDuration, transitionOrigin, disableWindowBlurListener, ...rest } = props;
  return <Alert ref={ref} {...rest} severity="error" sx={{ borderRadius: 2 }} />;
});

const WarningAlert = forwardRef<HTMLDivElement, any>((props, ref) => {
  const { persist, anchorOrigin, autoHideDuration, onClose, transitionDuration, transitionOrigin, disableWindowBlurListener, ...rest } = props;
  return <Alert ref={ref} {...rest} severity="warning" sx={{ borderRadius: 2 }} />;
});

const InfoAlert = forwardRef<HTMLDivElement, any>((props, ref) => {
  const { persist, anchorOrigin, autoHideDuration, onClose, transitionDuration, transitionOrigin, disableWindowBlurListener, ...rest } = props;
  return <Alert ref={ref} {...rest} severity="info" sx={{ borderRadius: 2 }} />;
});

export const Toast: React.FC<ToastProps> = ({ children }) => {
  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      autoHideDuration={4000}
      Components={{
        default: AlertComponent,
        success: SuccessAlert,
        error: ErrorAlert,
        warning: WarningAlert,
        info: InfoAlert,
      }}
    >
      {children}
    </SnackbarProvider>
  );
};

export const useToast = () => {
  const { enqueueSnackbar } = useSnackbar();

  const toast = {
    success: (message: string, title?: string) => {
      enqueueSnackbar(
        <div>
          {title && <AlertTitle>{title}</AlertTitle>}
          {message}
        </div>,
        { variant: 'success' }
      );
    },
    error: (message: string, title?: string) => {
      enqueueSnackbar(
        <div>
          {title && <AlertTitle>{title}</AlertTitle>}
          {message}
        </div>,
        { variant: 'error' }
      );
    },
    warning: (message: string, title?: string) => {
      enqueueSnackbar(
        <div>
          {title && <AlertTitle>{title}</AlertTitle>}
          {message}
        </div>,
        { variant: 'warning' }
      );
    },
    info: (message: string, title?: string) => {
      enqueueSnackbar(
        <div>
          {title && <AlertTitle>{title}</AlertTitle>}
          {message}
        </div>,
        { variant: 'info' }
      );
    },
  };

  return toast;
};

export default Toast;