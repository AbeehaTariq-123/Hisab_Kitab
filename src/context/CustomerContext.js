
import React, { createContext, useContext, useState } from "react";

const CustomerContext = createContext();

const initialCustomers = [
  {
    id: "1",
    name: "Ali Ahmed",
    phone: "03001234567",
    balance: 2500,
    description: "",
    transactions: [
      {
        id: "t1",
        type: "given",
        amount: 3000,
        description: "Initial amount",
        date: "2026-12-01",
      },
      {
        id: "t2",
        type: "received",
        amount: 500,
        description: "Payment received",
        date: "2026-12-03",
      },
    ],
  },
  {
    id: "2",
    name: "Usman Khan",
    phone: "03121234567",
    balance: 1200,
    description: "",
    transactions: [
      {
        id: "t3",
        type: "given",
        amount: 1200,
        description: "Initial amount",
        date: "2026-12-02",
      },
    ],
  },
  {
    id: "3",
    name: "Hamza Raza",
    phone: "03331234567",
    balance: 0,
    description: "",
    transactions: [],
  },
  {
    id: "4",
    name: "Ahmed Hassan",
    phone: "03451234567",
    balance: 4500,
    description: "",
    transactions: [
      {
        id: "t4",
        type: "given",
        amount: 5000,
        description: "Initial amount",
        date: "2026-12-01",
      },
      {
        id: "t5",
        type: "received",
        amount: 500,
        description: "Payment received",
        date: "2026-12-04",
      },
    ],
  },
];

export function CustomerProvider({ children }) {
  const [customers, setCustomers] = useState(initialCustomers);

  const addCustomer = (customer) => {
    const newCustomer = {
      id: Date.now().toString(),
      ...customer,
      transactions:
        Number(customer.balance) > 0
          ? [
              {
                id: `t${Date.now()}`,
                type: "given",
                amount: Number(customer.balance),
                description: "Opening balance",
                date: new Date().toISOString().slice(0, 10),
              },
            ]
          : [],
    };

    setCustomers((previousCustomers) => [
      ...previousCustomers,
      newCustomer,
    ]);
  };

  const addTransaction = (customerId, transaction) => {
    setCustomers((previousCustomers) =>
      previousCustomers.map((customer) => {
        if (customer.id !== customerId) {
          return customer;
        }

        const amount = Number(transaction.amount);
        const balanceChange =
          transaction.type === "given" ? amount : -amount;

        return {
          ...customer,
          balance: customer.balance + balanceChange,
          transactions: [
            {
              id: `t${Date.now()}`,
              ...transaction,
              amount,
              date: new Date().toISOString().slice(0, 10),
            },
            ...(customer.transactions || []),
          ],
        };
      })
    );
  };

  const updateCustomer = (customerId, updatedData) => {
    setCustomers((previousCustomers) =>
      previousCustomers.map((customer) => {
        if (customer.id !== customerId) {
          return customer;
        }

        const newBalance = Number(updatedData.balance);
        const difference = newBalance - customer.balance;

        let updatedTransactions = customer.transactions || [];

        // Record a transaction if the balance has changed.
        if (difference !== 0) {
          updatedTransactions = [
            {
              id: `t${Date.now()}`,
              type: difference > 0 ? "given" : "received",
              amount: Math.abs(difference),
              description: "Balance adjustment",
              date: new Date().toISOString().slice(0, 10),
            },
            ...updatedTransactions,
          ];
        }

        return {
          ...customer,
          ...updatedData,
          balance: newBalance,
          transactions: updatedTransactions,
        };
      })
    );
  };

  return (
    <CustomerContext.Provider
      value={{
        customers,
        addCustomer,
        addTransaction,
        updateCustomer,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomers() {
  return useContext(CustomerContext);
}
