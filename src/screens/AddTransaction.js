
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useCustomers } from "../context/CustomerContext";
import { styles as theme } from "../theme";

export default function AddTransaction() {
  const router = useRouter();
  const { customerId } = useLocalSearchParams();
  const { customers, addTransaction } = useCustomers();

  const activeCustomers = customers.filter(
    (customer) => Number(customer.balance) > 0
  );

  const [selectedCustomer, setSelectedCustomer] = useState(
    customerId ? String(customerId) : ""
  );
  const [type, setType] = useState("given");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const currentCustomer = activeCustomers.find(
    (customer) => String(customer.id) === selectedCustomer
  );

  const handleSave = () => {
    if (!currentCustomer) {
      Alert.alert("Select Customer", "Please select an active customer.");
      return;
    }

    const numericAmount = Number(amount);

    if (!amount.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      Alert.alert("Invalid Amount", "Please enter an amount greater than zero.");
      return;
    }

    if (type === "received" && numericAmount > currentCustomer.balance) {
      Alert.alert(
        "Payment Too High",
        `This customer only owes you Rs. ${Number(
          currentCustomer.balance
        ).toLocaleString()}. You cannot receive more than that.`
      );
      return;
    }

    const success = addTransaction(selectedCustomer, {
      type,
      amount: numericAmount,
      description: description.trim(),
    });

    if (success === false) {
      Alert.alert(
        "Unable to Save",
        "The transaction could not be saved. Please check the amount and customer balance."
      );
      return;
    }

    Alert.alert("Success", type === "given" ? "Debt added successfully." : "Payment received successfully.", [
      {
        text: "OK",
        onPress: () => router.back(),
      },
    ]);
  };

  const renderCustomer = ({ item }) => {
    const isSelected = selectedCustomer === String(item.id);

    return (
      <TouchableOpacity
        style={[
          localStyles.customerOption,
          isSelected && localStyles.selectedCustomer,
        ]}
        onPress={() => setSelectedCustomer(String(item.id))}
      >
        <View style={{ flex: 1 }}>
          <Text style={localStyles.customerName}>{item.name}</Text>
          <Text style={localStyles.customerPhone}>{item.phone}</Text>
          <Text style={localStyles.customerBalance}>
            Owes you: Rs. {Number(item.balance).toLocaleString()}
          </Text>
        </View>

        {isSelected && <Text style={localStyles.checkMark}>✓</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <KeyboardAvoidingView
      style={localStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        data={activeCustomers}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderCustomer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <Text style={localStyles.title}>Add Transaction</Text>
            <Text style={localStyles.subtitle}>
              Record a new debt or a customer payment.
            </Text>
            <Text style={localStyles.label}>Select Customer</Text>
          </View>
        }
        ListFooterComponent={
          <View>
            <Text style={localStyles.label}>Transaction Type</Text>

            <View style={localStyles.typeContainer}>
              <TouchableOpacity
                style={[
                  localStyles.typeButton,
                  type === "given" && localStyles.debtSelected,
                ]}
                onPress={() => setType("given")}
              >
                <Text
                  style={[
                    localStyles.typeText,
                    type === "given" && localStyles.selectedTypeText,
                  ]}
                >
                  Add Debt
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  localStyles.typeButton,
                  type === "received" && localStyles.paymentSelected,
                ]}
                onPress={() => setType("received")}
              >
                <Text
                  style={[
                    localStyles.typeText,
                    type === "received" && localStyles.selectedTypeText,
                  ]}
                >
                  Receive Payment
                </Text>
              </TouchableOpacity>
            </View>

            {currentCustomer && (
              <Text style={localStyles.balanceNote}>
                Current outstanding debt: Rs.{" "}
                {Number(currentCustomer.balance).toLocaleString()}
              </Text>
            )}

            <Text style={localStyles.label}>Amount (Rs.)</Text>
            <TextInput
              style={theme.input}
              placeholder="Enter amount"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />

            <Text style={localStyles.label}>Description</Text>
            <TextInput
              style={[theme.input, localStyles.descriptionInput]}
              placeholder={
                type === "given"
                  ? "e.g. Items purchased on credit"
                  : "e.g. Partial payment"
              }
              value={description}
              onChangeText={setDescription}
              multiline
            />

            <TouchableOpacity
              style={[theme.button, localStyles.saveButton]}
              onPress={handleSave}
            >
              <Text style={theme.buttonText}>
                {type === "given" ? "Save Debt" : "Save Payment"}
              </Text>
            </TouchableOpacity>
          </View>
        }
        ListEmptyComponent={
          <Text style={localStyles.emptyText}>
            No active customers with outstanding debt.
          </Text>
        }
      />
    </KeyboardAvoidingView>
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
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: theme.muted,
    marginBottom: 15,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.text,
    marginTop: 18,
    marginBottom: 10,
  },
  customerOption: {
    backgroundColor: theme.white,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedCustomer: {
    borderColor: theme.primary,
    backgroundColor: theme.paleGreen,
  },
  customerName: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.text,
  },
  customerPhone: {
    fontSize: 12,
    color: theme.muted,
    marginTop: 3,
  },
  customerBalance: {
    fontSize: 12,
    color: theme.danger,
    marginTop: 5,
  },
  checkMark: {
    color: theme.primary,
    fontSize: 20,
    fontWeight: "bold",
  },
  typeContainer: {
    flexDirection: "row",
    gap: 10,
  },
  typeButton: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.white,
    alignItems: "center",
  },
  debtSelected: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  paymentSelected: {
    backgroundColor: theme.success,
    borderColor: theme.success,
  },
  typeText: {
    color: theme.text,
    fontWeight: "600",
    fontSize: 13,
    textAlign: "center",
  },
  selectedTypeText: {
    color: theme.white,
  },
  balanceNote: {
    color: theme.muted,
    fontSize: 13,
    marginTop: 12,
  },
  descriptionInput: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  saveButton: {
    marginTop: 25,
    marginBottom: 30,
  },
  emptyText: {
    color: theme.muted,
    textAlign: "center",
    marginTop: 20,
  },
});
