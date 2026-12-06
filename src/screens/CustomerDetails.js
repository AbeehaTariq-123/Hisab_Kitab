
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";

import { styles } from "../theme";
import { useCustomers } from "../context/CustomerContext";

export default function CustomerDetails({ customerId }) {
  const router = useRouter();
  const { customers } = useCustomers();

  const customer = customers.find(
    (item) => item.id === String(customerId)
  );

  const formatAmount = (amount) =>
    `Rs. ${Number(amount).toLocaleString("en-PK")}`;

  if (!customer) {
    return (
      <View style={[styles.screen, detailStyles.center]}>
        <Text style={detailStyles.title}>Customer not found</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={detailStyles.backLink}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const transactions = customer.transactions || [];

  const renderTransaction = ({ item }) => {
    const isGiven = item.type === "given";

    return (
      <View style={[styles.card, detailStyles.transactionCard]}>
        <View style={detailStyles.transactionInfo}>
          <Text style={detailStyles.transactionTitle}>
            {isGiven ? "Money Given" : "Money Received"}
          </Text>

          <Text style={detailStyles.transactionDescription}>
            {item.description || "No description"}
          </Text>

          <Text style={detailStyles.date}>{item.date}</Text>
        </View>

        <Text
          style={[
            detailStyles.transactionAmount,
            {
              color: isGiven ? styles.danger : styles.success,
            },
          ]}
        >
          {isGiven ? "+" : "-"} {formatAmount(item.amount)}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar
        backgroundColor={styles.background}
        barStyle="dark-content"
      />

      <View style={detailStyles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={detailStyles.backButton}>‹</Text>
        </TouchableOpacity>

        <Text style={detailStyles.headerTitle}>
          Customer Details
        </Text>
      </View>

      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={[styles.card, detailStyles.profileCard]}>
              <View style={detailStyles.avatar}>
                <Text style={detailStyles.avatarText}>
                  {customer.name.charAt(0).toUpperCase()}
                </Text>
              </View>

              <Text style={detailStyles.customerName}>
                {customer.name}
              </Text>

              <Text style={detailStyles.phone}>
                {customer.phone}
              </Text>

              {customer.description ? (
                <Text style={detailStyles.description}>
                  {customer.description}
                </Text>
              ) : null}
            </View>

            <View style={detailStyles.balanceCard}>
              <Text style={detailStyles.balanceLabel}>
                Current Outstanding Balance
              </Text>

              <Text style={detailStyles.balanceAmount}>
                {formatAmount(customer.balance)}
              </Text>

              <Text style={detailStyles.balanceNote}>
                Amount the customer owes you
              </Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.8}
              onPress={() =>
                router.push({
                  pathname: "/customer/[id]",
                  params: {
                    id: customer.id,
                    mode: "edit",
                  },
                })
              }
            >
              <Text style={styles.buttonText}>
                Edit Customer
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                router.push({
                  pathname: "/add-transaction",
                  params: { customerId: customer.id },
                })
              }
            >
              <Text style={styles.buttonText}>Add Transaction</Text>
            </TouchableOpacity>


            <View style={detailStyles.historyHeader}>
              <Text style={detailStyles.historyTitle}>
                Transaction History
              </Text>

              <Text style={detailStyles.historyCount}>
                {transactions.length} transactions
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.card}>
            <Text style={detailStyles.emptyText}>
              No transactions recorded yet.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const detailStyles = StyleSheet.create({
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
  },
  backButton: {
    fontSize: 35,
    color: styles.primary,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: styles.text,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: styles.text,
  },
  backLink: {
    color: styles.primary,
    marginTop: 12,
    fontWeight: "bold",
  },
  profileCard: {
    alignItems: "center",
    paddingVertical: 25,
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: styles.softGreen,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 27,
    fontWeight: "bold",
    color: styles.primaryDark,
  },
  customerName: {
    fontSize: 20,
    fontWeight: "bold",
    color: styles.text,
  },
  phone: {
    color: styles.muted,
    fontSize: 14,
    marginTop: 5,
  },
  description: {
    color: styles.muted,
    fontSize: 13,
    marginTop: 12,
    textAlign: "center",
  },
  balanceCard: {
    backgroundColor: styles.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },
  balanceLabel: {
    color: styles.white,
    fontSize: 13,
  },
  balanceAmount: {
    color: styles.white,
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 10,
  },
  balanceNote: {
    color: styles.white,
    fontSize: 12,
    opacity: 0.85,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 12,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: styles.text,
  },
  historyCount: {
    color: styles.muted,
    fontSize: 11,
  },
  transactionCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    marginBottom: 10,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: styles.text,
  },
  transactionDescription: {
    fontSize: 12,
    color: styles.muted,
    marginTop: 5,
  },
  date: {
    fontSize: 11,
    color: styles.muted,
    marginTop: 5,
  },
  transactionAmount: {
    fontSize: 13,
    fontWeight: "bold",
    marginLeft: 8,
  },
  emptyText: {
    color: styles.muted,
    textAlign: "center",
    padding: 15,
  },
});
