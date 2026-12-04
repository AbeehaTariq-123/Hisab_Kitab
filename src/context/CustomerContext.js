
import React, { createContext, useContext, useState } from "react";

const CustomerContext = createContext();

const initialCustomers = [
  {
    id: "1",
    name: "Ali Ahmed",
    phone: "03001234567",
    balance: 2500,
    description: "",
  },
  {
    id: "2",
    name: "Usman Khan",
    phone: "03121234567",
    balance: 1200,
    description: "",
  },
  {
    id: "3",
    name: "Hamza Raza",
    phone: "03331234567",
    balance: 0,
    description: "",
  },
  {
    id: "4",
    name: "Ahmed Hassan",
    phone: "03451234567",
    balance: 4500,
    description: "",
  },
];

export function CustomerProvider({ children }) {
  const [customers, setCustomers] = useState(initialCustomers);

  const addCustomer = (customer) => {
    const newCustomer = {
      id: Date.now().toString(),
      ...customer,
    };

    setCustomers((previousCustomers) => [
      ...previousCustomers,
      newCustomer,
    ]);
  };

  return (
    <CustomerContext.Provider value={{ customers, addCustomer }}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomers() {
  return useContext(CustomerContext);
}
