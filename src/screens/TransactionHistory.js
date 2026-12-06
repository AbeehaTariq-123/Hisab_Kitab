
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useCustomers } from "../context/CustomerContext";
import { styles as theme } from "../theme";

export default function TransactionHistory() {
  const { customers } = useCustomers();
  const [filter, setFilter] = useState("all");

  // Include transactions from active and fully paid customers.
  const allTransactions = customers.flatMap((customer) =>
    (customer.transactions || []).map((transaction) => ({
      ...transaction,
      customerName: customer.name,
      customerId: customer.id,
    }))
  );

  const filteredTransactions = allTransactions.filter((transaction) => {
    if (filter === "all") return true;
    return transaction.type === filter;
  });

  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const renderTransaction = ({ item }) => {
    const isDebt = item.type === "given";

    return (
      <View style={localStyles.card}>
        <View style={localStyles.transactionInfo}>
          <Text style={localStyles.customerName}>
            {item.customerName}
          </Text>

          <Text style={localStyles.description}>
            {item.description || "No description"}
          </Text>

          <Text style={localStyles.date}>{item.date}</Text>
        </View>

        <View style={localStyles.amountContainer}>
          <Text
            style={[
              localStyles.amount,
              { color: isDebt ? theme.danger : theme.success },
            ]}
          >
            {isDebt ? "+" : "-"} Rs.{" "}
            {Number(item.amount).toLocaleString()}
          </Text>

          <Text
            style={[
              localStyles.type,
              {
                color: isDebt ? theme.danger : theme.success,
                backgroundColor: isDebt ? "#FEE2E2" : "#DCFCE7",
              },
            ]}
          >
            {isDebt ? "Debt Added" : "Payment"}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={localStyles.container}>
      <Text style={localStyles.title}>Transaction History</Text>
      <Text style={localStyles.subtitle}>
        All customer debts and payments
      </Text>

      <View style={localStyles.filterContainer}>
        {[
          { label: "All", value: "all" },
          { label: "Debt", value: "given" },
          { label: "Payments", value: "received" },
        ].map((item) => (
          <TouchableOpacity
            key={item.value}
            style={[
              localStyles.filterButton,
              filter === item.value && localStyles.activeFilter,
            ]}
            onPress={() => setFilter(item.value)}
          >
            <Text
              style={[
                localStyles.filterText,
                filter === item.value && localStyles.activeFilterText,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={sortedTransactions}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderTransaction}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={localStyles.listContent}
        ListEmptyComponent={
          <Text style={localStyles.emptyText}>
            No transactions found.
          </Text>
        }
      />
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: theme.text,
  },
  subtitle: {
    fontSize: 14,
    color: theme.muted,
    marginTop: 5,
    marginBottom: 20,
  },
  filterContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  filterButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    backgroundColor: theme.white,
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.border,
  },
  activeFilter: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  filterText: {
    color: theme.text,
    fontWeight: "600",
    fontSize: 13,
  },
  activeFilterText: {
    color: theme.white,
  },
  listContent: {
    paddingBottom: 20,
    flexGrow: 1,
  },
  card: {
    backgroundColor: theme.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionInfo: {
    flex: 1,
    paddingRight: 8,
  },
  customerName: {
    fontSize: 16,
    fontWeight: "bold",
    color: theme.text,
  },
  description: {
    fontSize: 13,
    color: theme.muted,
    marginTop: 5,
  },
  date: {
    fontSize: 12,
    color: theme.muted,
    marginTop: 7,
  },
  amountContainer: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 14,
    fontWeight: "bold",
  },
  type: {
    fontSize: 11,
    fontWeight: "600",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 7,
    overflow: "hidden",
  },
  emptyText: {
    textAlign: "center",
    color: theme.muted,
    marginTop: 40,
    fontSize: 15,
  },
});
