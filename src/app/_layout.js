import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CustomerProvider } from "../context/CustomerContext";

export default function RootLayout() {
  return (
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
        <Stack.Screen name="add-customer" />
        <Stack.Screen name="customers" />
        <Stack.Screen name="customer/[id]" />
      </Stack>
    </CustomerProvider>
  );
}