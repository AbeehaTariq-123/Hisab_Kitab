
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CustomerProvider } from "../context/CustomerContext";
import { AuthProvider } from "../context/AuthContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <CustomerProvider>
        <StatusBar style="dark" />

        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: "#F0FDF4",
            },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="add-customer" />
          <Stack.Screen name="customers" />
          <Stack.Screen name="customer/[id]" />
          <Stack.Screen name="add-transaction" />
          <Stack.Screen name="transaction-history" />
        </Stack>
      </CustomerProvider>
    </AuthProvider>
  );
}
