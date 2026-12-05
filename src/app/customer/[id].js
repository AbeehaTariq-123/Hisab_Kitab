import { useLocalSearchParams } from "expo-router";
import CustomerDetails from "../../screens/CustomerDetails";
import EditCustomer from "../../screens/EditCustomer";

export default function CustomerRoute() {
  const { id, mode } = useLocalSearchParams();

  if (mode === "edit") {
    return <EditCustomer customerId={id} />;
  }

  return <CustomerDetails customerId={id} />;
}