import { useLocalSearchParams } from "expo-router";
import CustomerDetails from "../../screens/CustomerDetails";

export default function CustomerDetailsRoute() {
  const { id } = useLocalSearchParams();

  return <CustomerDetails customerId={id} />;
}