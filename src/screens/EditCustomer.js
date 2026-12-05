
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

import { styles } from "../theme";
import { useCustomers } from "../context/CustomerContext";

export default function EditCustomer({ customerId }) {
  const router = useRouter();
  const { customers, updateCustomer } = useCustomers();

  const customer = customers.find(
    (item) => item.id === String(customerId)
  );

  const [name, setName] = useState(customer?.name || "");
  const [phone, setPhone] = useState(customer?.phone || "");
  const [money, setMoney] = useState(
    customer ? String(customer.balance) : ""
  );
  const [description, setDescription] = useState(
    customer?.description || ""
  );

  const handleUpdateCustomer = () => {
    if (!name.trim() || !phone.trim() || !money.trim()) {
      Alert.alert(
        "Missing Information",
        "Please enter the customer name, phone number and balance."
      );
      return;
    }

    const amount = Number(money);

    if (!Number.isFinite(amount) || amount < 0) {
      Alert.alert(
        "Invalid Balance",
        "Please enter a valid balance. It cannot be negative."
      );
      return;
    }

    updateCustomer(String(customerId), {
      name: name.trim(),
      phone: phone.trim(),
      balance: amount,
      description: description.trim(),
    });

    Alert.alert(
      "Success",
      "Customer details updated successfully!",
      [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]
    );
  };

  if (!customer) {
    return (
      <View style={[styles.screen, editStyles.center]}>
        <Text style={editStyles.title}>Customer not found</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={editStyles.backLink}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={editStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar
        backgroundColor={styles.background}
        barStyle="dark-content"
      />

      <View style={editStyles.header}>
        <TouchableOpacity
          style={editStyles.backButton}
          onPress={() => router.back()}
        >
          <Text style={editStyles.backText}>‹</Text>
        </TouchableOpacity>

        <View>
          <Text style={editStyles.title}>Edit Customer</Text>
          <Text style={editStyles.subtitle}>
            Update customer information
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={editStyles.formCard}>
          <View style={editStyles.field}>
            <Text style={editStyles.label}>Customer Name *</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter customer name"
              placeholderTextColor={styles.muted}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          <View style={editStyles.field}>
            <Text style={editStyles.label}>Phone Number *</Text>

            <TextInput
              style={styles.input}
              placeholder="03XXXXXXXXX"
              placeholderTextColor={styles.muted}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          <View style={editStyles.field}>
            <Text style={editStyles.label}>Outstanding Balance (Rs.) *</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter balance"
              placeholderTextColor={styles.muted}
              value={money}
              onChangeText={setMoney}
              keyboardType="decimal-pad"
            />
          </View>

          <View style={editStyles.field}>
            <Text style={editStyles.label}>
              Description (Optional)
            </Text>

            <TextInput
              style={[styles.input, editStyles.descriptionInput]}
              placeholder="Enter description"
              placeholderTextColor={styles.muted}
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={handleUpdateCustomer}
          >
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const editStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: styles.background,
    padding: 20,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    gap: 12,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: styles.white,
    alignItems: "center",
    justifyContent: "center",
  },
  backText: {
    fontSize: 32,
    color: styles.primary,
    lineHeight: 36,
  },
  title: {
    fontSize: 23,
    fontWeight: "bold",
    color: styles.text,
  },
  subtitle: {
    fontSize: 13,
    color: styles.muted,
    marginTop: 3,
  },
  formCard: {
    backgroundColor: styles.white,
    padding: 18,
    borderRadius: 16,
  },
  field: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: styles.text,
    marginBottom: 8,
  },
  descriptionInput: {
    height: 100,
    paddingTop: 14,
  },
  backLink: {
    color: styles.primary,
    marginTop: 12,
    fontWeight: "bold",
  },
});
