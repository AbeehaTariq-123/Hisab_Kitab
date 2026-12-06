
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { useCustomers } from "../context/CustomerContext";
import { styles as theme } from "../theme";

export default function CustomersScreen() {
  const router = useRouter();
  const { customers } = useCustomers();
  const [search, setSearch] = useState("");

  // Only show customers who currently owe money.
  const activeCustomers = customers.filter(
    (customer) => Number(customer.balance) > 0
  );

  const filteredCustomers = activeCustomers.filter((customer) => {
    const query = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(query) ||
      customer.phone.includes(search)
    );
  });

  const renderCustomer = ({ item }) => (
    <TouchableOpacity
      style={localStyles.card}
      activeOpacity={0.8}
      onPress={() => router.push(`/customer/${item.id}`)}
    >
      <View style={localStyles.customerInfo}>
        <Text style={localStyles.name}>{item.name}</Text>
        <Text style={localStyles.phone}>{item.phone}</Text>
      </View>

      <View style={localStyles.balanceContainer}>
        <Text style={localStyles.balanceLabel}>Owes you</Text>
        <Text style={localStyles.balance}>
          Rs. {Number(item.balance).toLocaleString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={localStyles.container}>
      <Text style={localStyles.title}>Customers</Text>
      <Text style={localStyles.subtitle}>
        Customers who currently owe you money
      </Text>

      <TextInput
        style={theme.input}
        placeholder="Search by name or phone"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredCustomers}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderCustomer}
        contentContainerStyle={localStyles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={localStyles.emptyText}>
            No outstanding customers found.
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
  list: {
    paddingTop: 18,
    paddingBottom: 20,
    flexGrow: 1,
  },
  card: {
    backgroundColor: theme.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  customerInfo: {
    flex: 1,
    paddingRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: theme.text,
  },
  phone: {
    fontSize: 13,
    color: theme.muted,
    marginTop: 5,
  },
  balanceContainer: {
    alignItems: "flex-end",
  },
  balanceLabel: {
    fontSize: 12,
    color: theme.muted,
  },
  balance: {
    fontSize: 15,
    fontWeight: "bold",
    color: theme.danger,
    marginTop: 4,
  },
  emptyText: {
    textAlign: "center",
    color: theme.muted,
    marginTop: 40,
    fontSize: 15,
  },
});
