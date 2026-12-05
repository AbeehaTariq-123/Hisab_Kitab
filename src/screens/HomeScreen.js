
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";

import { styles } from "../theme";
import { useCustomers } from "../context/CustomerContext";

export default function HomeScreen() {
  const router = useRouter();
  const { customers } = useCustomers();

  const [search, setSearch] = useState("");

  const totalOutstanding = customers.reduce(
    (total, customer) => total + customer.balance,
    0
  );

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.includes(search)
  );

  const formatAmount = (amount) =>
    `Rs. ${amount.toLocaleString("en-PK")}`;

  const renderCustomer = ({ item }) => (
    <View style={[styles.card, homeStyles.customerCard]}>
      <View style={homeStyles.customerRow}>
        <View style={homeStyles.avatar}>
          <Text style={homeStyles.avatarText}>
            {item.name.charAt(0)}
          </Text>
        </View>

        <View style={homeStyles.customerInfo}>
          <Text style={homeStyles.customerName}>
            {item.name}
          </Text>

          <Text style={homeStyles.customerPhone}>
            {item.phone}
          </Text>
        </View>

        <View style={homeStyles.amountContainer}>
          <Text style={homeStyles.amountLabel}>Balance</Text>

          <Text
            style={[
              homeStyles.customerBalance,
              item.balance === 0 && homeStyles.zeroBalance,
            ]}
          >
            {formatAmount(item.balance)}
          </Text>
        </View>
      </View>
    </View>
  );

  const ListHeader = () => (
    <View>
      <View style={homeStyles.header}>
        <View style={homeStyles.logo}>
          <Text style={homeStyles.logoText}>H</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={homeStyles.headerTitle}>HisabKitab</Text>
          <Text style={homeStyles.headerSubtitle}>
            Manage your business easily
          </Text>
        </View>

        <Text style={homeStyles.bell}>♧</Text>
      </View>

      <Text style={homeStyles.welcome}>
        Welcome back!
      </Text>

      <Text style={homeStyles.description}>
        Here's your business overview.
      </Text>

      <View style={homeStyles.balanceCard}>
        <Text style={homeStyles.balanceLabel}>
          Total Outstanding
        </Text>

        <Text style={homeStyles.balanceAmount}>
          {formatAmount(totalOutstanding)}
        </Text>

        <Text style={homeStyles.balanceNote}>
          Total amount customers owe you
        </Text>
      </View>

      <View style={homeStyles.sectionHeader}>
        <Text style={homeStyles.sectionTitle}>
          Your Customers
        </Text>

        <Text style={homeStyles.customerCount}>
          {filteredCustomers.length} customers
        </Text>
      </View>

      <View style={homeStyles.searchBox}>
        <Text style={homeStyles.searchIcon}>⌕</Text>

        <TextInput
          style={homeStyles.searchInput}
          placeholder="Search by name or phone..."
          placeholderTextColor={styles.muted}
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Text style={homeStyles.clearText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const ListFooter = () => (
    <View>
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => router.push("/add-customer")}
      >
        <Text style={styles.buttonText}>
          + Add New Customer
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/customers")} >
      <Text style={styles.buttonText}>View All Customers</Text>
       </TouchableOpacity>

      <Text style={homeStyles.footer}>
        HisabKitab • Simple business management
      </Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <StatusBar
        backgroundColor={styles.background}
        barStyle="dark-content"
      />

      <FlatList
        data={filteredCustomers}
        renderItem={renderCustomer}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        ListEmptyComponent={
          <View style={styles.card}>
            <Text style={homeStyles.emptyText}>
              No customers found.
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const homeStyles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    gap: 12,
  },

  logo: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: styles.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    color: styles.white,
    fontSize: 24,
    fontWeight: "bold",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: styles.primaryDark,
  },

  headerSubtitle: {
    fontSize: 12,
    color: styles.muted,
    marginTop: 2,
  },

  bell: {
    fontSize: 25,
    color: styles.primary,
  },

  welcome: {
    fontSize: 24,
    fontWeight: "bold",
    color: styles.text,
    marginBottom: 5,
  },

  description: {
    fontSize: 14,
    color: styles.muted,
    marginBottom: 20,
  },

  balanceCard: {
    backgroundColor: styles.primary,
    padding: 22,
    borderRadius: 18,
    marginBottom: 25,
  },

  balanceLabel: {
    color: styles.white,
    fontSize: 14,
  },

  balanceAmount: {
    color: styles.white,
    fontSize: 30,
    fontWeight: "bold",
    marginVertical: 10,
  },

  balanceNote: {
    color: styles.white,
    fontSize: 12,
    opacity: 0.85,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: styles.text,
  },

  customerCount: {
    fontSize: 12,
    color: styles.muted,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: styles.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: styles.border,
  },

  searchIcon: {
    fontSize: 23,
    color: styles.muted,
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: styles.text,
  },

  clearText: {
    color: styles.muted,
    fontSize: 17,
    padding: 5,
  },

  customerCard: {
    padding: 14,
    marginBottom: 10,
  },

  customerRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: styles.softGreen,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  avatarText: {
    color: styles.primaryDark,
    fontSize: 18,
    fontWeight: "bold",
  },

  customerInfo: {
    flex: 1,
  },

  customerName: {
    fontSize: 14,
    fontWeight: "bold",
    color: styles.text,
  },

  customerPhone: {
    fontSize: 12,
    color: styles.muted,
    marginTop: 4,
  },

  amountContainer: {
    alignItems: "flex-end",
  },

  amountLabel: {
    fontSize: 11,
    color: styles.muted,
    marginBottom: 4,
  },

  customerBalance: {
    fontSize: 13,
    fontWeight: "bold",
    color: styles.danger,
  },

  zeroBalance: {
    color: styles.success,
  },

  emptyText: {
    color: styles.muted,
    textAlign: "center",
    padding: 15,
  },

  footer: {
    textAlign: "center",
    color: styles.muted,
    fontSize: 11,
    marginVertical: 22,
  },
});
