
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView
} from "react-native";
import { useRouter } from "expo-router";
import { styles } from "../theme";
import { useCustomers } from "../context/CustomerContext";

export default function AddCustomer() {
  const router = useRouter();
  const { addCustomer } = useCustomers();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [money, setMoney] = useState("");
  const [description, setDescription] = useState("");

  const handleAddCustomer = () => {
    if (!name.trim() || !phone.trim() || !money.trim()) {
      Alert.alert(
        "Missing Information",
        "Please enter complete Information."

      );
      return;
    }

    const amount = Number(money);

    if (amount <= 0) {
      Alert.alert(
        "Please enter a valid amount greater than zero."
      );
      return;
    }

    addCustomer({
      name: name.trim(),
      phone: phone.trim(),
      balance: amount,
      description: description.trim(),
    });

    Alert.alert(
      "Success",
      "Customer added successfully!",
      [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <View   style={addStyles.container}>
      
      <View style={addStyles.header}>
        <TouchableOpacity
          style={addStyles.backButton}
          onPress={() => router.back()}
        >
          <Text style={addStyles.backText}>‹</Text>
        </TouchableOpacity>

        <View>
          <Text style={addStyles.title}>Add Customer</Text>
          <Text style={addStyles.subtitle}>
            Enter your customer's details
          </Text>
        </View>
      </View>


      <View style={addStyles.formCard}>
        <View style={addStyles.field}>
          <Text style={addStyles.label}>Customer Name *</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter customer name"
            placeholderTextColor={styles.muted}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
        </View>

        <View style={addStyles.field}>
          <Text style={addStyles.label}>Phone Number *</Text>

          <TextInput
            style={styles.input}
            placeholder="03XXXXXXXXX"
            placeholderTextColor={styles.muted}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={addStyles.field}>
          <Text style={addStyles.label}>Money (Rs.) *</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter amount"
            placeholderTextColor={styles.muted}
            value={money}
            onChangeText={setMoney}
            keyboardType="decimal-pad"
          />
        </View>

        <View style={addStyles.field}>
          <Text style={addStyles.label}>
            Description (Optional)
          </Text>

          <TextInput
            style={[styles.input, addStyles.descriptionInput]}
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
          onPress={handleAddCustomer}
        >
          <Text style={styles.buttonText}>
            Add Customer
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const addStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: styles.background,
    padding: 20,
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
});
