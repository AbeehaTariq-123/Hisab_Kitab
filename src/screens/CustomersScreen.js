import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";

import { styles } from "../theme";
import { useCustomers } from "../context/CustomerContext";

export default function CustomersScreen() {
  const router = useRouter();
  const { customers } = useCustomers();
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.includes(search)
  );

  const formatAmount = (amount) =>
    `Rs. ${amount.toLocaleString("en-PK")}`;

  const renderCustomer = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, customerStyles.customerCard]}
      activeOpacity={0.7}
      onPress={() => router.push(`/customer/${item.id}`)}
    >
      <View style={customerStyles.avatar}>
        <Text style={customerStyles.avatarText}>
          {item.name.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={customerStyles.customerInfo}>
        <Text style={customerStyles.customerName}>
          {item.name}
        </Text>
        <Text style={customerStyles.phone}>
          {item.phone}
        </Text>
      </View>

      <View style={customerStyles.balanceContainer}>
        <Text style={customerStyles.balanceLabel}>Balance</Text>
        <Text
          style={[
            customerStyles.balance,
            item.balance === 0 && customerStyles.zeroBalance,
          ]}
        >
          {formatAmount(item.balance)}
        </Text>
      </View>

      <Text style={customerStyles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      <StatusBar
        backgroundColor={styles.background}
        barStyle="dark-content"
      />

      <View style={customerStyles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={customerStyles.backButton}>‹</Text>
        </TouchableOpacity>

        <View>
          <Text style={customerStyles.title}>All Customers</Text>
          <Text style={customerStyles.subtitle}>
            Manage your customer records
          </Text>
        </View>
      </View>

      <TextInput
        style={[styles.input, customerStyles.searchInput]}
        placeholder="Search by name or phone..."
        placeholderTextColor={styles.muted}
        value={search}
        onChangeText={setSearch}
      />

      <Text style={customerStyles.count}>
        {filteredCustomers.length} Customers
      </Text>

      <FlatList
        data={filteredCustomers}
        renderItem={renderCustomer}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.card}>
            <Text style={customerStyles.emptyText}>
              No customers found.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const customerStyles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 25,
  },
  backButton: {
    fontSize: 35,
    color: styles.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: styles.text,
  },
  subtitle: {
    fontSize: 13,
    color: styles.muted,
    marginTop: 3,
  },
  searchInput: {
    marginBottom: 18,
  },
  count: {
    fontSize: 14,
    fontWeight: "bold",
    color: styles.text,
    marginBottom: 12,
  },
  customerCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginBottom: 10,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: styles.softGreen,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: styles.primaryDark,
    fontSize: 19,
    fontWeight: "bold",
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    color: styles.text,
    fontSize: 14,
    fontWeight: "bold",
  },
  phone: {
    color: styles.muted,
    fontSize: 12,
    marginTop: 5,
  },
  balanceContainer: {
    alignItems: "flex-end",
  },
  balanceLabel: {
    color: styles.muted,
    fontSize: 11,
    marginBottom: 4,
  },
  balance: {
    color: styles.danger,
    fontSize: 12,
    fontWeight: "bold",
  },
  zeroBalance: {
    color: styles.success,
  },
  arrow: {
    fontSize: 24,
    color: styles.muted,
    marginLeft: 8,
  },
  emptyText: {
    color: styles.muted,
    textAlign: "center",
    padding: 15,
  },
});