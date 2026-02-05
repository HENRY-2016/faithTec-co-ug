import { createContext, useContext } from 'react';
import { SnackbarProvider } from 'notistack';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
return (
    <SnackbarProvider maxSnack={3}>
    <ToastContext.Provider value={{}}>
        {children}
    </ToastContext.Provider>
    </SnackbarProvider>
);
};

export const useToast = () => useContext(ToastContext);