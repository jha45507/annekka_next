"use client";

import { createContext, useContext, useState } from "react";
import AlertModal from "./AlertModal";

type AlertType = "success" | "error" | "warning" | "info";

interface AlertState {
  message: string;
  type: AlertType;
}

interface AlertContextType {
  showAlert: (message: string, type?: AlertType) => Promise<void>;
}

const AlertContext = createContext<AlertContextType | null>(null);

export function AlertProvider({ children }: { children: React.ReactNode }) {
  const [alert, setAlert] = useState<AlertState | null>(null);
  const [resolver, setResolver] = useState<(() => void) | null>(null);

  const showAlert = (message: string, type: AlertType = "info") => {
    return new Promise<void>((resolve) => {
      setAlert({ message, type });
      setResolver(() => resolve);
    });
  };

  const closeAlert = () => {
    setAlert(null);
    resolver?.();
  };

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}

      {alert && (
        <AlertModal
          message={alert.message}
          type={alert.type}
          onClose={closeAlert}
        />
      )}
    </AlertContext.Provider>
  );
}

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) throw new Error("useAlert must be used within AlertProvider");
  return context;
};