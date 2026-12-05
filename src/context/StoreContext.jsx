import { createContext, useContext, useState } from "react";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [currency, setCurrency] = useState("USD");
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast("");
    }, 2200);
  };

  const formatPrice = (usdAmount) => {
    if (currency === "PKR") {
      const pkrValue = Math.round(usdAmount * 280);
      return `PKR ${pkrValue.toLocaleString()}`;
    }
    return `$${Number(usdAmount).toFixed(2)}`;
  };

  return (
    <StoreContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && <div className="toast">{toast}</div>}
    </StoreContext.Provider>
  );
}

export function useStoreContext() {
  return useContext(StoreContext);
}