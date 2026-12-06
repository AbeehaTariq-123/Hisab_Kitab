
import React, { useCallback, useRef, useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  BackHandler,
  ToastAndroid,
  Alert,
  Platform,
} from "react-native";

import { useRouter, useFocusEffect } from "expo-router";

import { useCustomers } from "../context/CustomerContext";
import { useAuth } from "../context/AuthContext";

export default function HomeScreen() {
  const router = useRouter();

  const { customers } = useCustomers();
  const { loggedInUser, logout } = useAuth();

  const [menuVisible, setMenuVisible] = useState(false);

  const lastBackPress = useRef(0);

  // Calculate total outstanding debt
  const totalOutstanding = customers.reduce(
    (total, customer) => {
      const balance = Number(customer.balance) || 0;
      return total + (balance > 0 ? balance : 0);
    },
    0
  );

  // Count customers who still owe money
  const activeCustomers = customers.filter(
    (customer) => Number(customer.balance) > 0
  ).length;

  // Handle Android Back button on Home screen
  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        const currentTime = Date.now();

        if (currentTime - lastBackPress.current < 2000) {
          BackHandler.exitApp();
          return true;
        }

        lastBackPress.current = currentTime;

        if (Platform.OS === "android") {
          ToastAndroid.show(
            "Press back again to exit HisabKitab",
            ToastAndroid.SHORT
          );
        }

        return true;
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        handleBackPress
      );

      return () => subscription.remove();
    }, [])
  );

  // Logout confirmation
  const handleLogout = () => {
    setMenuVisible(false);

    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            logout();
            router.replace("/login");
          },
        },
      ]
    );
  };

  // Sidebar navigation
  const navigateTo = (path) => {
    setMenuVisible(false);
    router.push(path);
  };

  const formatCurrency = (amount) => {
    return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>HisabKitab</Text>
          <Text style={styles.headerSubtitle}>
            Customer Debt Manager
          </Text>
        </View>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setMenuVisible(true)}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>
          Welcome{loggedInUser?.name ? `, ${loggedInUser.name}` : ""}!
        </Text>

        <Text style={styles.welcomeSubtitle}>
          Manage your customer debts and payments easily.
        </Text>
      </View>

      {/* Outstanding Amount Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>
          Total Outstanding
        </Text>

        <Text style={styles.balanceAmount}>
          {formatCurrency(totalOutstanding)}
        </Text>

        <View style={styles.cardDivider} />

        <Text style={styles.customerCount}>
          {activeCustomers} Active Customers
        </Text>

        <Text style={styles.cardDescription}>
          Total money your customers currently owe you.
        </Text>
      </View>

      {/* Main Buttons */}
      <View style={styles.actionsSection}>
        <Text style={styles.sectionTitle}>
          Quick Actions
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigateTo("/add-customer")}
        >
          <Text style={styles.buttonIcon}>＋</Text>
          <Text style={styles.primaryButtonText}>
            Add New Customer
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigateTo("/customers")}
        >
          <Text style={styles.secondaryButtonText}>
            View All Customers
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigateTo("/transaction-history")}
        >
          <Text style={styles.secondaryButtonText}>
            Transaction History
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          HisabKitab - Your Business, Your Records
        </Text>
      </View>

      {/* Sidebar Modal */}
      <Modal
        visible={menuVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <View style={styles.modalContainer}>

          {/* Background Overlay */}
          <Pressable
            style={styles.overlay}
            onPress={() => setMenuVisible(false)}
          />

          {/* Sidebar */}
          <View style={styles.sidebar}>

            <View style={styles.sidebarHeader}>
              <Text style={styles.sidebarLogo}>
                HisabKitab
              </Text>

              <Text style={styles.sidebarSubtitle}>
                Customer Debt Manager
              </Text>
            </View>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                router.replace("/");
              }}
            >
              <Text style={styles.menuItemText}>
                🏠  Dashboard
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigateTo("/customers")}
            >
              <Text style={styles.menuItemText}>
                👥  Customers
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigateTo("/add-customer")}
            >
              <Text style={styles.menuItemText}>
                ＋  Add Customer
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigateTo("/transaction-history")}
            >
              <Text style={styles.menuItemText}>
                📋  Transactions
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigateTo("/add-transaction")}
            >
              <Text style={styles.menuItemText}>
                💰  Add Transaction
              </Text>
            </TouchableOpacity>

            <View style={styles.sidebarDivider} />

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
            >
              <Text style={styles.logoutText}>
                🚪  Logout
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0FDF4",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
  },

  logo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#047857",
  },

  headerSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 3,
  },

  menuButton: {
    backgroundColor: "#DCFCE7",
    width: 45,
    height: 45,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  menuIcon: {
    fontSize: 25,
    color: "#047857",
  },

  welcomeSection: {
    marginTop: 40,
    marginBottom: 25,
  },

  welcomeTitle: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#1F2937",
  },

  welcomeSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 8,
  },

  balanceCard: {
    backgroundColor: "#047857",
    borderRadius: 20,
    padding: 22,
    marginBottom: 35,
  },

  balanceLabel: {
    color: "#DCFCE7",
    fontSize: 15,
  },

  balanceAmount: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 12,
  },

  cardDivider: {
    height: 1,
    backgroundColor: "#FFFFFF55",
    marginVertical: 18,
  },

  customerCount: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  cardDescription: {
    color: "#DCFCE7",
    fontSize: 12,
    marginTop: 6,
  },

  actionsSection: {
    gap: 15,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 5,
  },

  primaryButton: {
    backgroundColor: "#047857",
    padding: 17,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonIcon: {
    color: "#FFFFFF",
    fontSize: 22,
    marginRight: 8,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  secondaryButton: {
    backgroundColor: "#FFFFFF",
    padding: 17,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DCFCE7",
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#047857",
    fontSize: 16,
    fontWeight: "bold",
  },

  footer: {
    marginTop: "auto",
    paddingTop: 25,
    alignItems: "center",
  },

  footerText: {
    fontSize: 12,
    color: "#6B7280",
  },

  // Sidebar Styles
  modalContainer: {
    flex: 1,
    flexDirection: "row",
  },

  overlay: {
    flex: 1,
    backgroundColor: "#00000066",
  },

  sidebar: {
    width: 280,
    height: "100%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
  },

  sidebarHeader: {
    backgroundColor: "#ECFDF5",
    padding: 18,
    borderRadius: 14,
    marginTop: 30,
    marginBottom: 25,
  },

  sidebarLogo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#047857",
  },

  sidebarSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 5,
  },

  menuItem: {
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },

  menuItemText: {
    fontSize: 15,
    color: "#1F2937",
    fontWeight: "500",
  },

  sidebarDivider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 20,
  },

  logoutButton: {
    backgroundColor: "#FEE2E2",
    padding: 15,
    borderRadius: 12,
  },

  logoutText: {
    color: "#DC2626",
    fontSize: 15,
    fontWeight: "bold",
  },
});
